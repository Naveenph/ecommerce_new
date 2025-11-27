import { Product } from '@/types';
import UserTrackingService from './user-tracking';

interface BundleRule {
    productId: string;
    relatedProductId: string;
    confidence: number; // 0-1 score indicating how likely they are bought together
    lift: number; // >1 means they are positively correlated
}

class BundleService {
    private rules: BundleRule[] = [];
    private minConfidence = 0.1;
    private minLift = 1.2;

    constructor() {
        this.generateRules();
    }

    // Simple Apriori-like algorithm to find association rules
    public generateRules() {
        const interactions = UserTrackingService.getInteractions();
        const purchases = interactions.filter(i => i.type === 'purchase');

        // Group purchases by user to form "baskets"
        // In a real app, we'd group by orderId, but here we'll use user sessions/history
        const userBaskets: Record<string, string[]> = {};

        purchases.forEach(p => {
            if (!userBaskets[p.userId]) {
                userBaskets[p.userId] = [];
            }
            // Avoid duplicates in same basket
            if (!userBaskets[p.userId].includes(p.productId)) {
                userBaskets[p.userId].push(p.productId);
            }
        });

        const baskets = Object.values(userBaskets).filter(b => b.length > 1);
        const totalBaskets = baskets.length;

        if (totalBaskets === 0) return;

        // Calculate support for individual items
        const itemSupport: Record<string, number> = {};
        baskets.forEach(basket => {
            basket.forEach(item => {
                itemSupport[item] = (itemSupport[item] || 0) + 1;
            });
        });

        // Calculate support for pairs
        const pairSupport: Record<string, number> = {};
        baskets.forEach(basket => {
            for (let i = 0; i < basket.length; i++) {
                for (let j = i + 1; j < basket.length; j++) {
                    const p1 = basket[i];
                    const p2 = basket[j];
                    // Sort to ensure consistent key
                    const key = [p1, p2].sort().join('|');
                    pairSupport[key] = (pairSupport[key] || 0) + 1;
                }
            }
        });

        // Generate rules
        this.rules = [];
        Object.entries(pairSupport).forEach(([key, count]) => {
            const [p1, p2] = key.split('|');
            const supportPair = count / totalBaskets;
            const supportP1 = itemSupport[p1] / totalBaskets;
            const supportP2 = itemSupport[p2] / totalBaskets;

            // Rule: If P1 -> P2
            const confidence1 = supportPair / supportP1;
            const lift1 = confidence1 / supportP2;

            if (confidence1 >= this.minConfidence && lift1 >= this.minLift) {
                this.rules.push({
                    productId: p1,
                    relatedProductId: p2,
                    confidence: confidence1,
                    lift: lift1
                });
            }

            // Rule: If P2 -> P1
            const confidence2 = supportPair / supportP2;
            const lift2 = confidence2 / supportP1;

            if (confidence2 >= this.minConfidence && lift2 >= this.minLift) {
                this.rules.push({
                    productId: p2,
                    relatedProductId: p1,
                    confidence: confidence2,
                    lift: lift2
                });
            }
        });

        // Sort by confidence
        this.rules.sort((a, b) => b.confidence - a.confidence);

        console.log(`Generated ${this.rules.length} bundle rules`);
    }

    public getBundleSuggestions(productId: string, allProducts: Product[], limit: number = 2): Product[] {
        // Refresh rules occasionally (in a real app)
        if (this.rules.length === 0) {
            this.generateRules();
        }

        const relevantRules = this.rules
            .filter(r => r.productId === productId)
            .sort((a, b) => b.confidence - a.confidence)
            .slice(0, limit);

        return relevantRules
            .map(r => allProducts.find(p => p.id === r.relatedProductId))
            .filter((p): p is Product => p !== undefined);
    }
}

export default new BundleService();

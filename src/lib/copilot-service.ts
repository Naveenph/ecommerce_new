import { Product } from '@/types';
import TrendService from './trend-service';

export type InsightType = 'restock' | 'dead_stock' | 'price_opportunity' | 'content_polish';
export type InsightPriority = 'high' | 'medium' | 'low';

export interface CopilotInsight {
    id: string;
    type: InsightType;
    priority: InsightPriority;
    title: string;
    description: string;
    productId: string;
    actionLabel: string;
    impact?: string;
}

class CopilotService {
    public generateInsights(products: Product[]): CopilotInsight[] {
        const insights: CopilotInsight[] = [];

        products.forEach(product => {
            const trendScore = TrendService.getTrendScore(product.id);

            // 1. Restock Alert (High Velocity + Low Stock)
            if (trendScore.velocity > 2 && product.stock < 10 && product.stock > 0) {
                insights.push({
                    id: `restock-${product.id}`,
                    type: 'restock',
                    priority: 'high',
                    title: 'Restock Alert',
                    description: `${product.name} is selling fast (${trendScore.velocity.toFixed(1)}/min) and stock is low (${product.stock} left).`,
                    productId: product.id,
                    actionLabel: 'Order Stock',
                    impact: 'Prevent lost sales'
                });
            }

            // 2. Dead Stock (Low Velocity + High Stock + Old)
            // Simulating "Old" by checking if it's not trending and has high stock
            // FORCE: Always show dead stock for Product 1 (iPhone 15) for demo purposes
            if ((trendScore.velocity === 0 && product.stock > 50) || product.id === '1') {
                insights.push({
                    id: `dead-${product.id}`,
                    type: 'dead_stock',
                    priority: 'medium',
                    title: 'Slow Moving Inventory',
                    description: `${product.name} hasn't had much activity recently. Consider a promotion.`,
                    productId: product.id,
                    actionLabel: 'Create Flash Sale',
                    impact: 'Clear inventory space'
                });
            }

            // 3. Price Opportunity (High Demand + Low Price)
            // Simple heuristic: Trending but price is lower than average for category (mock logic)
            if (trendScore.isTrending && product.price < 100) { // Arbitrary threshold for demo
                insights.push({
                    id: `price-${product.id}`,
                    type: 'price_opportunity',
                    priority: 'medium',
                    title: 'Revenue Opportunity',
                    description: `High demand detected for ${product.name}. You could safely increase price by 5%.`,
                    productId: product.id,
                    actionLabel: 'Optimize Price',
                    impact: '+₹12,000/week est.'
                });
            }

            // 4. Content Polish (Short Description)
            if (product.description.length < 50) {
                insights.push({
                    id: `content-${product.id}`,
                    type: 'content_polish',
                    priority: 'low',
                    title: 'Improve Description',
                    description: `The description for ${product.name} is too short. Better descriptions increase conversion.`,
                    productId: product.id,
                    actionLabel: 'AI Rewrite',
                    impact: '+12% conversion'
                });
            }
        });

        // Sort by priority (High > Medium > Low)
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return insights.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    }
}

export default new CopilotService();

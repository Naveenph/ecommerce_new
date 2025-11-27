import { Product } from '@/types';

interface TrendScore {
    productId: string;
    velocity: number; // interactions per minute
    isTrending: boolean;
    rank: number;
}

class TrendService {
    private interactionLog: { productId: string; timestamp: number }[] = [];
    private windowSize = 15 * 60 * 1000; // 15 minutes
    private trendingThreshold = 5; // interactions per minute to be considered trending

    constructor() {
        // Load simulated initial data
        this.simulateGlobalActivity();

        // Start background simulation of "other users"
        setInterval(() => this.simulateGlobalActivity(), 30000);
    }

    private simulateGlobalActivity() {
        // Simulate random interactions from "other users" to make the app feel alive
        const now = Date.now();
        const numInteractions = Math.floor(Math.random() * 10) + 5;

        for (let i = 0; i < numInteractions; i++) {
            // Pick a random product ID (simulated)
            const randomId = Math.floor(Math.random() * 20) + 1;
            this.interactionLog.push({
                productId: String(randomId),
                timestamp: now - Math.floor(Math.random() * 60000)
            });
        }

        this.cleanupOldLogs();
    }

    public trackInteraction(productId: string) {
        this.interactionLog.push({
            productId,
            timestamp: Date.now()
        });
    }

    private cleanupOldLogs() {
        const cutoff = Date.now() - this.windowSize;
        this.interactionLog = this.interactionLog.filter(log => log.timestamp > cutoff);
    }

    public getTrendScore(productId: string): TrendScore {
        this.cleanupOldLogs();

        const productInteractions = this.interactionLog.filter(log => log.productId === productId);
        const velocity = productInteractions.length / 15; // per minute (over 15 min window)

        // Calculate rank
        const allCounts: Record<string, number> = {};
        this.interactionLog.forEach(log => {
            allCounts[log.productId] = (allCounts[log.productId] || 0) + 1;
        });

        const sortedIds = Object.entries(allCounts)
            .sort(([, a], [, b]) => b - a)
            .map(([id]) => id);

        const rank = sortedIds.indexOf(productId) + 1;

        return {
            productId,
            velocity,
            isTrending: velocity > 0.5, // Lower threshold for demo purposes
            rank: rank > 0 ? rank : 999
        };
    }

    public getTrendingProducts(limit: number = 5): string[] {
        this.cleanupOldLogs();

        const allCounts: Record<string, number> = {};
        this.interactionLog.forEach(log => {
            allCounts[log.productId] = (allCounts[log.productId] || 0) + 1;
        });

        return Object.entries(allCounts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, limit)
            .map(([id]) => id);
    }
}

export default new TrendService();

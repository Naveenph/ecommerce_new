import { Product } from '@/types';

/**
 * User Tracking Service
 * Tracks user interactions with products for ML recommendation engine
 * All data is stored locally in browser localStorage for privacy
 */

export interface UserInteraction {
    userId: string;
    productId: string;
    type: 'view' | 'click' | 'cart_add' | 'purchase';
    timestamp: Date;
    duration?: number;
    metadata?: Record<string, any>;
}

export interface UserPreferences {
    userId: string;
    favoriteCategories: string[];
    priceRange: { min: number; max: number };
    viewedProducts: string[];
    purchasedProducts: string[];
    lastUpdated: Date;
}

class UserTrackingService {
    private static INTERACTIONS_KEY = 'ml_user_interactions';
    private static PREFERENCES_KEY = 'ml_user_preferences';
    private static MAX_INTERACTIONS = 1000; // Keep last 1000 interactions

    /**
     * Track a user interaction with a product
     */
    static trackInteraction(
        userId: string,
        productId: string,
        type: UserInteraction['type'],
        metadata?: Record<string, any>
    ): void {
        const interaction: UserInteraction = {
            userId,
            productId,
            type,
            timestamp: new Date(),
            metadata,
        };

        const interactions = this.getInteractions();
        interactions.push(interaction);

        // Keep only the most recent interactions
        const trimmed = interactions.slice(-this.MAX_INTERACTIONS);
        localStorage.setItem(this.INTERACTIONS_KEY, JSON.stringify(trimmed));

        // Update user preferences
        this.updatePreferences(userId, productId, type);
    }

    /**
     * Track product view with duration
     */
    static trackView(userId: string, productId: string, duration?: number): void {
        this.trackInteraction(userId, productId, 'view', { duration });
    }

    /**
     * Track product click
     */
    static trackClick(userId: string, productId: string): void {
        this.trackInteraction(userId, productId, 'click');
    }

    /**
     * Track add to cart
     */
    static trackCartAdd(userId: string, productId: string): void {
        this.trackInteraction(userId, productId, 'cart_add');
    }

    /**
     * Track purchase
     */
    static trackPurchase(userId: string, productIds: string[]): void {
        productIds.forEach((productId) => {
            this.trackInteraction(userId, productId, 'purchase');
        });
    }

    /**
     * Get all interactions
     */
    static getInteractions(): UserInteraction[] {
        const data = localStorage.getItem(this.INTERACTIONS_KEY);
        if (!data) return [];

        const interactions = JSON.parse(data);
        // Convert timestamp strings back to Date objects
        return interactions.map((i: any) => ({
            ...i,
            timestamp: new Date(i.timestamp),
        }));
    }

    /**
     * Get interactions for a specific user
     */
    static getUserInteractions(userId: string): UserInteraction[] {
        return this.getInteractions().filter((i) => i.userId === userId);
    }

    /**
     * Get interactions for a specific product
     */
    static getProductInteractions(productId: string): UserInteraction[] {
        return this.getInteractions().filter((i) => i.productId === productId);
    }

    /**
     * Update user preferences based on interactions
     */
    private static updatePreferences(
        userId: string,
        productId: string,
        type: UserInteraction['type']
    ): void {
        const preferences = this.getUserPreferences(userId);

        // Add to viewed products
        if (!preferences.viewedProducts.includes(productId)) {
            preferences.viewedProducts.push(productId);
        }

        // Add to purchased products
        if (type === 'purchase' && !preferences.purchasedProducts.includes(productId)) {
            preferences.purchasedProducts.push(productId);
        }

        preferences.lastUpdated = new Date();
        this.saveUserPreferences(preferences);
    }

    /**
     * Get user preferences
     */
    static getUserPreferences(userId: string): UserPreferences {
        const data = localStorage.getItem(this.PREFERENCES_KEY);
        const allPreferences: Record<string, UserPreferences> = data ? JSON.parse(data) : {};

        if (allPreferences[userId]) {
            return {
                ...allPreferences[userId],
                lastUpdated: new Date(allPreferences[userId].lastUpdated),
            };
        }

        // Return default preferences for new user
        return {
            userId,
            favoriteCategories: [],
            priceRange: { min: 0, max: 200000 },
            viewedProducts: [],
            purchasedProducts: [],
            lastUpdated: new Date(),
        };
    }

    /**
     * Save user preferences
     */
    private static saveUserPreferences(preferences: UserPreferences): void {
        const data = localStorage.getItem(this.PREFERENCES_KEY);
        const allPreferences: Record<string, UserPreferences> = data ? JSON.parse(data) : {};
        allPreferences[preferences.userId] = preferences;
        localStorage.setItem(this.PREFERENCES_KEY, JSON.stringify(allPreferences));
    }

    /**
     * Update favorite categories based on interactions
     */
    static updateFavoriteCategories(userId: string, products: Product[]): void {
        const interactions = this.getUserInteractions(userId);
        const categoryCount: Record<string, number> = {};

        // Count interactions per category
        interactions.forEach((interaction) => {
            const product = products.find((p) => p.id === interaction.productId);
            if (product) {
                categoryCount[product.category] = (categoryCount[product.category] || 0) + 1;
            }
        });

        // Sort categories by interaction count
        const sortedCategories = Object.entries(categoryCount)
            .sort(([, a], [, b]) => b - a)
            .map(([category]) => category);

        const preferences = this.getUserPreferences(userId);
        preferences.favoriteCategories = sortedCategories.slice(0, 5); // Top 5 categories
        this.saveUserPreferences(preferences);
    }

    /**
     * Clear all tracking data (for privacy/testing)
     */
    static clearAllData(): void {
        localStorage.removeItem(this.INTERACTIONS_KEY);
        localStorage.removeItem(this.PREFERENCES_KEY);
    }

    /**
     * Get interaction statistics
     */
    static getStats(userId?: string): {
        totalInteractions: number;
        views: number;
        clicks: number;
        cartAdds: number;
        purchases: number;
    } {
        const interactions = userId
            ? this.getUserInteractions(userId)
            : this.getInteractions();

        return {
            totalInteractions: interactions.length,
            views: interactions.filter((i) => i.type === 'view').length,
            clicks: interactions.filter((i) => i.type === 'click').length,
            cartAdds: interactions.filter((i) => i.type === 'cart_add').length,
            purchases: interactions.filter((i) => i.type === 'purchase').length,
        };
    }
}

export default UserTrackingService;

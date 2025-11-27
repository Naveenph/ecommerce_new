import { Product } from '@/types';

/**
 * Synthetic Data Generator
 * Generates realistic user interaction data for training ML models
 * This simulates user behavior patterns for demo purposes
 */

export interface SyntheticUser {
    id: string;
    name: string;
    preferredCategories: string[];
    priceRange: { min: number; max: number };
    purchaseProbability: number; // 0-1
}

export interface SyntheticInteraction {
    userId: string;
    productId: string;
    type: 'view' | 'click' | 'cart_add' | 'purchase';
    timestamp: Date;
}

class SyntheticDataGenerator {
    private static readonly USER_COUNT = 100;
    private static readonly INTERACTION_COUNT = 2000;

    /**
     * Generate synthetic users with diverse preferences
     */
    static generateUsers(): SyntheticUser[] {
        const categories = ['Electronics', 'Fashion', 'Home', 'Books'];
        const users: SyntheticUser[] = [];

        for (let i = 0; i < this.USER_COUNT; i++) {
            // Create user personas with different preferences
            const preferredCategoryCount = Math.floor(Math.random() * 2) + 1; // 1-2 categories
            const shuffledCategories = [...categories].sort(() => Math.random() - 0.5);
            const preferredCategories = shuffledCategories.slice(0, preferredCategoryCount);

            // Different price sensitivities
            const priceSegment = Math.random();
            let priceRange: { min: number; max: number };

            if (priceSegment < 0.3) {
                // Budget conscious (30%)
                priceRange = { min: 0, max: 20000 };
            } else if (priceSegment < 0.7) {
                // Mid-range (40%)
                priceRange = { min: 10000, max: 60000 };
            } else {
                // Premium (30%)
                priceRange = { min: 30000, max: 150000 };
            }

            users.push({
                id: `synthetic_user_${i}`,
                name: `User ${i}`,
                preferredCategories,
                priceRange,
                purchaseProbability: 0.1 + Math.random() * 0.3, // 10-40% purchase rate
            });
        }

        return users;
    }

    /**
     * Generate realistic interactions based on user preferences
     */
    static generateInteractions(
        users: SyntheticUser[],
        products: Product[]
    ): SyntheticInteraction[] {
        const interactions: SyntheticInteraction[] = [];
        const now = new Date();

        for (let i = 0; i < this.INTERACTION_COUNT; i++) {
            const user = users[Math.floor(Math.random() * users.length)];

            // Select product based on user preferences (70% match, 30% random)
            const product = Math.random() < 0.7
                ? this.selectPreferredProduct(user, products)
                : products[Math.floor(Math.random() * products.length)];

            if (!product) continue;

            // Generate interaction sequence: view -> click -> cart_add -> purchase
            const timestamp = new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000); // Last 30 days

            // Always view
            interactions.push({
                userId: user.id,
                productId: product.id,
                type: 'view',
                timestamp: new Date(timestamp),
            });

            // 60% chance to click
            if (Math.random() < 0.6) {
                interactions.push({
                    userId: user.id,
                    productId: product.id,
                    type: 'click',
                    timestamp: new Date(timestamp.getTime() + 1000),
                });

                // 40% chance to add to cart after clicking
                if (Math.random() < 0.4) {
                    interactions.push({
                        userId: user.id,
                        productId: product.id,
                        type: 'cart_add',
                        timestamp: new Date(timestamp.getTime() + 2000),
                    });

                    // Purchase based on user's purchase probability
                    if (Math.random() < user.purchaseProbability) {
                        interactions.push({
                            userId: user.id,
                            productId: product.id,
                            type: 'purchase',
                            timestamp: new Date(timestamp.getTime() + 3000),
                        });
                    }
                }
            }
        }

        return interactions.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
    }

    /**
     * Select a product that matches user preferences
     */
    private static selectPreferredProduct(
        user: SyntheticUser,
        products: Product[]
    ): Product {
        // Filter products by user preferences
        const preferredProducts = products.filter(
            (p) =>
                user.preferredCategories.includes(p.category) &&
                p.price >= user.priceRange.min &&
                p.price <= user.priceRange.max
        );

        if (preferredProducts.length > 0) {
            return preferredProducts[Math.floor(Math.random() * preferredProducts.length)];
        }

        // Fallback to any product in price range
        const affordableProducts = products.filter(
            (p) => p.price >= user.priceRange.min && p.price <= user.priceRange.max
        );

        return affordableProducts.length > 0
            ? affordableProducts[Math.floor(Math.random() * affordableProducts.length)]
            : products[Math.floor(Math.random() * products.length)];
    }

    /**
     * Generate user-product interaction matrix for collaborative filtering
     * Returns a matrix where rows are users and columns are products
     */
    static generateInteractionMatrix(
        users: SyntheticUser[],
        products: Product[],
        interactions: SyntheticInteraction[]
    ): number[][] {
        const matrix: number[][] = [];

        users.forEach((user) => {
            const row: number[] = [];
            products.forEach((product) => {
                // Calculate interaction score for this user-product pair
                const userInteractions = interactions.filter(
                    (i) => i.userId === user.id && i.productId === product.id
                );

                let score = 0;
                userInteractions.forEach((interaction) => {
                    switch (interaction.type) {
                        case 'view':
                            score += 1;
                            break;
                        case 'click':
                            score += 2;
                            break;
                        case 'cart_add':
                            score += 3;
                            break;
                        case 'purchase':
                            score += 5;
                            break;
                    }
                });

                row.push(score);
            });
            matrix.push(row);
        });

        return matrix;
    }

    /**
     * Generate complete synthetic dataset
     */
    static generateDataset(products: Product[]): {
        users: SyntheticUser[];
        interactions: SyntheticInteraction[];
        matrix: number[][];
    } {
        const users = this.generateUsers();
        const interactions = this.generateInteractions(users, products);
        const matrix = this.generateInteractionMatrix(users, products, interactions);

        return { users, interactions, matrix };
    }

    /**
     * Save synthetic data to localStorage for persistence
     */
    static saveToLocalStorage(products: Product[]): void {
        const dataset = this.generateDataset(products);
        localStorage.setItem('ml_synthetic_data', JSON.stringify(dataset));
        console.log('✅ Generated synthetic dataset:', {
            users: dataset.users.length,
            interactions: dataset.interactions.length,
            matrixSize: `${dataset.matrix.length}x${dataset.matrix[0]?.length || 0}`,
        });
    }

    /**
     * Load synthetic data from localStorage
     */
    static loadFromLocalStorage(): {
        users: SyntheticUser[];
        interactions: SyntheticInteraction[];
        matrix: number[][];
    } | null {
        const data = localStorage.getItem('ml_synthetic_data');
        if (!data) return null;

        const dataset = JSON.parse(data);
        // Convert timestamp strings back to Date objects
        dataset.interactions = dataset.interactions.map((i: any) => ({
            ...i,
            timestamp: new Date(i.timestamp),
        }));

        return dataset;
    }
}

export default SyntheticDataGenerator;

import * as tf from '@tensorflow/tfjs';
import { Product, Recommendation } from '@/types';
import UserTrackingService from './user-tracking';
import SyntheticDataGenerator from './synthetic-data-generator';

/**
 * Product Recommendation Model
 * Uses hybrid approach: collaborative filtering + content-based filtering
 */

class RecommendationModel {
    private static instance: RecommendationModel;
    private initialized = false;

    private constructor() { }

    static getInstance(): RecommendationModel {
        if (!RecommendationModel.instance) {
            RecommendationModel.instance = new RecommendationModel();
        }
        return RecommendationModel.instance;
    }

    /**
     * Initialize the recommendation model
     */
    async initialize(products: Product[]): Promise<void> {
        if (this.initialized) return;

        // Generate synthetic data if not exists
        let syntheticData = SyntheticDataGenerator.loadFromLocalStorage();
        if (!syntheticData) {
            console.log('🔄 Generating synthetic training data...');
            SyntheticDataGenerator.saveToLocalStorage(products);
            syntheticData = SyntheticDataGenerator.loadFromLocalStorage();
        }

        this.initialized = true;
        console.log('✅ Recommendation model initialized');
    }

    /**
     * Get personalized recommendations for a user
     */
    async getRecommendations(
        userId: string,
        products: Product[],
        limit: number = 6
    ): Promise<Recommendation[]> {
        if (!this.initialized) {
            await this.initialize(products);
        }

        // Get user interactions
        const userInteractions = UserTrackingService.getUserInteractions(userId);

        if (userInteractions.length === 0) {
            // New user - return popular products
            return this.getPopularProducts(products, limit);
        }

        // Hybrid approach: combine collaborative and content-based
        const collaborativeRecs = await this.collaborativeFiltering(userId, products, limit);
        const contentBasedRecs = await this.contentBasedFiltering(userId, products, limit);

        // Merge and deduplicate
        const merged = this.mergeRecommendations(collaborativeRecs, contentBasedRecs, limit);

        return merged;
    }

    /**
     * Collaborative filtering using user-product interaction matrix
     */
    private async collaborativeFiltering(
        userId: string,
        products: Product[],
        limit: number
    ): Promise<Recommendation[]> {
        const syntheticData = SyntheticDataGenerator.loadFromLocalStorage();
        if (!syntheticData) return [];

        // Get user's interaction vector
        const userInteractions = UserTrackingService.getUserInteractions(userId);
        const userVector = this.createUserVector(userId, products, userInteractions);

        // Find similar users using cosine similarity
        const similarUsers = this.findSimilarUsers(userVector, syntheticData.matrix);

        // Get products that similar users liked but current user hasn't interacted with
        const viewedProductIds = new Set(userInteractions.map((i) => i.productId));
        const recommendations: Recommendation[] = [];

        // Aggregate scores from similar users
        const productScores: Record<string, number> = {};

        similarUsers.forEach(({ userIndex, similarity }) => {
            syntheticData.matrix[userIndex].forEach((score, productIndex) => {
                const product = products[productIndex];
                if (product && !viewedProductIds.has(product.id) && score > 0) {
                    productScores[product.id] = (productScores[product.id] || 0) + score * similarity;
                }
            });
        });

        // Convert to recommendations
        Object.entries(productScores)
            .sort(([, a], [, b]) => b - a)
            .slice(0, limit)
            .forEach(([productId, score]) => {
                recommendations.push({
                    productId,
                    score: Math.min(score / 10, 1), // Normalize to 0-1
                    reason: 'Users with similar interests also liked this',
                    type: 'collaborative',
                });
            });

        return recommendations;
    }

    /**
     * Content-based filtering using product features
     */
    private async contentBasedFiltering(
        userId: string,
        products: Product[],
        limit: number
    ): Promise<Recommendation[]> {
        const userInteractions = UserTrackingService.getUserInteractions(userId);
        if (userInteractions.length === 0) return [];

        // Get products user has interacted with
        const interactedProducts = userInteractions
            .map((i) => products.find((p) => p.id === i.productId))
            .filter((p): p is Product => p !== undefined);

        if (interactedProducts.length === 0) return [];

        // Calculate user's preferred features
        const preferredCategories = this.getPreferredCategories(interactedProducts);
        const preferredPriceRange = this.getPreferredPriceRange(interactedProducts);

        // Find similar products
        const viewedProductIds = new Set(userInteractions.map((i) => i.productId));
        const recommendations: Recommendation[] = [];

        products.forEach((product) => {
            if (viewedProductIds.has(product.id)) return;

            let score = 0;

            // Category match
            if (preferredCategories.includes(product.category)) {
                score += 0.5;
            }

            // Price range match
            if (
                product.price >= preferredPriceRange.min &&
                product.price <= preferredPriceRange.max
            ) {
                score += 0.3;
            }

            // Rating bonus
            if (product.rating && product.rating >= 4.5) {
                score += 0.2;
            }

            if (score > 0.3) {
                recommendations.push({
                    productId: product.id,
                    score,
                    reason: `Similar to products you've viewed in ${product.category}`,
                    type: 'content-based',
                });
            }
        });

        return recommendations.sort((a, b) => b.score - a.score).slice(0, limit);
    }

    /**
     * Get similar products based on a specific product
     */
    async getSimilarProducts(
        productId: string,
        products: Product[],
        limit: number = 6
    ): Promise<Recommendation[]> {
        const targetProduct = products.find((p) => p.id === productId);
        if (!targetProduct) return [];

        const recommendations: Recommendation[] = [];

        products.forEach((product) => {
            if (product.id === productId) return;

            let score = 0;

            // Same category
            if (product.category === targetProduct.category) {
                score += 0.6;
            }

            // Similar price (within 30%)
            const priceDiff = Math.abs(product.price - targetProduct.price) / targetProduct.price;
            if (priceDiff < 0.3) {
                score += 0.3;
            }

            // Similar rating
            if (product.rating && targetProduct.rating) {
                const ratingDiff = Math.abs(product.rating - targetProduct.rating);
                if (ratingDiff < 0.5) {
                    score += 0.1;
                }
            }

            if (score > 0.5) {
                recommendations.push({
                    productId: product.id,
                    score,
                    reason: `Similar ${product.category} product`,
                    type: 'content-based',
                });
            }
        });

        return recommendations.sort((a, b) => b.score - a.score).slice(0, limit);
    }

    /**
     * Get popular products (fallback for new users)
     */
    private getPopularProducts(products: Product[], limit: number): Recommendation[] {
        return products
            .filter((p) => p.rating && p.reviewCount)
            .sort((a, b) => {
                const scoreA = (a.rating || 0) * Math.log(a.reviewCount || 1);
                const scoreB = (b.rating || 0) * Math.log(b.reviewCount || 1);
                return scoreB - scoreA;
            })
            .slice(0, limit)
            .map((product) => ({
                productId: product.id,
                score: 0.8,
                reason: 'Popular among all users',
                type: 'content-based' as const,
            }));
    }

    /**
     * Create user interaction vector
     */
    private createUserVector(
        userId: string,
        products: Product[],
        interactions: any[]
    ): number[] {
        const vector = new Array(products.length).fill(0);

        interactions.forEach((interaction) => {
            const productIndex = products.findIndex((p) => p.id === interaction.productId);
            if (productIndex !== -1) {
                switch (interaction.type) {
                    case 'view':
                        vector[productIndex] += 1;
                        break;
                    case 'click':
                        vector[productIndex] += 2;
                        break;
                    case 'cart_add':
                        vector[productIndex] += 3;
                        break;
                    case 'purchase':
                        vector[productIndex] += 5;
                        break;
                }
            }
        });

        return vector;
    }

    /**
     * Find similar users using cosine similarity
     */
    private findSimilarUsers(
        userVector: number[],
        matrix: number[][],
        topK: number = 10
    ): Array<{ userIndex: number; similarity: number }> {
        const similarities: Array<{ userIndex: number; similarity: number }> = [];

        matrix.forEach((otherVector, index) => {
            const similarity = this.cosineSimilarity(userVector, otherVector);
            if (similarity > 0.1) {
                similarities.push({ userIndex: index, similarity });
            }
        });

        return similarities
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, topK);
    }

    /**
     * Calculate cosine similarity between two vectors
     */
    private cosineSimilarity(vecA: number[], vecB: number[]): number {
        let dotProduct = 0;
        let normA = 0;
        let normB = 0;

        for (let i = 0; i < vecA.length; i++) {
            dotProduct += vecA[i] * vecB[i];
            normA += vecA[i] * vecA[i];
            normB += vecB[i] * vecB[i];
        }

        if (normA === 0 || normB === 0) return 0;
        return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
    }

    /**
     * Get preferred categories from user's interactions
     */
    private getPreferredCategories(products: Product[]): string[] {
        const categoryCount: Record<string, number> = {};
        products.forEach((p) => {
            categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
        });

        return Object.entries(categoryCount)
            .sort(([, a], [, b]) => b - a)
            .map(([category]) => category);
    }

    /**
     * Get preferred price range from user's interactions
     */
    private getPreferredPriceRange(products: Product[]): { min: number; max: number } {
        const prices = products.map((p) => p.price);
        const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
        const stdDev = Math.sqrt(
            prices.reduce((sum, p) => sum + Math.pow(p - avgPrice, 2), 0) / prices.length
        );

        return {
            min: Math.max(0, avgPrice - stdDev),
            max: avgPrice + stdDev,
        };
    }

    /**
     * Merge collaborative and content-based recommendations
     */
    private mergeRecommendations(
        collaborative: Recommendation[],
        contentBased: Recommendation[],
        limit: number
    ): Recommendation[] {
        const merged: Record<string, Recommendation> = {};

        // Add collaborative recommendations with higher weight
        collaborative.forEach((rec) => {
            merged[rec.productId] = {
                ...rec,
                score: rec.score * 0.6,
                type: 'hybrid',
            };
        });

        // Add content-based recommendations
        contentBased.forEach((rec) => {
            if (merged[rec.productId]) {
                // Combine scores if product appears in both
                merged[rec.productId].score += rec.score * 0.4;
                merged[rec.productId].reason = 'Recommended based on your preferences and similar users';
            } else {
                merged[rec.productId] = {
                    ...rec,
                    score: rec.score * 0.4,
                    type: 'hybrid',
                };
            }
        });

        return Object.values(merged)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);
    }
}

export default RecommendationModel;

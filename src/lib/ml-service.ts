import { Product, Recommendation, PriceInsight } from '@/types';
import RecommendationModel from './recommendation-model';
import PricingModel from './pricing-model';
import UserTrackingService from './user-tracking';

/**
 * ML Service
 * Central service for all machine learning operations
 */

class MLService {
    private static instance: MLService;
    private recommendationModel: RecommendationModel;
    private pricingModel: PricingModel;
    private initialized = false;

    private constructor() {
        this.recommendationModel = RecommendationModel.getInstance();
        this.pricingModel = PricingModel.getInstance();
    }

    static getInstance(): MLService {
        if (!MLService.instance) {
            MLService.instance = new MLService();
        }
        return MLService.instance;
    }

    /**
     * Initialize ML models
     */
    async initialize(products: Product[]): Promise<void> {
        if (this.initialized) return;

        console.log('🤖 Initializing ML Service...');
        await this.recommendationModel.initialize(products);
        this.initialized = true;
        console.log('✅ ML Service ready');
    }

    /**
     * Get personalized product recommendations
     */
    async getRecommendations(
        userId: string,
        products: Product[],
        limit: number = 6
    ): Promise<Recommendation[]> {
        if (!this.initialized) {
            await this.initialize(products);
        }
        return this.recommendationModel.getRecommendations(userId, products, limit);
    }

    /**
     * Get similar products
     */
    async getSimilarProducts(
        productId: string,
        products: Product[],
        limit: number = 6
    ): Promise<Recommendation[]> {
        if (!this.initialized) {
            await this.initialize(products);
        }
        return this.recommendationModel.getSimilarProducts(productId, products, limit);
    }

    /**
     * Get price optimization insight
     */
    async getPriceInsight(product: Product, allProducts: Product[]): Promise<PriceInsight> {
        return this.pricingModel.getPriceInsight(product, allProducts);
    }

    /**
     * Get batch price insights
     */
    async getBatchPriceInsights(products: Product[]): Promise<PriceInsight[]> {
        return this.pricingModel.getBatchPriceInsights(products);
    }

    /**
     * Track user interaction
     */
    trackInteraction(
        userId: string,
        productId: string,
        type: 'view' | 'click' | 'cart_add' | 'purchase',
        metadata?: Record<string, any>
    ): void {
        UserTrackingService.trackInteraction(userId, productId, type, metadata);
    }

    /**
     * Track product view
     */
    trackView(userId: string, productId: string, duration?: number): void {
        UserTrackingService.trackView(userId, productId, duration);
    }

    /**
     * Track product click
     */
    trackClick(userId: string, productId: string): void {
        UserTrackingService.trackClick(userId, productId);
    }

    /**
     * Track add to cart
     */
    trackCartAdd(userId: string, productId: string): void {
        UserTrackingService.trackCartAdd(userId, productId);
    }

    /**
     * Track purchase
     */
    trackPurchase(userId: string, productIds: string[]): void {
        UserTrackingService.trackPurchase(userId, productIds);
    }

    /**
     * Get user interaction statistics
     */
    getUserStats(userId: string) {
        return UserTrackingService.getStats(userId);
    }

    /**
     * Check if ML service is ready
     */
    isReady(): boolean {
        return this.initialized;
    }
}

export default MLService;

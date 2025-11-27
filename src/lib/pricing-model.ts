import { Product, PriceInsight } from '@/types';
import UserTrackingService from './user-tracking';

/**
 * Dynamic Pricing Model
 * Provides AI-powered price optimization suggestions based on:
 * - Demand (views, cart adds, purchases)
 * - Competition (market trends)
 * - Historical performance
 * - Price elasticity
 */

class PricingModel {
    private static instance: PricingModel;

    private constructor() { }

    static getInstance(): PricingModel {
        if (!PricingModel.instance) {
            PricingModel.instance = new PricingModel();
        }
        return PricingModel.instance;
    }

    /**
     * Get price optimization insights for a product
     */
    async getPriceInsight(product: Product, allProducts: Product[]): Promise<PriceInsight> {
        // Analyze demand
        const demand = this.analyzeDemand(product.id);

        // Analyze competition
        const competitionAnalysis = this.analyzeCompetition(product, allProducts);

        // Calculate price elasticity
        const elasticity = this.calculatePriceElasticity(product, demand);

        // Generate price suggestion
        const suggestedPrice = this.calculateOptimalPrice(
            product,
            demand,
            competitionAnalysis,
            elasticity
        );

        // Generate reasoning
        const reasoning = this.generateReasoning(
            product,
            demand,
            competitionAnalysis,
            suggestedPrice
        );

        // Calculate expected impact
        const expectedImpact = this.calculateExpectedImpact(
            product.price,
            suggestedPrice,
            elasticity,
            demand
        );

        // Calculate confidence score
        const confidence = this.calculateConfidence(demand, competitionAnalysis);

        return {
            productId: product.id,
            currentPrice: product.price,
            suggestedPrice: Math.round(suggestedPrice),
            confidence,
            reasoning,
            demandForecast: demand.level,
            priceElasticity: elasticity,
            expectedImpact,
        };
    }

    /**
     * Analyze product demand based on user interactions
     */
    private analyzeDemand(productId: string): {
        views: number;
        clicks: number;
        cartAdds: number;
        purchases: number;
        level: 'high' | 'medium' | 'low';
        trend: 'increasing' | 'stable' | 'decreasing';
    } {
        const interactions = UserTrackingService.getProductInteractions(productId);

        const views = interactions.filter((i) => i.type === 'view').length;
        const clicks = interactions.filter((i) => i.type === 'click').length;
        const cartAdds = interactions.filter((i) => i.type === 'cart_add').length;
        const purchases = interactions.filter((i) => i.type === 'purchase').length;

        // Calculate demand score
        const demandScore = views * 1 + clicks * 2 + cartAdds * 3 + purchases * 5;

        // Determine demand level
        let level: 'high' | 'medium' | 'low';
        if (demandScore > 100) level = 'high';
        else if (demandScore > 30) level = 'medium';
        else level = 'low';

        // Analyze trend (last 7 days vs previous 7 days)
        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

        const recentInteractions = interactions.filter(
            (i) => i.timestamp >= sevenDaysAgo
        ).length;
        const previousInteractions = interactions.filter(
            (i) => i.timestamp >= fourteenDaysAgo && i.timestamp < sevenDaysAgo
        ).length;

        let trend: 'increasing' | 'stable' | 'decreasing';
        if (recentInteractions > previousInteractions * 1.2) trend = 'increasing';
        else if (recentInteractions < previousInteractions * 0.8) trend = 'decreasing';
        else trend = 'stable';

        return { views, clicks, cartAdds, purchases, level, trend };
    }

    /**
     * Analyze competition in the same category
     */
    private analyzeCompetition(
        product: Product,
        allProducts: Product[]
    ): {
        avgPrice: number;
        minPrice: number;
        maxPrice: number;
        position: 'below' | 'average' | 'above';
        competitorCount: number;
    } {
        const competitors = allProducts.filter(
            (p) => p.category === product.category && p.id !== product.id
        );

        if (competitors.length === 0) {
            return {
                avgPrice: product.price,
                minPrice: product.price,
                maxPrice: product.price,
                position: 'average',
                competitorCount: 0,
            };
        }

        const prices = competitors.map((p) => p.price);
        const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);

        let position: 'below' | 'average' | 'above';
        if (product.price < avgPrice * 0.9) position = 'below';
        else if (product.price > avgPrice * 1.1) position = 'above';
        else position = 'average';

        return {
            avgPrice,
            minPrice,
            maxPrice,
            position,
            competitorCount: competitors.length,
        };
    }

    /**
     * Calculate price elasticity (simplified model)
     */
    private calculatePriceElasticity(
        product: Product,
        demand: ReturnType<typeof this.analyzeDemand>
    ): number {
        // Higher demand = lower elasticity (less price sensitive)
        // Lower demand = higher elasticity (more price sensitive)

        const baseElasticity = 1.5; // Typical for retail products

        if (demand.level === 'high') {
            return baseElasticity * 0.7; // Less elastic
        } else if (demand.level === 'low') {
            return baseElasticity * 1.3; // More elastic
        }

        return baseElasticity;
    }

    /**
     * Calculate optimal price
     */
    private calculateOptimalPrice(
        product: Product,
        demand: ReturnType<typeof this.analyzeDemand>,
        competition: ReturnType<typeof this.analyzeCompetition>,
        elasticity: number
    ): number {
        let suggestedPrice = product.price;

        // High demand + increasing trend = increase price
        if (demand.level === 'high' && demand.trend === 'increasing') {
            suggestedPrice *= 1.05; // 5% increase
        }

        // Low demand + decreasing trend = decrease price
        if (demand.level === 'low' && demand.trend === 'decreasing') {
            suggestedPrice *= 0.95; // 5% decrease
        }

        // Adjust based on competition
        if (competition.position === 'above' && demand.level !== 'high') {
            // Price is high compared to competitors and demand isn't high
            suggestedPrice = Math.min(suggestedPrice, competition.avgPrice * 1.05);
        }

        if (competition.position === 'below' && demand.level === 'high') {
            // Price is low and demand is high - opportunity to increase
            suggestedPrice = Math.max(suggestedPrice, competition.avgPrice * 0.95);
        }

        // Consider stock levels
        if (product.stock < 10 && demand.level === 'high') {
            suggestedPrice *= 1.03; // Slight increase for low stock + high demand
        }

        if (product.stock > 50 && demand.level === 'low') {
            suggestedPrice *= 0.97; // Slight decrease to move inventory
        }

        // Don't suggest extreme changes
        const maxChange = 0.15; // Max 15% change
        const minPrice = product.price * (1 - maxChange);
        const maxPrice = product.price * (1 + maxChange);

        return Math.max(minPrice, Math.min(maxPrice, suggestedPrice));
    }

    /**
     * Generate reasoning for price suggestion
     */
    private generateReasoning(
        product: Product,
        demand: ReturnType<typeof this.analyzeDemand>,
        competition: ReturnType<typeof this.analyzeCompetition>,
        suggestedPrice: number
    ): string[] {
        const reasoning: string[] = [];
        const priceChange = ((suggestedPrice - product.price) / product.price) * 100;

        // Demand-based reasoning
        if (demand.level === 'high') {
            reasoning.push(`High demand detected (${demand.purchases} purchases, ${demand.cartAdds} cart adds)`);
        } else if (demand.level === 'low') {
            reasoning.push(`Low demand observed (${demand.views} views, ${demand.purchases} purchases)`);
        }

        // Trend-based reasoning
        if (demand.trend === 'increasing') {
            reasoning.push('Demand is trending upward - price increase recommended');
        } else if (demand.trend === 'decreasing') {
            reasoning.push('Demand is declining - price reduction may help');
        }

        // Competition-based reasoning
        if (competition.competitorCount > 0) {
            if (competition.position === 'above') {
                reasoning.push(
                    `Current price is ${Math.round(((product.price - competition.avgPrice) / competition.avgPrice) * 100)}% above category average (₹${Math.round(competition.avgPrice)})`
                );
            } else if (competition.position === 'below') {
                reasoning.push(
                    `Current price is ${Math.round(((competition.avgPrice - product.price) / competition.avgPrice) * 100)}% below category average (₹${Math.round(competition.avgPrice)})`
                );
            }
        }

        // Stock-based reasoning
        if (product.stock < 10) {
            reasoning.push(`Low stock (${product.stock} units) - premium pricing justified`);
        } else if (product.stock > 50) {
            reasoning.push(`High inventory (${product.stock} units) - consider promotional pricing`);
        }

        // Price change summary
        if (Math.abs(priceChange) > 1) {
            const direction = priceChange > 0 ? 'increase' : 'decrease';
            reasoning.push(
                `Recommended ${direction} of ${Math.abs(priceChange).toFixed(1)}% to optimize revenue`
            );
        } else {
            reasoning.push('Current price is optimal - no change recommended');
        }

        return reasoning;
    }

    /**
     * Calculate expected impact of price change
     */
    private calculateExpectedImpact(
        currentPrice: number,
        suggestedPrice: number,
        elasticity: number,
        demand: ReturnType<typeof this.analyzeDemand>
    ): { salesChange: number; revenueChange: number } {
        const priceChange = ((suggestedPrice - currentPrice) / currentPrice) * 100;

        // Sales change = -elasticity * price change
        const salesChange = -elasticity * priceChange;

        // Revenue change = (1 + price change) * (1 + sales change) - 1
        const revenueChange = ((1 + priceChange / 100) * (1 + salesChange / 100) - 1) * 100;

        return {
            salesChange: Math.round(salesChange * 10) / 10,
            revenueChange: Math.round(revenueChange * 10) / 10,
        };
    }

    /**
     * Calculate confidence score for the suggestion
     */
    private calculateConfidence(
        demand: ReturnType<typeof this.analyzeDemand>,
        competition: ReturnType<typeof this.analyzeCompetition>
    ): number {
        let confidence = 0.5; // Base confidence

        // More interactions = higher confidence
        const totalInteractions = demand.views + demand.clicks + demand.cartAdds + demand.purchases;
        if (totalInteractions > 50) confidence += 0.2;
        else if (totalInteractions > 20) confidence += 0.1;

        // More competitors = higher confidence in market analysis
        if (competition.competitorCount > 5) confidence += 0.15;
        else if (competition.competitorCount > 2) confidence += 0.1;

        // Clear trend = higher confidence
        if (demand.trend !== 'stable') confidence += 0.15;

        return Math.min(confidence, 0.95); // Cap at 95%
    }

    /**
     * Get batch price insights for multiple products
     */
    async getBatchPriceInsights(products: Product[]): Promise<PriceInsight[]> {
        const insights: PriceInsight[] = [];

        for (const product of products) {
            const insight = await this.getPriceInsight(product, products);
            insights.push(insight);
        }

        return insights;
    }
}

export default PricingModel;

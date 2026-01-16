import { Product, PerformanceMetric, BenchmarkResults } from '@/types';
import PricingModel from './pricing-model';
import { products } from '@/data/products';

/**
 * Performance Benchmark Utility
 * Measures actual response times for pricing model operations
 */

class PerformanceBenchmark {
    private static instance: PerformanceBenchmark;
    private pricingModel: PricingModel;

    private constructor() {
        this.pricingModel = PricingModel.getInstance();
    }

    static getInstance(): PerformanceBenchmark {
        if (!PerformanceBenchmark.instance) {
            PerformanceBenchmark.instance = new PerformanceBenchmark();
        }
        return PerformanceBenchmark.instance;
    }

    /**
     * Run a single benchmark iteration
     */
    private async runIteration<T>(
        fn: () => Promise<T> | T
    ): Promise<{ result: T; duration: number }> {
        const startTime = performance.now();
        const result = await fn();
        const endTime = performance.now();
        const duration = endTime - startTime;

        return { result, duration };
    }

    /**
     * Run multiple iterations and calculate statistics
     */
    private async runMultipleIterations<T>(
        fn: () => Promise<T> | T,
        iterations: number = 10
    ): Promise<{ min: number; max: number; avg: number; samples: number }> {
        const durations: number[] = [];

        for (let i = 0; i < iterations; i++) {
            const { duration } = await this.runIteration(fn);
            durations.push(duration);

            // Small delay between iterations to avoid caching effects
            await new Promise((resolve) => setTimeout(resolve, 10));
        }

        const min = Math.min(...durations);
        const max = Math.max(...durations);
        const avg = durations.reduce((sum, d) => sum + d, 0) / durations.length;

        return { min, max, avg, samples: iterations };
    }

    /**
     * Benchmark 1: Basic Price Fetch
     * Measures time to retrieve product price and basic calculations
     */
    async benchmarkBasicPriceFetch(): Promise<PerformanceMetric> {
        const testProduct = products[0];

        const stats = await this.runMultipleIterations(() => {
            // Simulate basic price fetch operation
            const price = testProduct.price;
            const discount = testProduct.discountPrice || 0;
            const finalPrice = discount > 0 ? discount : price;
            return finalPrice;
        }, 20);

        return {
            operation: 'Basic Price Fetch',
            averageTime: Math.round(stats.avg * 100) / 100,
            minTime: Math.round(stats.min * 100) / 100,
            maxTime: Math.round(stats.max * 100) / 100,
            samples: stats.samples,
        };
    }

    /**
     * Benchmark 2: Demand-Based Adjustment
     * Measures time to analyze demand and calculate adjustments
     */
    async benchmarkDemandAdjustment(): Promise<PerformanceMetric> {
        const testProduct = products[0];

        const stats = await this.runMultipleIterations(async () => {
            // Use the private analyzeDemand method via getPriceInsight
            // but measure just the demand calculation part
            const insight = await this.pricingModel.getPriceInsight(
                testProduct,
                products.slice(0, 5) // Use smaller subset for faster testing
            );
            return insight.demandForecast;
        }, 15);

        return {
            operation: 'Demand-Based Adjustment',
            averageTime: Math.round(stats.avg * 100) / 100,
            minTime: Math.round(stats.min * 100) / 100,
            maxTime: Math.round(stats.max * 100) / 100,
            samples: stats.samples,
        };
    }

    /**
     * Benchmark 3: Competitor Price Update
     * Measures time to analyze competitor pricing in category
     */
    async benchmarkCompetitorUpdate(): Promise<PerformanceMetric> {
        const testProduct = products[0];

        const stats = await this.runMultipleIterations(async () => {
            // Get competitors in same category
            const competitors = products.filter(
                (p) => p.category === testProduct.category && p.id !== testProduct.id
            );

            // Calculate competitive pricing metrics
            const prices = competitors.map((p) => p.price);
            const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
            const minPrice = Math.min(...prices);
            const maxPrice = Math.max(...prices);

            return { avgPrice, minPrice, maxPrice };
        }, 15);

        return {
            operation: 'Competitor Price Update (API)',
            averageTime: Math.round(stats.avg * 100) / 100,
            minTime: Math.round(stats.min * 100) / 100,
            maxTime: Math.round(stats.max * 100) / 100,
            samples: stats.samples,
        };
    }

    /**
     * Benchmark 4: Full Market Trend Analysis
     * Measures time to run complete price optimization
     */
    async benchmarkFullMarketAnalysis(): Promise<PerformanceMetric> {
        const testProduct = products[0];

        const stats = await this.runMultipleIterations(async () => {
            // Run full pricing insight generation
            const insight = await this.pricingModel.getPriceInsight(
                testProduct,
                products // Use all products for comprehensive analysis
            );
            return insight;
        }, 10);

        return {
            operation: 'Full Market Trend Analysis',
            averageTime: Math.round(stats.avg * 100) / 100,
            minTime: Math.round(stats.min * 100) / 100,
            maxTime: Math.round(stats.max * 100) / 100,
            samples: stats.samples,
        };
    }

    /**
     * Run all benchmarks and return comprehensive results
     */
    async runAllBenchmarks(): Promise<BenchmarkResults> {
        console.log('🚀 Starting Performance Benchmarks...');

        const metrics: PerformanceMetric[] = [];

        // Run each benchmark
        console.log('⏱️  Running Basic Price Fetch...');
        const basicPriceFetch = await this.benchmarkBasicPriceFetch();
        metrics.push(basicPriceFetch);
        console.log(`✅ Basic Price Fetch: ${basicPriceFetch.averageTime.toFixed(2)} ms`);

        console.log('⏱️  Running Demand-Based Adjustment...');
        const demandAdjustment = await this.benchmarkDemandAdjustment();
        metrics.push(demandAdjustment);
        console.log(
            `✅ Demand-Based Adjustment: ${demandAdjustment.averageTime.toFixed(2)} ms`
        );

        console.log('⏱️  Running Competitor Price Update...');
        const competitorUpdate = await this.benchmarkCompetitorUpdate();
        metrics.push(competitorUpdate);
        console.log(
            `✅ Competitor Price Update: ${competitorUpdate.averageTime.toFixed(2)} ms`
        );

        console.log('⏱️  Running Full Market Trend Analysis...');
        const fullAnalysis = await this.benchmarkFullMarketAnalysis();
        metrics.push(fullAnalysis);
        console.log(`✅ Full Market Trend Analysis: ${fullAnalysis.averageTime.toFixed(2)} ms`);

        console.log('✨ All benchmarks completed!');

        return {
            timestamp: new Date(),
            metrics,
        };
    }

    /**
     * Export benchmark results as JSON
     */
    exportResults(results: BenchmarkResults): string {
        return JSON.stringify(results, null, 2);
    }

    /**
     * Download benchmark results as a file
     */
    downloadResults(results: BenchmarkResults): void {
        const dataStr = this.exportResults(results);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

        const exportFileDefaultName = `benchmark-results-${Date.now()}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }
}

export default PerformanceBenchmark;

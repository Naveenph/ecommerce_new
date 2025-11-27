import React, { useState, useEffect } from 'react';
import { Product, PriceInsight } from '@/types';
import { usePriceOptimization } from '@/hooks/usePriceOptimization';
import { TrendingUp, TrendingDown, Minus, Sparkles, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface MLPriceInsightsProps {
    product: Product;
    onApplyPrice?: (newPrice: number) => void;
}

const MLPriceInsights: React.FC<MLPriceInsightsProps> = ({ product, onApplyPrice }) => {
    const { priceInsight, loading, error } = usePriceOptimization(product);
    const [isApplying, setIsApplying] = useState(false);

    if (loading) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-2 text-gray-500">
                    <Loader2 className="animate-spin" size={20} />
                    <span>Analyzing pricing data...</span>
                </div>
            </div>
        );
    }

    if (error || !priceInsight) {
        return null;
    }

    const priceChange = priceInsight.suggestedPrice - priceInsight.currentPrice;
    const priceChangePercent = (priceChange / priceInsight.currentPrice) * 100;
    const isIncrease = priceChange > 0;
    const isSignificantChange = Math.abs(priceChangePercent) > 1;

    const handleApplyPrice = () => {
        if (onApplyPrice) {
            setIsApplying(true);
            setTimeout(() => {
                onApplyPrice(priceInsight.suggestedPrice);
                toast.success('AI-suggested price applied successfully!');
                setIsApplying(false);
            }, 500);
        }
    };

    const getDemandColor = (demand: string) => {
        switch (demand) {
            case 'high':
                return 'text-green-600 bg-green-50';
            case 'medium':
                return 'text-yellow-600 bg-yellow-50';
            case 'low':
                return 'text-red-600 bg-red-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    const getConfidenceColor = (confidence: number) => {
        if (confidence >= 0.7) return 'text-green-600';
        if (confidence >= 0.5) return 'text-yellow-600';
        return 'text-orange-600';
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-lg p-6 border border-blue-200">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-blue-600" size={24} />
                <h3 className="text-xl font-bold text-gray-900">AI Price Optimization</h3>
            </div>

            {/* Price Comparison */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">Current Price</p>
                    <p className="text-2xl font-bold text-gray-900">
                        ₹{priceInsight.currentPrice.toLocaleString()}
                    </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border-2 border-blue-500">
                    <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                        <Sparkles size={14} className="text-blue-600" />
                        AI Suggested Price
                    </p>
                    <p className="text-2xl font-bold text-blue-600">
                        ₹{priceInsight.suggestedPrice.toLocaleString()}
                    </p>
                    {isSignificantChange && (
                        <div className="flex items-center gap-1 mt-2">
                            {isIncrease ? (
                                <TrendingUp size={16} className="text-green-600" />
                            ) : (
                                <TrendingDown size={16} className="text-red-600" />
                            )}
                            <span
                                className={`text-sm font-medium ${isIncrease ? 'text-green-600' : 'text-red-600'
                                    }`}
                            >
                                {isIncrease ? '+' : ''}
                                {priceChangePercent.toFixed(1)}%
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Insights */}
            <div className="space-y-4 mb-6">
                {/* Demand Forecast */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Demand Forecast</span>
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getDemandColor(
                                priceInsight.demandForecast
                            )}`}
                        >
                            {priceInsight.demandForecast}
                        </span>
                    </div>
                </div>

                {/* Confidence Score */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                        <span className={`text-lg font-bold ${getConfidenceColor(priceInsight.confidence)}`}>
                            {(priceInsight.confidence * 100).toFixed(0)}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                            style={{ width: `${priceInsight.confidence * 100}%` }}
                        />
                    </div>
                </div>

                {/* Expected Impact */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="text-sm font-medium text-gray-700 mb-3">Expected Impact</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <p className="text-xs text-gray-600">Sales Change</p>
                            <p
                                className={`text-lg font-bold ${priceInsight.expectedImpact.salesChange >= 0
                                        ? 'text-green-600'
                                        : 'text-red-600'
                                    }`}
                            >
                                {priceInsight.expectedImpact.salesChange >= 0 ? '+' : ''}
                                {priceInsight.expectedImpact.salesChange.toFixed(1)}%
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-600">Revenue Change</p>
                            <p
                                className={`text-lg font-bold ${priceInsight.expectedImpact.revenueChange >= 0
                                        ? 'text-green-600'
                                        : 'text-red-600'
                                    }`}
                            >
                                {priceInsight.expectedImpact.revenueChange >= 0 ? '+' : ''}
                                {priceInsight.expectedImpact.revenueChange.toFixed(1)}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reasoning */}
            <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
                <p className="text-sm font-medium text-gray-700 mb-3">AI Reasoning</p>
                <ul className="space-y-2">
                    {priceInsight.reasoning.map((reason, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>{reason}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Action Button */}
            {isSignificantChange && onApplyPrice && (
                <Button
                    onClick={handleApplyPrice}
                    disabled={isApplying}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3"
                >
                    {isApplying ? (
                        <>
                            <Loader2 className="animate-spin mr-2" size={18} />
                            Applying...
                        </>
                    ) : (
                        <>
                            <Sparkles className="mr-2" size={18} />
                            Apply AI Suggestion
                        </>
                    )}
                </Button>
            )}

            {!isSignificantChange && (
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                    <CheckCircle size={18} />
                    <span className="font-medium">Current price is optimal - no change needed</span>
                </div>
            )}
        </div>
    );
};

export default MLPriceInsights;

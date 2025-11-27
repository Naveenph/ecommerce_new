import React, { useState, useEffect } from 'react';
import { Product } from '@/types';
import CopilotService, { CopilotInsight } from '@/lib/copilot-service';
import { Sparkles, AlertTriangle, TrendingUp, Package, Type, Check, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

import { useProducts } from '@/context/ProductContext';

interface SellerCopilotProps {
    products: Product[];
}

const SellerCopilot = ({ products }: SellerCopilotProps) => {
    const { updateProduct } = useProducts();
    const [insights, setInsights] = useState<CopilotInsight[]>([]);
    const [dismissedIds, setDismissedIds] = useState<string[]>([]);

    useEffect(() => {
        if (products.length > 0) {
            const generated = CopilotService.generateInsights(products);
            setInsights(generated);
        }
    }, [products]);

    const handleAction = (insight: CopilotInsight) => {
        if (insight.type === 'dead_stock') {
            // Flash Sale Logic
            const product = products.find(p => p.id === insight.productId);
            if (product) {
                const discountPrice = Math.round(product.price * 0.8); // 20% off
                const discountEndTime = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

                updateProduct({
                    ...product,
                    discountPrice,
                    discountEndTime
                });

                toast.success(`Flash Sale Activated!`, {
                    description: `${product.name} is now 20% off for 24 hours.`
                });
            }
        } else {
            toast.success(`Action applied: ${insight.actionLabel}`, {
                description: `Optimizing ${insight.title} for better performance.`
            });
        }
        setDismissedIds(prev => [...prev, insight.id]);
    };

    const handleDismiss = (id: string) => {
        setDismissedIds(prev => [...prev, id]);
    };

    const visibleInsights = insights.filter(i => !dismissedIds.includes(i.id));

    if (visibleInsights.length === 0) {
        return (
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100 mb-8 text-center">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                    <Check className="text-green-500" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">All Caught Up!</h3>
                <p className="text-gray-500">Your store is optimized. Great job!</p>
            </div>
        );
    }

    const getIcon = (type: string) => {
        switch (type) {
            case 'restock': return <AlertTriangle className="text-orange-500" size={20} />;
            case 'dead_stock': return <Package className="text-blue-500" size={20} />;
            case 'price_opportunity': return <TrendingUp className="text-green-500" size={20} />;
            case 'content_polish': return <Type className="text-purple-500" size={20} />;
            default: return <Sparkles className="text-indigo-500" size={20} />;
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                    <Sparkles className="fill-current" size={20} />
                    <h2 className="font-bold text-lg">AI Seller Copilot</h2>
                    <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full font-medium">
                        {visibleInsights.length} Insights
                    </span>
                </div>
                <div className="text-indigo-100 text-sm font-medium">
                    Store Health: 85%
                </div>
            </div>

            <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                {visibleInsights.map(insight => (
                    <div key={insight.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 mt-1">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                    {getIcon(insight.type)}
                                </div>
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className="font-bold text-gray-900">{insight.title}</h3>
                                    {insight.priority === 'high' && (
                                        <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase tracking-wide">
                                            High Priority
                                        </span>
                                    )}
                                </div>

                                <p className="text-gray-600 text-sm mb-2">{insight.description}</p>

                                {insight.impact && (
                                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium mb-3">
                                        <TrendingUp size={12} />
                                        Potential Impact: {insight.impact}
                                    </div>
                                )}

                                <div className="flex items-center gap-2">
                                    <Button
                                        size="sm"
                                        onClick={() => handleAction(insight)}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs"
                                    >
                                        {insight.actionLabel}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleDismiss(insight.id)}
                                        className="text-gray-400 hover:text-gray-600 h-8 text-xs"
                                    >
                                        Dismiss
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-gray-50 p-3 text-center border-t border-gray-100">
                <button className="text-indigo-600 text-xs font-bold flex items-center justify-center gap-1 hover:underline">
                    View All Insights <ArrowRight size={12} />
                </button>
            </div>
        </div>
    );
};

export default SellerCopilot;

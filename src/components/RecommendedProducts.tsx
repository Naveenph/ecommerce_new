import React from 'react';
import { useRecommendations } from '@/hooks/useRecommendations';
import { useAuth } from '@/context/AuthContext';
import { useProducts } from '@/context/ProductContext';
import ProductCard from './ProductCard';
import { Sparkles, Loader2 } from 'lucide-react';

interface RecommendedProductsProps {
    limit?: number;
}

const RecommendedProducts: React.FC<RecommendedProductsProps> = ({ limit = 6 }) => {
    const { user } = useAuth();
    const { products } = useProducts();
    const userId = user?.email || 'anonymous';
    const { recommendations, loading, error } = useRecommendations(userId, limit);

    if (loading) {
        return (
            <div className="py-16">
                <div className="flex items-center justify-center gap-2 text-gray-500">
                    <Loader2 className="animate-spin" size={24} />
                    <span>Loading personalized recommendations...</span>
                </div>
            </div>
        );
    }

    if (error || recommendations.length === 0) {
        return null;
    }

    const recommendedProducts = recommendations
        .map((rec) => products.find((p) => p.id === rec.productId))
        .filter((p): p is NonNullable<typeof p> => p !== undefined);

    if (recommendedProducts.length === 0) {
        return null;
    }

    return (
        <div className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                    <Sparkles className="text-blue-600" size={32} />
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">
                            {user ? 'Recommended for You' : 'Popular Products'}
                        </h2>
                        <p className="text-gray-600 mt-1">
                            {user
                                ? 'Personalized picks based on your preferences'
                                : 'Trending products loved by our customers'}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {recommendedProducts.map((product) => (
                        <div key={product.id} className="relative">
                            <ProductCard product={product} />
                            {user && (
                                <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                                    <Sparkles size={12} />
                                    <span>AI Pick</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecommendedProducts;

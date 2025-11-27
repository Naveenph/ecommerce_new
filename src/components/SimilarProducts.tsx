import React from 'react';
import { useSimilarProducts } from '@/hooks/useRecommendations';
import { useProducts } from '@/context/ProductContext';
import ProductCard from './ProductCard';
import { Loader2, Lightbulb } from 'lucide-react';

interface SimilarProductsProps {
    productId: string;
    limit?: number;
}

const SimilarProducts: React.FC<SimilarProductsProps> = ({ productId, limit = 6 }) => {
    const { products } = useProducts();
    const { similarProducts, loading, error } = useSimilarProducts(productId, limit);

    if (loading) {
        return (
            <div className="py-8">
                <div className="flex items-center justify-center gap-2 text-gray-500">
                    <Loader2 className="animate-spin" size={20} />
                    <span>Finding similar products...</span>
                </div>
            </div>
        );
    }

    if (error || similarProducts.length === 0) {
        return null;
    }

    const similarProductsList = similarProducts
        .map((rec) => products.find((p) => p.id === rec.productId))
        .filter((p): p is NonNullable<typeof p> => p !== undefined);

    if (similarProductsList.length === 0) {
        return null;
    }

    return (
        <div className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-6">
                    <Lightbulb className="text-amber-600" size={28} />
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">You Might Also Like</h2>
                        <p className="text-gray-600 text-sm mt-1">
                            Similar products based on this item
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {similarProductsList.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SimilarProducts;

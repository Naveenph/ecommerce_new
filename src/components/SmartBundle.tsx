import React, { useEffect, useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductContext';
import BundleService from '@/lib/bundle-service';
import { Plus, ShoppingBag, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface SmartBundleProps {
    currentProduct: Product;
}

const SmartBundle = ({ currentProduct }: SmartBundleProps) => {
    const { products } = useProducts();
    const { addToCart } = useCart();
    const [bundleItems, setBundleItems] = useState<Product[]>([]);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        if (products.length > 0) {
            const suggestions = BundleService.getBundleSuggestions(currentProduct.id, products);
            setBundleItems(suggestions);
        }
    }, [currentProduct, products]);

    useEffect(() => {
        const total = bundleItems.reduce((sum, item) => sum + item.price, currentProduct.price);
        setTotalPrice(total);
    }, [bundleItems, currentProduct]);

    const handleAddAll = () => {
        addToCart(currentProduct);
        bundleItems.forEach(item => addToCart(item));
        toast.success(`Added bundle of ${bundleItems.length + 1} items to cart!`);
    };

    if (bundleItems.length === 0) return null;

    return (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-100 my-8">
            <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="text-purple-600" size={24} />
                <h3 className="text-xl font-bold text-gray-900">Frequently Bought Together</h3>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
                {/* Main Product */}
                <div className="flex-1 bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3">
                    <img src={currentProduct.image} alt={currentProduct.name} className="w-16 h-16 object-cover rounded-md" />
                    <div>
                        <p className="font-medium text-gray-900 line-clamp-1">{currentProduct.name}</p>
                        <p className="text-purple-600 font-bold">${currentProduct.price.toFixed(2)}</p>
                    </div>
                </div>

                {/* Plus Icon */}
                <div className="flex-shrink-0 bg-white rounded-full p-1 shadow-sm border border-gray-200">
                    <Plus className="text-gray-400" size={20} />
                </div>

                {/* Bundle Items */}
                {bundleItems.map((item, index) => (
                    <React.Fragment key={item.id}>
                        <div className="flex-1 bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3 relative">
                            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full shadow-sm">
                                Best Match
                            </div>
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                            <div>
                                <p className="font-medium text-gray-900 line-clamp-1">{item.name}</p>
                                <p className="text-purple-600 font-bold">${item.price.toFixed(2)}</p>
                            </div>
                        </div>

                        {index < bundleItems.length - 1 && (
                            <div className="flex-shrink-0 bg-white rounded-full p-1 shadow-sm border border-gray-200">
                                <Plus className="text-gray-400" size={20} />
                            </div>
                        )}
                    </React.Fragment>
                ))}

                {/* Total & Action */}
                <div className="flex-shrink-0 flex flex-col items-center md:items-end gap-2 ml-0 md:ml-4 pl-0 md:pl-4 border-l-0 md:border-l border-purple-200">
                    <div className="text-center md:text-right">
                        <p className="text-sm text-gray-500">Total Price:</p>
                        <p className="text-2xl font-bold text-gray-900">${totalPrice.toFixed(2)}</p>
                    </div>
                    <Button
                        onClick={handleAddAll}
                        className="bg-purple-600 hover:bg-purple-700 text-white shadow-md hover:shadow-lg transition-all"
                    >
                        Add All {bundleItems.length + 1} to Cart
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SmartBundle;

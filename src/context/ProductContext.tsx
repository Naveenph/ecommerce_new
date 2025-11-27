import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types';
import { products as initialProducts } from '@/data/products';

interface ProductContextType {
    products: Product[];
    updateProduct: (updatedProduct: Product) => void;
    updateStock: (productId: string, quantity: number) => void;
    getProduct: (productId: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const DATA_VERSION = '2.1'; // Major version bump to force reset

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [products, setProducts] = useState<Product[]>(() => {
        const savedVersion = localStorage.getItem('product_data_version');
        const savedProducts = localStorage.getItem('products_v2'); // New key

        if (savedVersion === DATA_VERSION && savedProducts) {
            return JSON.parse(savedProducts);
        }

        return initialProducts;
    });

    useEffect(() => {
        localStorage.setItem('products_v2', JSON.stringify(products)); // New key
        localStorage.setItem('product_data_version', DATA_VERSION);

        // Cleanup old key
        localStorage.removeItem('products');
    }, [products]);

    const updateProduct = (updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    };

    const updateStock = (productId: string, quantity: number) => {
        setProducts(prev => prev.map(p => {
            if (p.id === productId) {
                return { ...p, stock: Math.max(0, p.stock - quantity) };
            }
            return p;
        }));
    };

    const getProduct = (productId: string) => {
        return products.find(p => p.id === productId);
    };

    return (
        <ProductContext.Provider value={{ products, updateProduct, updateStock, getProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Recommendation, PriceInsight } from '@/types';
import MLService from '@/lib/ml-service';
import { useProducts } from './ProductContext';

interface MLContextType {
    mlService: MLService;
    isInitialized: boolean;
    getRecommendations: (userId: string, limit?: number) => Promise<Recommendation[]>;
    getSimilarProducts: (productId: string, limit?: number) => Promise<Recommendation[]>;
    getPriceInsight: (product: Product) => Promise<PriceInsight>;
    trackView: (userId: string, productId: string) => void;
    trackClick: (userId: string, productId: string) => void;
    trackCartAdd: (userId: string, productId: string) => void;
    trackPurchase: (userId: string, productIds: string[]) => void;
}

const MLContext = createContext<MLContextType | undefined>(undefined);

export const MLProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isInitialized, setIsInitialized] = useState(false);
    const { products } = useProducts();
    const mlService = MLService.getInstance();

    useEffect(() => {
        const initializeML = async () => {
            if (products.length > 0 && !isInitialized) {
                await mlService.initialize(products);
                setIsInitialized(true);
            }
        };

        initializeML();
    }, [products, isInitialized, mlService]);

    const getRecommendations = async (userId: string, limit: number = 6) => {
        return mlService.getRecommendations(userId, products, limit);
    };

    const getSimilarProducts = async (productId: string, limit: number = 6) => {
        return mlService.getSimilarProducts(productId, products, limit);
    };

    const getPriceInsight = async (product: Product) => {
        return mlService.getPriceInsight(product, products);
    };

    const trackView = (userId: string, productId: string) => {
        mlService.trackView(userId, productId);
    };

    const trackClick = (userId: string, productId: string) => {
        mlService.trackClick(userId, productId);
    };

    const trackCartAdd = (userId: string, productId: string) => {
        mlService.trackCartAdd(userId, productId);
    };

    const trackPurchase = (userId: string, productIds: string[]) => {
        mlService.trackPurchase(userId, productIds);
    };

    return (
        <MLContext.Provider
            value={{
                mlService,
                isInitialized,
                getRecommendations,
                getSimilarProducts,
                getPriceInsight,
                trackView,
                trackClick,
                trackCartAdd,
                trackPurchase,
            }}
        >
            {children}
        </MLContext.Provider>
    );
};

export const useML = () => {
    const context = useContext(MLContext);
    if (!context) {
        throw new Error('useML must be used within MLProvider');
    }
    return context;
};

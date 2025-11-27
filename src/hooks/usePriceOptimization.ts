import { useState, useEffect } from 'react';
import { Product, PriceInsight } from '@/types';
import { useML } from '@/context/MLContext';

/**
 * Custom hook for price optimization insights
 */
export const usePriceOptimization = (product: Product | null) => {
    const [priceInsight, setPriceInsight] = useState<PriceInsight | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { getPriceInsight, isInitialized } = useML();

    useEffect(() => {
        const fetchPriceInsight = async () => {
            if (!isInitialized || !product) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const insight = await getPriceInsight(product);
                setPriceInsight(insight);
            } catch (err) {
                console.error('Error fetching price insight:', err);
                setError('Failed to load price insights');
            } finally {
                setLoading(false);
            }
        };

        fetchPriceInsight();
    }, [product?.id, getPriceInsight, isInitialized]);

    const refresh = async () => {
        if (!isInitialized || !product) return;

        try {
            setLoading(true);
            const insight = await getPriceInsight(product);
            setPriceInsight(insight);
        } catch (err) {
            console.error('Error refreshing price insight:', err);
        } finally {
            setLoading(false);
        }
    };

    return { priceInsight, loading, error, refresh };
};

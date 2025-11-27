import { useState, useEffect } from 'react';
import { Recommendation } from '@/types';
import { useML } from '@/context/MLContext';

/**
 * Custom hook for product recommendations
 */
export const useRecommendations = (userId: string, limit: number = 6) => {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { getRecommendations, isInitialized } = useML();

    useEffect(() => {
        const fetchRecommendations = async () => {
            if (!isInitialized || !userId) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const recs = await getRecommendations(userId, limit);
                setRecommendations(recs);
            } catch (err) {
                console.error('Error fetching recommendations:', err);
                setError('Failed to load recommendations');
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendations();
    }, [userId, limit, getRecommendations, isInitialized]);

    const refresh = async () => {
        if (!isInitialized || !userId) return;

        try {
            setLoading(true);
            const recs = await getRecommendations(userId, limit);
            setRecommendations(recs);
        } catch (err) {
            console.error('Error refreshing recommendations:', err);
        } finally {
            setLoading(false);
        }
    };

    return { recommendations, loading, error, refresh };
};

/**
 * Custom hook for similar products
 */
export const useSimilarProducts = (productId: string, limit: number = 6) => {
    const [similarProducts, setSimilarProducts] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { getSimilarProducts, isInitialized } = useML();

    useEffect(() => {
        const fetchSimilarProducts = async () => {
            if (!isInitialized || !productId) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const similar = await getSimilarProducts(productId, limit);
                setSimilarProducts(similar);
            } catch (err) {
                console.error('Error fetching similar products:', err);
                setError('Failed to load similar products');
            } finally {
                setLoading(false);
            }
        };

        fetchSimilarProducts();
    }, [productId, limit, getSimilarProducts, isInitialized]);

    return { similarProducts, loading, error };
};

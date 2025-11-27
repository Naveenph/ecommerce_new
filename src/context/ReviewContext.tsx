import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Review {
    id: string;
    productId: string;
    productName: string;
    productImage: string;
    customerName: string;
    rating: number;
    comment: string;
    date: Date;
}

interface ReviewContextType {
    reviews: Review[];
    addReview: (review: Omit<Review, 'id' | 'date'>) => void;
    getReviewsByProduct: (productId: string) => Review[];
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [reviews, setReviews] = useState<Review[]>([]);

    // Load reviews from localStorage on mount
    useEffect(() => {
        const savedReviews = localStorage.getItem('customer_reviews');
        if (savedReviews) {
            try {
                const parsed = JSON.parse(savedReviews);
                // Convert date strings back to Date objects
                const withDates = parsed.map((r: any) => ({
                    ...r,
                    date: new Date(r.date)
                }));
                setReviews(withDates);
            } catch (e) {
                console.error("Failed to parse reviews", e);
            }
        }
    }, []);

    // Save reviews to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('customer_reviews', JSON.stringify(reviews));
    }, [reviews]);

    const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
        const newReview: Review = {
            ...reviewData,
            id: Date.now().toString(),
            date: new Date()
        };
        setReviews(prev => [newReview, ...prev]);
    };

    const getReviewsByProduct = (productId: string) => {
        return reviews.filter(r => r.productId === productId);
    };

    return (
        <ReviewContext.Provider value={{ reviews, addReview, getReviewsByProduct }}>
            {children}
        </ReviewContext.Provider>
    );
};

export const useReviews = () => {
    const context = useContext(ReviewContext);
    if (context === undefined) {
        throw new Error('useReviews must be used within a ReviewProvider');
    }
    return context;
};

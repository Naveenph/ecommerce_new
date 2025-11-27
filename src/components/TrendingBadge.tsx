import React, { useEffect, useState } from 'react';
import TrendService from '@/lib/trend-service';
import { Flame, TrendingUp } from 'lucide-react';

interface TrendingBadgeProps {
    productId: string;
    compact?: boolean;
}

const TrendingBadge = ({ productId, compact = false }: TrendingBadgeProps) => {
    const [trendScore, setTrendScore] = useState(TrendService.getTrendScore(productId));

    useEffect(() => {
        // Update trend score periodically
        const interval = setInterval(() => {
            setTrendScore(TrendService.getTrendScore(productId));
        }, 5000);

        return () => clearInterval(interval);
    }, [productId]);

    if (!trendScore.isTrending) return null;

    if (compact) {
        return (
            <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm animate-pulse">
                <Flame size={10} fill="currentColor" />
                TRENDING
            </div>
        );
    }

    return (
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm mb-2 animate-pulse">
            <Flame size={14} fill="currentColor" />
            Selling Fast! {Math.floor(trendScore.velocity * 10)} people viewing
        </div>
    );
};

export default TrendingBadge;

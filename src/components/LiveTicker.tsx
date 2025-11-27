import React, { useEffect, useState } from 'react';
import { TrendingUp, ShoppingBag, Zap } from 'lucide-react';

const tickerItems = [
    { icon: <TrendingUp size={16} />, text: "Trending: Wireless Noise-Cancelling Headphones", color: "text-green-600" },
    { icon: <ShoppingBag size={16} />, text: "Just Sold: Premium Leather Backpack", color: "text-blue-600" },
    { icon: <Zap size={16} />, text: "Flash Deal: 50% OFF on Smart Watches ends in 2h", color: "text-yellow-600" },
    { icon: <TrendingUp size={16} />, text: "Hot: 4K Ultra HD Monitors", color: "text-purple-600" },
    { icon: <ShoppingBag size={16} />, text: "Just Sold: Mechanical Keyboard", color: "text-blue-600" },
];

const LiveTicker = () => {
    const [position, setPosition] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPosition((prev) => {
                // Reset when it scrolls far enough
                if (prev <= -100 * tickerItems.length) {
                    return 0;
                }
                return prev - 0.5; // Speed of scroll
            });
        }, 20);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full bg-slate-50 border-b border-slate-200 overflow-hidden py-3">
            <div className="container mx-auto px-4 flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    Live Updates
                </div>

                <div className="flex-1 overflow-hidden relative mask-linear-fade">
                    <div
                        className="flex gap-12 whitespace-nowrap transition-transform will-change-transform"
                        style={{ transform: `translateX(${position}px)` }}
                    >
                        {/* Duplicate items for infinite loop illusion */}
                        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <span className={item.color}>{item.icon}</span>
                                {item.text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveTicker;

import React, { useMemo } from 'react';
import SentimentService from '@/lib/sentiment-service';
import { Smile, Frown, Meh, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react';

interface SentimentBadgeProps {
    reviews: { comment: string }[];
}

const SentimentBadge = ({ reviews }: SentimentBadgeProps) => {
    const analysis = useMemo(() => SentimentService.analyzeReviews(reviews), [reviews]);

    if (reviews.length === 0) return null;

    const getIcon = () => {
        switch (analysis.label) {
            case 'positive': return <Smile className="w-5 h-5 text-green-600" />;
            case 'negative': return <Frown className="w-5 h-5 text-red-600" />;
            default: return <Meh className="w-5 h-5 text-yellow-600" />;
        }
    };

    const getColor = () => {
        switch (analysis.label) {
            case 'positive': return 'bg-green-50 border-green-200 text-green-800';
            case 'negative': return 'bg-red-50 border-red-200 text-red-800';
            default: return 'bg-yellow-50 border-yellow-200 text-yellow-800';
        }
    };

    const getLabel = () => {
        switch (analysis.label) {
            case 'positive': return 'Mostly Positive';
            case 'negative': return 'Mostly Negative';
            default: return 'Mixed Reviews';
        }
    };

    const percentage = Math.round(((analysis.score + 1) / 2) * 100);

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">AI Review Summary</h3>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                {/* Score Badge */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${getColor()}`}>
                    {getIcon()}
                    <span className="font-bold">{percentage}% {getLabel()}</span>
                </div>

                {/* Highlights */}
                <div className="flex-1">
                    {analysis.highlights.positive.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                                <ThumbsUp className="w-3 h-3" /> Pros:
                            </span>
                            {analysis.highlights.positive.map((highlight, i) => (
                                <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-100">
                                    {highlight}
                                </span>
                            ))}
                        </div>
                    )}

                    {analysis.highlights.negative.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                                <ThumbsDown className="w-3 h-3" /> Cons:
                            </span>
                            {analysis.highlights.negative.map((highlight, i) => (
                                <span key={i} className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-100">
                                    {highlight}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SentimentBadge;

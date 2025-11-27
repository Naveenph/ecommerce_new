// Simple sentiment analysis service using a lexicon-based approach
// In a production app, we might use a TFJS model like MobileBERT, but this is faster for client-side

interface SentimentResult {
    score: number; // -1 to 1
    label: 'positive' | 'negative' | 'neutral';
    highlights: {
        positive: string[];
        negative: string[];
    };
}

class SentimentService {
    private positiveWords = new Set([
        'good', 'great', 'excellent', 'amazing', 'awesome', 'fantastic', 'love', 'best', 'perfect',
        'happy', 'satisfied', 'superb', 'wonderful', 'recommend', 'nice', 'fast', 'easy', 'worth',
        'quality', 'beautiful', 'comfortable', 'durable', 'sturdy', 'value', 'cheap', 'affordable'
    ]);

    private negativeWords = new Set([
        'bad', 'terrible', 'awful', 'horrible', 'worst', 'hate', 'disappointed', 'poor', 'slow',
        'hard', 'difficult', 'expensive', 'broken', 'damaged', 'useless', 'waste', 'ugly', 'uncomfortable',
        'cheap', 'flimsy', 'weak', 'rude', 'dirty', 'messy', 'wrong'
    ]);

    private aspects = [
        'battery', 'screen', 'camera', 'performance', 'design', 'price', 'value', 'quality',
        'shipping', 'delivery', 'service', 'support', 'size', 'fit', 'comfort', 'material'
    ];

    public analyze(text: string): SentimentResult {
        const words = text.toLowerCase().match(/\b\w+\b/g) || [];
        let score = 0;
        let wordCount = 0;

        // Simple bag-of-words analysis
        words.forEach((word, index) => {
            if (this.positiveWords.has(word)) {
                // Check for negation (e.g., "not good")
                if (index > 0 && ['not', 'no', 'never', "don't", "didn't"].includes(words[index - 1])) {
                    score -= 1;
                } else {
                    score += 1;
                }
                wordCount++;
            } else if (this.negativeWords.has(word)) {
                if (index > 0 && ['not', 'no', 'never', "don't", "didn't"].includes(words[index - 1])) {
                    score += 1;
                } else {
                    score -= 1;
                }
                wordCount++;
            }
        });

        // Normalize score
        const normalizedScore = wordCount > 0 ? Math.max(-1, Math.min(1, score / Math.sqrt(wordCount))) : 0;

        let label: 'positive' | 'negative' | 'neutral' = 'neutral';
        if (normalizedScore > 0.2) label = 'positive';
        else if (normalizedScore < -0.2) label = 'negative';

        return {
            score: normalizedScore,
            label,
            highlights: this.extractHighlights(text)
        };
    }

    public analyzeReviews(reviews: { comment: string }[]): SentimentResult {
        if (reviews.length === 0) {
            return { score: 0, label: 'neutral', highlights: { positive: [], negative: [] } };
        }

        let totalScore = 0;
        const allHighlights = { positive: [] as string[], negative: [] as string[] };

        reviews.forEach(review => {
            const result = this.analyze(review.comment);
            totalScore += result.score;
            allHighlights.positive.push(...result.highlights.positive);
            allHighlights.negative.push(...result.highlights.negative);
        });

        const avgScore = totalScore / reviews.length;
        let label: 'positive' | 'negative' | 'neutral' = 'neutral';
        if (avgScore > 0.1) label = 'positive';
        else if (avgScore < -0.1) label = 'negative';

        // Deduplicate and limit highlights
        return {
            score: avgScore,
            label,
            highlights: {
                positive: Array.from(new Set(allHighlights.positive)).slice(0, 3),
                negative: Array.from(new Set(allHighlights.negative)).slice(0, 3)
            }
        };
    }

    private extractHighlights(text: string): { positive: string[], negative: string[] } {
        const sentences = text.split(/[.!?]+/);
        const positive: string[] = [];
        const negative: string[] = [];

        sentences.forEach(sentence => {
            const lower = sentence.toLowerCase().trim();
            if (!lower) return;

            // Check if sentence contains an aspect
            const aspect = this.aspects.find(a => lower.includes(a));
            if (aspect) {
                const result = this.analyze(sentence);
                if (result.score > 0.3) {
                    positive.push(this.formatHighlight(sentence, aspect));
                } else if (result.score < -0.3) {
                    negative.push(this.formatHighlight(sentence, aspect));
                }
            }
        });

        return { positive, negative };
    }

    private formatHighlight(sentence: string, aspect: string): string {
        // Simple extraction: return the aspect + adjective if possible, or short phrase
        // For now, just return a cleaned up version of the sentence or a summary
        const words = sentence.trim().split(/\s+/);
        if (words.length < 8) return sentence.trim();
        return `...${aspect}...`; // Fallback for long sentences
    }
}

export default new SentimentService();

import React, { useState } from 'react';
import { Download, Play, TrendingUp } from 'lucide-react';
import { BenchmarkResults, PerformanceMetric } from '@/types';
import PerformanceBenchmark from '@/lib/performance-benchmark';

const PerformanceDashboard: React.FC = () => {
    const [results, setResults] = useState<BenchmarkResults | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    // Baseline values for comparison (expected targets)
    const baselines: Record<string, number> = {
        'Basic Price Fetch': 620,
        'Demand-Based Adjustment': 1280,
        'Competitor Price Update (API)': 1550,
        'Full Market Trend Analysis': 2350,
    };

    const runBenchmarks = async () => {
        setIsRunning(true);
        try {
            const benchmark = PerformanceBenchmark.getInstance();
            const benchmarkResults = await benchmark.runAllBenchmarks();
            setResults(benchmarkResults);
        } catch (error) {
            console.error('Benchmark failed:', error);
        } finally {
            setIsRunning(false);
        }
    };

    const downloadResults = () => {
        if (!results) return;
        const benchmark = PerformanceBenchmark.getInstance();
        benchmark.downloadResults(results);
    };

    const getPerformanceStatus = (
        avgTime: number,
        baseline: number
    ): { label: string; color: string } => {
        const ratio = avgTime / baseline;

        if (ratio <= 0.8) {
            return { label: 'Excellent', color: 'text-green-600 bg-green-50' };
        } else if (ratio <= 1.2) {
            return { label: 'Good', color: 'text-blue-600 bg-blue-50' };
        } else if (ratio <= 1.5) {
            return { label: 'Fair', color: 'text-yellow-600 bg-yellow-50' };
        } else {
            return { label: 'Needs Improvement', color: 'text-red-600 bg-red-50' };
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Performance Dashboard
                            </h1>
                            <p className="text-sm text-gray-500">
                                Real-time pricing model operation benchmarks
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={runBenchmarks}
                            disabled={isRunning}
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Play className="w-4 h-4" />
                            {isRunning ? 'Running...' : 'Run Benchmark'}
                        </button>
                        {results && (
                            <button
                                onClick={downloadResults}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                <Download className="w-4 h-4" />
                                Export
                            </button>
                        )}
                    </div>
                </div>

                {/* Loading State */}
                {isRunning && (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
                        <p className="text-gray-600">Running performance benchmarks...</p>
                        <p className="text-sm text-gray-400 mt-2">
                            This may take a few moments
                        </p>
                    </div>
                )}

                {/* Results Table */}
                {!isRunning && results && (
                    <div className="space-y-6">
                        {/* Timestamp */}
                        <div className="text-sm text-gray-500">
                            Last run: {new Date(results.timestamp).toLocaleString()}
                        </div>

                        {/* Metrics Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b-2 border-gray-200">
                                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                                            Interaction Type
                                        </th>
                                        <th className="text-right py-3 px-4 font-semibold text-gray-700">
                                            Average (ms)
                                        </th>
                                        <th className="text-right py-3 px-4 font-semibold text-gray-700">
                                            Min (ms)
                                        </th>
                                        <th className="text-right py-3 px-4 font-semibold text-gray-700">
                                            Max (ms)
                                        </th>
                                        <th className="text-center py-3 px-4 font-semibold text-gray-700">
                                            Baseline
                                        </th>
                                        <th className="text-center py-3 px-4 font-semibold text-gray-700">
                                            Status
                                        </th>
                                        <th className="text-center py-3 px-4 font-semibold text-gray-700">
                                            Samples
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.metrics.map((metric: PerformanceMetric, index) => {
                                        const baseline = baselines[metric.operation] || 1000;
                                        const status = getPerformanceStatus(
                                            metric.averageTime,
                                            baseline
                                        );
                                        const diff = metric.averageTime - baseline;
                                        const diffPercent = ((diff / baseline) * 100).toFixed(1);

                                        return (
                                            <tr
                                                key={index}
                                                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="py-4 px-4">
                                                    <div className="font-medium text-gray-900">
                                                        {metric.operation}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-right">
                                                    <div className="text-lg font-semibold text-gray-900">
                                                        {metric.averageTime.toFixed(2)}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-right text-gray-600">
                                                    {metric.minTime.toFixed(2)}
                                                </td>
                                                <td className="py-4 px-4 text-right text-gray-600">
                                                    {metric.maxTime.toFixed(2)}
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <div className="text-gray-700">
                                                        {baseline.toFixed(0)}
                                                    </div>
                                                    <div
                                                        className={`text-xs ${diff < 0
                                                                ? 'text-green-600'
                                                                : 'text-red-600'
                                                            }`}
                                                    >
                                                        {diff > 0 ? '+' : ''}
                                                        {diffPercent}%
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <span
                                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${status.color}`}
                                                    >
                                                        {status.label}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-center text-gray-600">
                                                    {metric.samples}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Summary Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                                <div className="text-sm text-purple-600 font-medium mb-1">
                                    Total Operations
                                </div>
                                <div className="text-2xl font-bold text-purple-900">
                                    {results.metrics.length}
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                                <div className="text-sm text-green-600 font-medium mb-1">
                                    Fastest Operation
                                </div>
                                <div className="text-2xl font-bold text-green-900">
                                    {Math.min(
                                        ...results.metrics.map((m) => m.averageTime)
                                    ).toFixed(2)}{' '}
                                    ms
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                                <div className="text-sm text-blue-600 font-medium mb-1">
                                    Total Samples
                                </div>
                                <div className="text-2xl font-bold text-blue-900">
                                    {results.metrics.reduce((sum, m) => sum + m.samples, 0)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Initial State */}
                {!isRunning && !results && (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <TrendingUp className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            No Benchmark Results Yet
                        </h3>
                        <p className="text-gray-500 mb-6">
                            Click "Run Benchmark" to measure your pricing model performance
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PerformanceDashboard;

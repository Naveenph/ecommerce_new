import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useProducts } from '@/context/ProductContext';
import UserTrackingService from '@/lib/user-tracking';
import SyntheticDataGenerator from '@/lib/synthetic-data-generator';
import Header from '@/components/Header';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { Activity, Eye, MousePointer, ShoppingCart, DollarSign, Users, TrendingUp, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MLAnalytics = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { products } = useProducts();
    const [stats, setStats] = useState<any>(null);
    const [allInteractions, setAllInteractions] = useState<any[]>([]);
    const [productStats, setProductStats] = useState<any[]>([]);
    const [syntheticData, setSyntheticData] = useState<any>(null);

    useEffect(() => {
        loadAnalytics();
    }, [user]);

    const loadAnalytics = () => {
        // Get user-specific stats
        const userStats = UserTrackingService.getStats(user?.email);
        setStats(userStats);

        // Get all interactions
        const interactions = UserTrackingService.getInteractions();
        setAllInteractions(interactions);

        // Calculate per-product stats
        const productAnalytics = products.map(product => {
            const productInteractions = UserTrackingService.getProductInteractions(product.id);
            return {
                name: product.name.substring(0, 20) + '...',
                fullName: product.name,
                views: productInteractions.filter(i => i.type === 'view').length,
                clicks: productInteractions.filter(i => i.type === 'click').length,
                cartAdds: productInteractions.filter(i => i.type === 'cart_add').length,
                purchases: productInteractions.filter(i => i.type === 'purchase').length,
                total: productInteractions.length,
            };
        }).sort((a, b) => b.total - a.total).slice(0, 10);
        setProductStats(productAnalytics);

        // Load synthetic data
        const synthetic = SyntheticDataGenerator.loadFromLocalStorage();
        setSyntheticData(synthetic);
    };

    const generateNewData = () => {
        SyntheticDataGenerator.saveToLocalStorage(products);
        loadAnalytics();
    };

    const clearAllData = () => {
        if (confirm('Are you sure you want to clear all ML tracking data? This cannot be undone.')) {
            UserTrackingService.clearAllData();
            localStorage.removeItem('ml_synthetic_data');
            loadAnalytics();
        }
    };

    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

    const interactionTypeData = stats ? [
        { name: 'Views', value: stats.views, color: '#3B82F6' },
        { name: 'Clicks', value: stats.clicks, color: '#10B981' },
        { name: 'Cart Adds', value: stats.cartAdds, color: '#F59E0B' },
        { name: 'Purchases', value: stats.purchases, color: '#EF4444' },
    ] : [];

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                        <Activity className="text-blue-600" size={32} />
                        ML Analytics Dashboard
                    </h1>
                    <p className="text-gray-600">
                        Real-time insights into user behavior and ML model performance
                    </p>
                </div>

                {/* Navigation */}
                <div className="mb-6">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/admin/pricing')}
                        className="pl-0 hover:pl-2 transition-all text-gray-600"
                    >
                        ← Back to Seller Dashboard
                    </Button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mb-8">
                    <Button onClick={loadAnalytics} variant="outline">
                        <TrendingUp className="mr-2" size={18} />
                        Refresh Data
                    </Button>
                    <Button onClick={generateNewData} variant="outline">
                        <Database className="mr-2" size={18} />
                        Regenerate Synthetic Data
                    </Button>
                    <Button onClick={clearAllData} variant="destructive">
                        Clear All Data
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-blue-50 rounded-lg">
                                <Eye className="text-blue-600" size={24} />
                            </div>
                            <span className="text-sm text-gray-500">Total Views</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats?.views || 0}</p>
                        <p className="text-sm text-gray-500 mt-1">Product page views</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-green-50 rounded-lg">
                                <MousePointer className="text-green-600" size={24} />
                            </div>
                            <span className="text-sm text-gray-500">Total Clicks</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats?.clicks || 0}</p>
                        <p className="text-sm text-gray-500 mt-1">Product interactions</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-yellow-50 rounded-lg">
                                <ShoppingCart className="text-yellow-600" size={24} />
                            </div>
                            <span className="text-sm text-gray-500">Cart Additions</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats?.cartAdds || 0}</p>
                        <p className="text-sm text-gray-500 mt-1">Items added to cart</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-red-50 rounded-lg">
                                <DollarSign className="text-red-600" size={24} />
                            </div>
                            <span className="text-sm text-gray-500">Purchases</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats?.purchases || 0}</p>
                        <p className="text-sm text-gray-500 mt-1">Completed orders</p>
                    </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Interaction Types Pie Chart */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Interaction Distribution</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={interactionTypeData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {interactionTypeData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Top Products Bar Chart */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 10 Products by Interactions</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={productStats}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="total" fill="#3B82F6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Detailed Product Stats Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Product Performance Details</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Views</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clicks</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cart Adds</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchases</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conversion</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {productStats.map((product, index) => {
                                    const conversion = product.views > 0
                                        ? ((product.purchases / product.views) * 100).toFixed(1)
                                        : '0.0';
                                    return (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" title={product.fullName}>
                                                {product.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.views}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.clicks}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.cartAdds}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{product.purchases}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{product.total}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${parseFloat(conversion) > 5 ? 'bg-green-100 text-green-800' :
                                                    parseFloat(conversion) > 2 ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                    {conversion}%
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Synthetic Data Info */}
                {syntheticData && (
                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl shadow-sm border border-purple-200 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Users className="text-purple-600" size={24} />
                            <h3 className="text-lg font-semibold text-gray-900">Synthetic Training Data</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-4">
                                <p className="text-sm text-gray-600 mb-1">Synthetic Users</p>
                                <p className="text-2xl font-bold text-purple-600">{syntheticData.users?.length || 0}</p>
                            </div>
                            <div className="bg-white rounded-lg p-4">
                                <p className="text-sm text-gray-600 mb-1">Training Interactions</p>
                                <p className="text-2xl font-bold text-blue-600">{syntheticData.interactions?.length || 0}</p>
                            </div>
                            <div className="bg-white rounded-lg p-4">
                                <p className="text-sm text-gray-600 mb-1">Matrix Size</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {syntheticData.matrix?.length || 0} × {syntheticData.matrix?.[0]?.length || 0}
                                </p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-4">
                            💡 This synthetic data is used to train the collaborative filtering model for product recommendations.
                        </p>
                    </div>
                )}

                {/* Info Box */}
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                        <strong>Note:</strong> All data is stored locally in your browser's localStorage.
                        Real user interactions are tracked automatically as you browse products.
                        The ML models use this data to provide personalized recommendations and pricing insights.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MLAnalytics;

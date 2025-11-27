import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ArrowUp, ArrowDown, Minus, RefreshCw, IndianRupee, TrendingUp, Calculator, Package, Menu, X, MessageSquare, Activity, LineChart as LineChartIcon } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useReviews } from '@/context/ReviewContext';
import { useProducts } from '@/context/ProductContext';
import MLPriceInsights from '@/components/MLPriceInsights';
import SellerCopilot from '@/components/SellerCopilot';
import { useOrders } from '@/context/OrderContext';
import { useNotifications } from '@/context/NotificationContext';
import { toast } from 'sonner';

const AdminPricing = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { products, updateProduct, updateStock } = useProducts();
    const [isScanning, setIsScanning] = useState(false);
    const [lastScanned, setLastScanned] = useState<Date | null>(null);
    const [layout, setLayout] = useState<'list' | 'grid' | 'horizontal'>('list');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const { reviews } = useReviews();
    const { orders, updateOrderStatus } = useOrders();
    const { addNotification } = useNotifications();

    const [view, setView] = useState<'products' | 'pricing' | 'add_product' | 'calculator' | 'reviews' | 'orders'>('products');
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

    // Add Product Form State
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        image: '',
        category: 'Electronics',
        stock: '0',
        description: ''
    });

    // Profit Calculator State
    const [calculator, setCalculator] = useState({
        costPrice: '',
        sellingPrice: '',
        shippingCost: '0',
        marketingCost: '0'
    });

    useEffect(() => {
        if (user?.role !== 'seller') {
            navigate('/');
        }
    }, [user, navigate]);

    if (user?.role !== 'seller') return null;

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Add product functionality would go here (requires updating ProductContext to support adding)');

        setNewProduct({
            name: '',
            price: '',
            image: '',
            category: 'Electronics',
            stock: '0',
            description: ''
        });
        setView('products');
    };

    const simulateMarketScan = () => {
        setIsScanning(true);
        setTimeout(() => {
            products.forEach(product => {
                const variance = (Math.random() * 0.4) - 0.2;
                const competitorPrice = Math.round(product.price * (1 + variance));

                let trend: 'up' | 'down' | 'stable' = 'stable';
                if (competitorPrice > product.price * 1.05) trend = 'up';
                else if (competitorPrice < product.price * 0.95) trend = 'down';

                updateProduct({
                    ...product,
                    competitorPrice,
                    lastChecked: new Date(),
                    marketTrend: trend
                });
            });

            setIsScanning(false);
            setLastScanned(new Date());
        }, 2000);
    };

    const autoAdjustPrices = () => {
        products.forEach(product => {
            if (!product.competitorPrice) return;

            let newPrice = product.price;
            const estimatedCost = product.price * 0.6;
            const targetPrice = Math.round(product.competitorPrice * 0.95);

            if (targetPrice > estimatedCost) {
                newPrice = targetPrice;
            } else {
                newPrice = Math.round(estimatedCost * 1.1);
            }

            updateProduct({
                ...product,
                price: newPrice
            });
        });
        alert("Prices updated based on market analysis!");
    };

    const calculateProfit = () => {
        const cp = Number(calculator.costPrice);
        const sp = Number(calculator.sellingPrice);
        const shipping = Number(calculator.shippingCost);
        const marketing = Number(calculator.marketingCost);

        const totalCost = cp + shipping + marketing;
        const profit = sp - totalCost;
        const margin = (profit / sp) * 100;

        return { profit, margin, totalCost };
    };

    const profitMetrics = calculateProfit();

    return (
        <div className="flex h-[calc(100vh-64px)] bg-gray-50">
            {/* Sidebar */}
            <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    {isSidebarOpen && <h2 className="font-bold text-xl text-gray-800">Seller Hub</h2>}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setView('products')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'products' || view === 'add_product'
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <Package size={20} />
                        {isSidebarOpen && <span>Inventory</span>}
                    </button>

                    <button
                        onClick={() => setView('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'orders'
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <div className="relative">
                            <Package size={20} />
                            {orders.filter(o => o.status === 'pending').length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                                    {orders.filter(o => o.status === 'pending').length}
                                </span>
                            )}
                        </div>
                        {isSidebarOpen && <span>Orders</span>}
                    </button>

                    <button
                        onClick={() => setView('pricing')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'pricing'
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <TrendingUp size={20} />
                        {isSidebarOpen && <span>Dynamic Pricing</span>}
                    </button>

                    <button
                        onClick={() => setView('calculator')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'calculator'
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <Calculator size={20} />
                        {isSidebarOpen && <span>Profit Calculator</span>}
                    </button>

                    <button
                        onClick={() => setView('reviews')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'reviews'
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <MessageSquare size={20} />
                        {isSidebarOpen && <span>Customer Reviews</span>}
                    </button>

                    <button
                        onClick={() => navigate('/ml-analytics')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-gray-600 hover:bg-gray-50"
                    >
                        <Activity size={20} />
                        {isSidebarOpen && <span>ML Analytics</span>}
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8">
                {view === 'add_product' ? (
                    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Add New Product</h2>
                        </div>
                        <form onSubmit={handleAddProduct} className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g. Wireless Headphones"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        value={newProduct.price}
                                        onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        value={newProduct.stock}
                                        onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                <input
                                    type="url"
                                    required
                                    value={newProduct.image}
                                    onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="https://example.com/image.jpg"
                                />
                                <p className="text-xs text-gray-500 mt-1">Enter a valid image URL</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    value={newProduct.category}
                                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="Electronics">Electronics</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Home">Home</option>
                                    <option value="Books">Books</option>
                                    <option value="Sports">Sports</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setView('products')}
                                    className="px-6 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg"
                                >
                                    Add Product
                                </button>
                            </div>
                        </form>
                    </div>
                ) : view === 'products' ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <h2 className="text-xl font-semibold text-gray-800">My Product Inventory</h2>
                                <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
                                    <button
                                        onClick={() => setLayout('list')}
                                        className={`p-2 rounded-md transition-all ${layout === 'list' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                        title="List View"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                                    </button>
                                    <button
                                        onClick={() => setLayout('grid')}
                                        className={`p-2 rounded-md transition-all ${layout === 'grid' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                        title="Grid View"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                                    </button>
                                    <button
                                        onClick={() => setLayout('horizontal')}
                                        className={`p-2 rounded-md transition-all ${layout === 'horizontal' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                        title="Horizontal View"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={() => setView('add_product')}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                            >
                                <span>+</span> Add New Product
                            </button>
                        </div>

                        {layout === 'list' && (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Product</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Category</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Stock</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Price</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {products.map((product) => (
                                            <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="w-10 h-10 rounded-lg object-cover"
                                                        />
                                                        <span className="font-medium text-gray-900">{product.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                        {product.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    {product.stock} units
                                                </td>
                                                <td className="px-6 py-4 font-mono font-medium text-gray-900">
                                                    ₹{product.price.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedProductId(product.id);
                                                            setView('pricing');
                                                        }}
                                                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                                    >
                                                        Optimize Price
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {layout === 'grid' && (
                            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {products.map((product) => (
                                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="h-48 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
                                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                    {product.category}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center mt-4">
                                                <span className="font-mono font-bold text-lg text-gray-900">₹{product.price.toLocaleString()}</span>
                                                <span className="text-sm text-gray-500">{product.stock} in stock</span>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setSelectedProductId(product.id);
                                                    setView('pricing');
                                                }}
                                                className="w-full mt-4 bg-blue-50 text-blue-600 hover:bg-blue-100 py-2 rounded-lg font-medium text-sm transition-colors"
                                            >
                                                Optimize Price
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {layout === 'horizontal' && (
                            <div className="p-6 space-y-4">
                                {products.map((product) => (
                                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow flex">
                                        <div className="w-48 h-32 flex-shrink-0">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
                                                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">{product.description}</p>
                                                </div>
                                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                    {product.category}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center mt-2">
                                                <div className="flex items-center gap-4">
                                                    <span className="font-mono font-bold text-lg text-gray-900">₹{product.price.toLocaleString()}</span>
                                                    <span className="text-sm text-gray-500 border-l border-gray-300 pl-4">{product.stock} units in stock</span>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        setSelectedProductId(product.id);
                                                        setView('pricing');
                                                    }}
                                                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                                                >
                                                    Optimize Price
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : view === 'calculator' ? (
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Profit Calculator</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
                                <h3 className="font-semibold text-gray-700 mb-4">Cost Breakdown</h3>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Cost Price (₹)</label>
                                    <input
                                        type="number"
                                        value={calculator.costPrice}
                                        onChange={e => setCalculator({ ...calculator, costPrice: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Selling Price (₹)</label>
                                    <input
                                        type="number"
                                        value={calculator.sellingPrice}
                                        onChange={e => setCalculator({ ...calculator, sellingPrice: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Shipping Cost (₹)</label>
                                    <input
                                        type="number"
                                        value={calculator.shippingCost}
                                        onChange={e => setCalculator({ ...calculator, shippingCost: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Marketing/Ads (₹)</label>
                                    <input
                                        type="number"
                                        value={calculator.marketingCost}
                                        onChange={e => setCalculator({ ...calculator, marketingCost: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                                <h3 className="font-semibold text-gray-700 mb-6">Profit Analysis</h3>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                        <span className="text-gray-600">Total Cost</span>
                                        <span className="font-mono font-semibold text-gray-900">₹{profitMetrics.totalCost.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                        <span className="text-gray-600">Net Profit</span>
                                        <span className={`font-mono font-bold text-xl ${profitMetrics.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            ₹{profitMetrics.profit.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                        <span className="text-gray-600">Profit Margin</span>
                                        <span className={`font-mono font-bold ${profitMetrics.margin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {isNaN(profitMetrics.margin) ? '0.00' : profitMetrics.margin.toFixed(2)}%
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-8">
                                    <h4 className="text-sm font-medium text-gray-500 mb-2">Break-even Analysis</h4>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div
                                            className={`h-2.5 rounded-full ${profitMetrics.profit >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                                            style={{ width: `${Math.min(Math.max((profitMetrics.profit / (Number(calculator.sellingPrice) || 1)) * 100 + 50, 0), 100)}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2 text-center">Profitability Indicator</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : view === 'reviews' ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Customer Reviews</h2>
                        </div>
                        {reviews.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No reviews yet. Wait for customers to share their feedback!</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Date</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Product</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Customer</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Rating</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Comment</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {reviews.map((review) => (
                                            <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                                    {review.date.toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900">
                                                    <div className="flex items-center gap-3">
                                                        {review.productImage && (
                                                            <img
                                                                src={review.productImage}
                                                                alt={review.productName}
                                                                className="w-10 h-10 rounded-lg object-cover"
                                                            />
                                                        )}
                                                        <span>{review.productName}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    {review.customerName}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex text-yellow-400">
                                                        {[...Array(5)].map((_, i) => (
                                                            <svg
                                                                key={i}
                                                                className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300 fill-current'}`}
                                                                viewBox="0 0 20 20"
                                                            >
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={review.comment}>
                                                    {review.comment}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ) : view === 'orders' ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Order Management</h2>
                        </div>
                        {orders.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No orders yet.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Order ID</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Date</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Customer</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Total</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {orders.map((order) => (
                                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 font-mono text-sm text-gray-600">
                                                    #{order.id}
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    {new Date(order.date).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-gray-900 font-medium">
                                                    {order.customerName || 'Guest'}
                                                </td>
                                                <td className="px-6 py-4 font-mono font-medium text-gray-900">
                                                    ₹{order.total.toLocaleString('en-IN')}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            order.status === 'accepted' || order.status === 'success' ? 'bg-green-100 text-green-800' :
                                                                'bg-red-100 text-red-800'
                                                        }`}>
                                                        {order.status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {order.status === 'pending' && (
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => {
                                                                    updateOrderStatus(order.id, 'accepted');
                                                                    addNotification(
                                                                        `Your order #${order.id} has been accepted!`,
                                                                        'success',
                                                                        'customer',
                                                                        order.id
                                                                    );
                                                                    toast.success(`Order #${order.id} accepted`);
                                                                }}
                                                                className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                                                            >
                                                                Accept
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    updateOrderStatus(order.id, 'rejected');
                                                                    addNotification(
                                                                        `Your order #${order.id} has been rejected.`,
                                                                        'error',
                                                                        'customer',
                                                                        order.id
                                                                    );
                                                                    toast.error(`Order #${order.id} rejected`);
                                                                }}
                                                                className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <SellerCopilot products={products} />

                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold text-gray-800">Market Analysis & Pricing</h2>
                            <div className="flex gap-4">
                                <button
                                    onClick={simulateMarketScan}
                                    disabled={isScanning}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all ${isScanning
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
                                        }`}
                                >
                                    <RefreshCw className={`w-5 h-5 ${isScanning ? 'animate-spin' : ''}`} />
                                    {isScanning ? 'Scanning Market...' : 'Scan Competitors'}
                                </button>
                                <button
                                    onClick={autoAdjustPrices}
                                    disabled={!lastScanned}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all ${!lastScanned
                                        ? 'bg-gray-300 cursor-not-allowed'
                                        : 'bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl'
                                        }`}
                                >
                                    <TrendingUp className="w-5 h-5" />
                                    Auto-Adjust Prices
                                </button>
                            </div>
                        </div>

                        {/* Live Market Ticker */}
                        <div className="bg-gray-900 text-white p-2 rounded-lg mb-6 overflow-hidden flex items-center shadow-md">
                            <div className="bg-red-600 px-3 py-1 rounded text-xs font-bold mr-4 animate-pulse whitespace-nowrap">
                                LIVE MARKET
                            </div>
                            <div className="flex-1 overflow-hidden relative">
                                <div className="animate-marquee whitespace-nowrap flex gap-8 text-sm font-mono">
                                    <span className="flex items-center gap-1 text-green-400">AAPL <ArrowUp size={12} /> +1.2%</span>
                                    <span className="flex items-center gap-1 text-red-400">TSLA <ArrowDown size={12} /> -0.5%</span>
                                    <span className="flex items-center gap-1 text-green-400">AMZN <ArrowUp size={12} /> +0.8%</span>
                                    <span className="flex items-center gap-1 text-blue-400">COMPETITOR_A <Minus size={12} /> 0.0%</span>
                                    <span className="flex items-center gap-1 text-red-400">COMPETITOR_B <ArrowDown size={12} /> -2.1%</span>
                                    <span className="flex items-center gap-1 text-green-400">DEMAND_INDEX <ArrowUp size={12} /> HIGH</span>
                                    <span className="flex items-center gap-1 text-green-400">SECTOR_TECH <ArrowUp size={12} /> +1.5%</span>
                                    <span className="flex items-center gap-1 text-red-400">SECTOR_HOME <ArrowDown size={12} /> -0.3%</span>
                                </div>
                            </div>
                        </div>

                        {/* Product Selector */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 flex items-center gap-4">
                            <span className="font-medium text-gray-700">Select Product to Analyze:</span>
                            <select
                                value={selectedProductId || ''}
                                onChange={(e) => setSelectedProductId(e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="" disabled>-- Select a Product --</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} - ₹{p.price}</option>
                                ))}
                            </select>
                        </div>

                        {/* Price History Graph */}
                        {selectedProductId ? (
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                            <LineChartIcon className="w-5 h-5 text-blue-600" />
                                            Price Trends: {products.find(p => p.id === selectedProductId)?.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">Visualizing competitor price movements vs your price</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex items-center gap-2 text-sm">
                                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                            <span className="text-gray-600">Your Price</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm">
                                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                            <span className="text-gray-600">Competitor Avg</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={(() => {
                                            const product = products.find(p => p.id === selectedProductId);
                                            if (!product) return [];
                                            const basePrice = product.price;
                                            return [
                                                { day: 'Mon', yourPrice: basePrice, competitorPrice: basePrice * 1.05 },
                                                { day: 'Tue', yourPrice: basePrice, competitorPrice: basePrice * 1.02 },
                                                { day: 'Wed', yourPrice: basePrice * 0.98, competitorPrice: basePrice * 1.01 },
                                                { day: 'Thu', yourPrice: basePrice * 0.98, competitorPrice: basePrice * 0.99 },
                                                { day: 'Fri', yourPrice: basePrice * 0.95, competitorPrice: basePrice * 0.97 },
                                                { day: 'Sat', yourPrice: basePrice * 0.95, competitorPrice: basePrice * 0.94 },
                                                { day: 'Sun', yourPrice: basePrice * 0.95, competitorPrice: basePrice * 0.96 },
                                            ];
                                        })()}>
                                            <defs>
                                                <linearGradient id="colorYour" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            />
                                            <Area type="monotone" dataKey="yourPrice" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorYour)" />
                                            <Area type="monotone" dataKey="competitorPrice" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorComp)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 mb-6 text-center">
                                <LineChartIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Product</h3>
                                <p className="text-gray-500">Choose a product from the list above to view its price history and trends.</p>
                            </div>
                        )}

                        {/* ML Price Insights */}
                        {selectedProductId && (
                            <div className="mb-6">
                                <MLPriceInsights
                                    product={products.find(p => p.id === selectedProductId)!}
                                    onApplyPrice={(newPrice) => {
                                        const product = products.find(p => p.id === selectedProductId);
                                        if (product) {
                                            updateProduct({ ...product, price: newPrice });
                                        }
                                    }}
                                />
                            </div>
                        )}

                        {lastScanned && (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center gap-2 text-blue-800">
                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                                Last market scan completed at {lastScanned.toLocaleTimeString()}
                            </div>
                        )}

                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Product</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Category</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Current Price</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Competitor Price</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Market Trend</th>
                                            <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {products.map((product) => (
                                            <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="w-10 h-10 rounded-lg object-cover"
                                                        />
                                                        <span className="font-medium text-gray-900">{product.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                        {product.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-mono font-medium text-gray-900">
                                                    ₹{product.price.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 font-mono text-gray-600">
                                                    {product.competitorPrice ? (
                                                        `₹${product.competitorPrice.toLocaleString()}`
                                                    ) : (
                                                        <span className="text-gray-400 italic">--</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {product.marketTrend === 'up' && (
                                                        <div className="flex items-center gap-1 text-red-500 bg-red-50 px-2 py-1 rounded w-fit">
                                                            <ArrowUp className="w-4 h-4" />
                                                            <span className="text-sm font-medium">High</span>
                                                        </div>
                                                    )}
                                                    {product.marketTrend === 'down' && (
                                                        <div className="flex items-center gap-1 text-green-500 bg-green-50 px-2 py-1 rounded w-fit">
                                                            <ArrowDown className="w-4 h-4" />
                                                            <span className="text-sm font-medium">Low</span>
                                                        </div>
                                                    )}
                                                    {product.marketTrend === 'stable' && (
                                                        <div className="flex items-center gap-1 text-blue-500 bg-blue-50 px-2 py-1 rounded w-fit">
                                                            <Minus className="w-4 h-4" />
                                                            <span className="text-sm font-medium">Stable</span>
                                                        </div>
                                                    )}
                                                    {!product.marketTrend && <span className="text-gray-400">-</span>}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {product.competitorPrice ? (
                                                        product.price < product.competitorPrice ? (
                                                            <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                                                                <IndianRupee className="w-4 h-4" /> Winning
                                                            </span>
                                                        ) : (
                                                            <span className="text-amber-600 text-sm font-medium flex items-center gap-1">
                                                                <RefreshCw className="w-4 h-4" /> Needs Update
                                                            </span>
                                                        )
                                                    ) : (
                                                        <span className="text-gray-400 text-sm">Pending Scan</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div >
    );
};

export default AdminPricing;

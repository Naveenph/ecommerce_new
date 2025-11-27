import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Zap, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useML } from "@/context/MLContext";
import { useProducts } from "@/context/ProductContext";
import { useReviews } from "@/context/ReviewContext";
import Header from "@/components/Header";
import ReviewModal from "@/components/ReviewModal";
import SimilarProducts from "@/components/SimilarProducts";
import SmartBundle from "@/components/SmartBundle";
import TrendingBadge from "@/components/TrendingBadge";
import CountdownTimer from "@/components/CountdownTimer";
import SentimentBadge from "@/components/SentimentBadge";
import BargainingBot from "@/components/BargainingBot";
import { toast } from "sonner";

const ProductDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getProduct } = useProducts();
    const { addToCart } = useCart();
    const { getReviewsByProduct } = useReviews();
    const { trackView, trackCartAdd } = useML();
    const { user } = useAuth();

    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [isBargainingOpen, setIsBargainingOpen] = useState(false);
    const [negotiatedPrice, setNegotiatedPrice] = useState<number | null>(null);

    const product = getProduct(id || "");
    const reviews = getReviewsByProduct(id || "");

    // Track product view
    useEffect(() => {
        if (product && user) {
            trackView(user.email, product.id);
        }
    }, [product, user, trackView]);

    if (!product) {
        return <div>Product not found</div>;
    }

    const originalPrice = product.price;
    const displayPrice = negotiatedPrice || product.discountPrice || product.price;
    const discountPercentage = Math.round(((originalPrice - displayPrice) / originalPrice) * 100);
    const isFlashSaleActive = product.discountEndTime && new Date(product.discountEndTime) > new Date();

    const handleAddToCart = () => {
        if (product && user) {
            trackCartAdd(user.email, product.id);
        }
        addToCart(product, negotiatedPrice || undefined);
        toast.success("Added to cart!");
    };

    const handleNegotiatedPrice = (price: number) => {
        setNegotiatedPrice(price);
        setIsBargainingOpen(false);
        toast.success(`Price negotiated to ₹${price}! Add to cart to claim.`);
    };

    return (
        <div className="bg-background min-h-screen pb-12">
            <Header />
            <div className="container mx-auto px-4 py-4">
                <Button
                    variant="ghost"
                    className="pl-0 hover:pl-2 transition-all text-gray-600 mb-4"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
                </Button>
            </div>

            <div className="container mx-auto px-4">
                <div className="bg-white overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                        {/* Left Column: Image */}
                        <div className="lg:col-span-5 p-4 border-r border-gray-100">
                            <div className="sticky top-24">
                                <div className="aspect-square relative border border-gray-100 rounded-lg overflow-hidden mb-4">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm border border-gray-100 cursor-pointer hover:text-red-500 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <Button
                                        size="lg"
                                        className="flex-1 h-14 text-lg font-bold bg-[#ff9f00] hover:bg-[#f39400] text-white rounded-sm shadow-md"
                                        onClick={handleAddToCart}
                                        disabled={product.stock === 0}
                                    >
                                        <ShoppingCart className="w-5 h-5 mr-2" />
                                        ADD TO CART
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="flex-1 h-14 text-lg font-bold border-2 border-primary text-primary hover:bg-primary/10 rounded-sm shadow-md"
                                        onClick={() => setIsBargainingOpen(true)}
                                        disabled={!!negotiatedPrice}
                                    >
                                        <Bot className="w-5 h-5 mr-2" />
                                        {negotiatedPrice ? "PRICE NEGOTIATED" : "NEGOTIATE PRICE"}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Details */}
                        <div className="lg:col-span-7 p-6">
                            <div className="mb-2 text-gray-500 text-sm">
                                Home {'>'} {product.category} {'>'} {product.name}
                            </div>

                            <TrendingBadge productId={product.id} />

                            <h1 className="text-xl font-medium text-gray-900 mb-2">{product.name}</h1>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded text-sm font-bold">
                                    {product.rating || 4.5} <Star className="w-3 h-3 ml-1 fill-current" />
                                </div>
                                <span className="text-gray-500 font-medium text-sm">
                                    {product.reviewCount?.toLocaleString() || 120} Ratings & {Math.floor((product.reviewCount || 100) / 5)} Reviews
                                </span>
                                <div className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                    <ShieldCheck className="w-4 h-4 text-blue-600 fill-blue-100" />
                                    <span className="text-xs font-bold text-blue-600">ShopHub Assured</span>
                                </div>
                            </div>

                            {isFlashSaleActive ? (
                                <div className="mb-4">
                                    <div className="flex items-center gap-2 text-red-600 font-bold mb-1 animate-pulse">
                                        <Zap size={16} className="fill-current" />
                                        <span>FLASH SALE ENDS IN:</span>
                                        <CountdownTimer targetDate={product.discountEndTime!} size="sm" />
                                    </div>
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-3xl font-medium text-gray-900">₹{displayPrice?.toLocaleString('en-IN')}</span>
                                        <span className="text-gray-500 line-through">₹{originalPrice.toLocaleString('en-IN')}</span>
                                        <span className="text-green-600 font-bold">{discountPercentage}% off</span>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="text-green-600 font-medium text-sm mb-1">Special price</div>
                                    <div className="flex items-baseline gap-3 mb-4">
                                        <span className="text-3xl font-medium text-gray-900">₹{displayPrice.toLocaleString('en-IN')}</span>
                                        <span className="text-gray-500 line-through">₹{originalPrice.toLocaleString('en-IN')}</span>
                                        <span className="text-green-600 font-bold">{discountPercentage}% off</span>
                                    </div>
                                </>
                            )}

                            {/* Available Offers */}
                            <div className="mb-6 border border-blue-500 p-4 rounded bg-white">
                                <h3 className="font-bold text-black text-lg mb-2">Available offers</h3>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-2">
                                        <div className="mt-1 text-green-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>
                                        </div>
                                        <span className="text-black text-base">
                                            <span className="font-bold">Bank Offer</span> 5% Unlimited Cashback on Flipkart Axis Bank Credit Card
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <div className="mt-1 text-green-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>
                                        </div>
                                        <span className="text-black text-base">
                                            <span className="font-bold">Bank Offer</span> 10% off on SBI Credit Card, up to ₹1500
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <div className="mt-1 text-green-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.91 8.84 8.56 2.23a1.93 1.93 0 0 0-1.81 0L3.1 4.13a2.12 2.12 0 0 0-.05 3.69l12.35 6.61a1.93 1.93 0 0 0 1.81 0l3.65-1.9a2.12 2.12 0 0 0 .05-3.69Z" /><path d="M4.45 7.77c-.53.63-1 1.6-1 2.63v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6c0-1-.47-2-1-2.63" /></svg>
                                        </div>
                                        <span className="text-black text-base">
                                            <span className="font-bold">Special Price</span> Get extra {discountPercentage}% off
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Exchange Option (Visual Only) */}
                            <div className="border border-gray-300 rounded-sm mb-8 bg-white">
                                <div className="p-4 border-b border-gray-200 flex items-center gap-3 bg-blue-50">
                                    <input type="radio" name="exchange" id="no-exchange" defaultChecked className="w-4 h-4 text-blue-600" />
                                    <label htmlFor="no-exchange" className="flex-1 font-medium cursor-pointer text-black">
                                        Buy without Exchange
                                        <span className="block text-sm font-normal text-gray-700">Get brand new product</span>
                                    </label>
                                    <span className="font-bold text-black">₹{displayPrice?.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="p-4 flex items-center gap-3">
                                    <input type="radio" name="exchange" id="with-exchange" disabled className="w-4 h-4 text-blue-600" />
                                    <label htmlFor="with-exchange" className="flex-1 font-medium cursor-not-allowed text-gray-500">
                                        Buy with Exchange
                                        <span className="block text-sm font-normal text-gray-400">Save up to ₹2,000</span>
                                    </label>
                                </div>
                            </div>

                            {/* Smart Bundle */}
                            <SmartBundle currentProduct={product} />

                            {/* Specifications */}
                            {product.specifications && (
                                <div className="border border-gray-200 rounded-sm mb-8">
                                    <div className="p-4 border-b border-gray-200">
                                        <h2 className="text-2xl font-medium text-gray-900">Specifications</h2>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-lg font-medium text-gray-900 mb-4">General</h3>
                                        <table className="w-full text-sm">
                                            <tbody>
                                                {Object.entries(product.specifications).map(([key, value]) => (
                                                    <tr key={key} className="border-b border-gray-100 last:border-0">
                                                        <td className="py-3 w-1/3 text-gray-500 align-top">{key}</td>
                                                        <td className="py-3 text-gray-900">{value}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Reviews Section */}
                            <div className="border border-gray-200 rounded-sm">
                                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                                    <h2 className="text-2xl font-medium text-gray-900">Ratings & Reviews</h2>
                                    <Button variant="outline" onClick={() => setIsReviewModalOpen(true)}>Rate Product</Button>
                                </div>
                                <div className="p-4">
                                    <SentimentBadge reviews={reviews} />

                                    {reviews.length === 0 ? (
                                        <div className="text-center py-8 text-gray-500">
                                            No reviews yet. Be the first to rate this product!
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {reviews.map((review) => (
                                                <div key={review.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <div className={`px-2 py-0.5 rounded text-xs font-bold text-white ${review.rating >= 4 ? 'bg-green-600' : review.rating >= 3 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                                                            {review.rating} <Star className="w-2.5 h-2.5 inline fill-current" />
                                                        </div>
                                                        <span className="font-medium text-gray-900">{review.comment.slice(0, 20)}...</span>
                                                    </div>
                                                    <p className="text-gray-600 text-sm mb-3">{review.comment}</p>
                                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                                        <span className="font-medium text-gray-500">{review.customerName}</span>
                                                        <span>•</span>
                                                        <span>{review.date.toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Products */}
                <SimilarProducts productId={product.id} limit={8} />

                <ReviewModal
                    isOpen={isReviewModalOpen}
                    onClose={() => setIsReviewModalOpen(false)}
                    productId={product.id}
                    productName={product.name}
                    productImage={product.image}
                />

                <BargainingBot
                    product={product}
                    isOpen={isBargainingOpen}
                    onClose={() => setIsBargainingOpen(false)}
                    onAcceptOffer={handleNegotiatedPrice}
                />
            </div>
        </div>
    );
};

export default ProductDetails;

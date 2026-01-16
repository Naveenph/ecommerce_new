import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import TrendingBadge from '@/components/TrendingBadge';
import CountdownTimer from "./CountdownTimer";
import { ShoppingCart, MessageSquarePlus, Zap } from "lucide-react";
import { useState } from "react";
import ReviewModal from "./ReviewModal";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const isFlashSaleActive = product.discountPrice && product.discountEndTime && new Date(product.discountEndTime) > new Date();

  return (
    <div className="group relative">
      {/* Main Card with Glassmorphism */}
      <div className="glass-effect-strong rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:scale-[1.02] border-2 border-white/40">
        {/* Image Container with Gradient Overlay */}
        <Link to={`/product/${product.id}`} className="block relative">
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
            <TrendingBadge productId={product.id} compact={true} />
            {isFlashSaleActive && (
              <div className="absolute top-3 right-3 z-20">
                <CountdownTimer targetDate={product.discountEndTime!} size="sm" />
              </div>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Quick View Button on Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="glass-effect-strong px-6 py-3 rounded-full text-white font-bold shadow-premium transform scale-90 group-hover:scale-100 transition-transform">
                Quick View ✨
              </div>
            </div>
          </div>
        </Link>

        {/* Content Section */}
        <div className="p-5">
          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-700 border border-indigo-200">
              {product.category}
            </span>
          </div>

          {/* Product Name */}
          <Link to={`/product/${product.id}`} className="block group/title">
            <h3 className="font-bold text-xl mb-2 line-clamp-2 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent group-hover/title:from-indigo-600 group-hover/title:to-purple-600 transition-all">
              {product.name}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 font-medium">
            {product.description}
          </p>

          {/* Price Section */}
          <div className="flex items-end justify-between mb-4">
            <div className="flex flex-col gap-1">
              {isFlashSaleActive ? (
                <>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                      ₹{product.discountPrice?.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-gray-400 line-through font-semibold">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg text-xs font-extrabold animate-pulse shadow-lg w-fit">
                    <Zap size={14} className="fill-current" /> FLASH SALE
                  </div>
                </>
              ) : (
                <span className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Stock Badge */}
            {product.stock > 0 ? (
              <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-300">
                <span className="text-xs font-bold text-green-700">✓ In Stock</span>
              </div>
            ) : (
              <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-300">
                <span className="text-xs font-bold text-red-700">Out of Stock</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold shadow-premium hover:shadow-premium-lg transform hover:scale-105 transition-all duration-300 h-12"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 border-2 border-indigo-200 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 hover:border-indigo-300 shadow-premium group/review"
              onClick={() => setIsReviewModalOpen(true)}
              title="Write a Review"
            >
              <MessageSquarePlus className="h-5 w-5 text-indigo-600 group-hover/review:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        productId={product.id}
        productName={product.name}
        productImage={product.image}
      />
    </div>
  );
};

export default ProductCard;

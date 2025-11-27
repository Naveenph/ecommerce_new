import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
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
    <Card className="group overflow-hidden transition-all hover:shadow-card-hover">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-100 group-hover:scale-105 transition-transform duration-300">
          <TrendingBadge productId={product.id} compact={true} />
          {isFlashSaleActive && (
            <div className="absolute top-2 right-2 z-10">
              <CountdownTimer targetDate={product.discountEndTime!} size="sm" />
            </div>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground mb-1">
          {product.category}
        </div>
        <Link to={`/product/${product.id}`} className="block hover:text-blue-600 transition-colors">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            {isFlashSaleActive ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-600">
                    ₹{product.discountPrice?.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-red-600 animate-pulse">
                  <Zap size={12} className="fill-current" /> FLASH SALE
                </div>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          {product.stock > 0 ? (
            <span className="text-xs text-success">In Stock</span>
          ) : (
            <span className="text-xs text-destructive">Out of Stock</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-2">
        <Button
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
          className="flex-1"
          size="lg"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-11 w-11"
          onClick={() => setIsReviewModalOpen(true)}
          title="Write a Review"
        >
          <MessageSquarePlus className="h-5 w-5" />
        </Button>
      </CardFooter>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        productId={product.id}
        productName={product.name}
        productImage={product.image}
      />
    </Card>
  );
};

export default ProductCard;

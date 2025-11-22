import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { ArrowRight, Package, ShieldCheck, TruckIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Banner images
const bannerImages = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=400&fit=crop",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&h=400&fit=crop",
  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=400&fit=crop",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=400&fit=crop",
];

const Home = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isAuthenticated } = useAuth();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const featuredProducts = products.slice(0, 4);

  useEffect(() => {
    // Show auth modal only if user is not authenticated
    if (!isAuthenticated) {
      setShowAuthModal(true);
    }
  }, [isAuthenticated]);

  // Auto-slide banner images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % bannerImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentBannerIndex((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  const goToNext = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % bannerImages.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      
      {/* Hero Section with Image Carousel */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="relative h-96 md:h-[500px]">
          {/* Images */}
          {bannerImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentBannerIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={image}
                alt={`Banner ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Shop the Latest Trends
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl">
              Discover amazing products at unbeatable prices. Your one-stop shop for everything you need.
            </p>
            <Link to="/products">
              <Button size="lg" className="text-lg bg-white text-black hover:bg-gray-100">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBannerIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentBannerIndex ? "bg-white w-8" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 border-b">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                <TruckIcon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">On orders over $50</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-muted-foreground">100% secure transactions</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Easy Returns</h3>
              <p className="text-muted-foreground">30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Check out our most popular items
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline" size="lg">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">
              Experience the Future of Online Shopping with ShopHub
            </h2>
            <p className="text-lg text-gray-300">
              Your trusted one-stop destination for everything you need.
            </p>
            <p className="text-gray-300">
              Explore millions of products, enjoy unbeatable prices, and shop during mega events like the ShopHub Super Saver Sale and Festival Fiesta Deals.
            </p>
            <p className="text-gray-300">
              With fast delivery, secure payments, easy returns, and 24/7 support, ShopHub ensures a smooth and joyful shopping experience.
            </p>
            <p className="text-gray-300">
              Earn rewards on every purchase and unlock exclusive member benefits.
            </p>
            <p className="text-gray-300">
              Shop smarter, save bigger, and discover a world of convenience with ShopHub today!
            </p>
            <p className="text-gray-300">
              From electronics and fashion to home essentials and sports gear, we have everything you're looking for under one roof.
            </p>
            <p className="text-gray-300">
              Our carefully curated collection features top brands and quality products at competitive prices that won't break the bank.
            </p>
            <p className="text-gray-300">
              Enjoy hassle-free shopping with our user-friendly interface, multiple payment options, and transparent pricing.
            </p>
            <p className="text-gray-300">
              Join millions of satisfied customers who trust ShopHub for their shopping needs. Your satisfaction is our priority.
            </p>
            <p className="text-gray-300">
              Don't miss out on exclusive deals, seasonal offers, and limited-time promotions available only at ShopHub.
            </p>
            <div className="pt-8">
              <Link to="/products">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                  Start Shopping Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Policy and Regulations Links */}
            <div className="pt-8 border-t border-gray-700 mt-8">
              <p className="text-gray-400 mb-6">Learn more about our policies:</p>
              <div className="flex flex-col md:flex-row gap-4 flex-wrap justify-center md:justify-start">
                <a 
                  href="/policy/privacy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  Privacy Policy
                </a>
                <span className="text-gray-500 hidden md:inline">•</span>
                <a 
                  href="/policy/terms" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  Terms & Conditions
                </a>
                <span className="text-gray-500 hidden md:inline">•</span>
                <a 
                  href="/policy/refund" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  Return & Refund Policy
                </a>
                <span className="text-gray-500 hidden md:inline">•</span>
                <a 
                  href="/policy/shipping" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  Shipping Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import ProductCard from "@/components/ProductCard";
import RecommendedProducts from "@/components/RecommendedProducts";
import { useProducts } from "@/context/ProductContext";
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
  const { products } = useProducts();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const featuredProducts = products.slice(0, 4);

  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 45,
    seconds: 12
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-100 -z-10"></div>

      {/* Animated Gradient Overlay */}
      <div className="fixed inset-0 -z-10 opacity-60">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-200/40 via-purple-200/40 to-pink-200/40 animate-gradient-shift"></div>
      </div>

      {/* Pattern Texture Overlay */}
      <div className="fixed inset-0 -z-10 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      {/* Secondary Animated Blob Effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-300/30 to-transparent rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-indigo-300/30 to-transparent rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-cyan-300/20 to-transparent rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <Header />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {/* Hero Section with Image Carousel */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="relative h-96 md:h-[500px]">
          {/* Images */}
          {bannerImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentBannerIndex ? "opacity-100" : "opacity-0"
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

          {/* Content Overlay with Glassmorphism */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <div className="glass-effect-strong rounded-3xl p-8 md:p-12 max-w-4xl shadow-premium-lg animate-float">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Shop the Latest Trends
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl text-white/90">
                Discover amazing products at unbeatable prices. Your one-stop shop for everything you need.
              </p>
              <Link to="/products">
                <Button size="lg" className="text-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-premium transform hover:scale-105 transition-all duration-300">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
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
                className={`w-2 h-2 rounded-full transition-all ${index === currentBannerIndex ? "bg-white w-8" : "bg-white/50"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 font-semibold mb-4 border border-indigo-200">
              ⭐ Trending Now
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent">
              Featured Products
            </h2>
            <p className="text-muted-foreground text-lg">
              Check out our most popular items
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/products">
              <Button variant="outline" size="lg" className="shadow-premium hover:shadow-premium-lg transition-all duration-300 border-2">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ML-Powered Recommendations */}
      <RecommendedProducts limit={8} />

      {/* Deal of the Day */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block px-6 py-2 rounded-full glass-effect text-sm font-bold mb-6 backdrop-blur-md border-2 border-white/40 shadow-premium animate-pulse">
                🔥 Limited Time Offer
              </span>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-2xl">
                Deal of the Day
              </h2>
              <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-lg font-medium">
                Get <span className="font-extrabold text-yellow-300 text-3xl px-2 py-1 bg-white/20 rounded-lg">50% OFF</span> on our premium noise-cancelling headphones. Don't miss out!
              </p>
              <div className="flex gap-4 justify-center md:justify-start mb-10">
                <div className="glass-effect-strong rounded-2xl p-5 min-w-[90px] border-2 border-white/30 shadow-premium-lg transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wider mt-2 opacity-90 font-semibold">Hours</div>
                </div>
                <div className="glass-effect-strong rounded-2xl p-5 min-w-[90px] border-2 border-white/30 shadow-premium-lg transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wider mt-2 opacity-90 font-semibold">Mins</div>
                </div>
                <div className="glass-effect-strong rounded-2xl p-5 min-w-[90px] border-2 border-white/30 shadow-premium-lg transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wider mt-2 opacity-90 font-semibold">Secs</div>
                </div>
              </div>
              <div className="mt-4">
                <Link to="/products">
                  <Button size="lg" className="bg-white text-indigo-700 hover:bg-yellow-300 hover:text-indigo-900 font-bold text-xl px-10 h-14 shadow-premium-lg transform hover:scale-110 transition-all duration-300">
                    🎁 Grab Deal Now
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex-1 flex justify-center md:justify-end relative">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl transform scale-90"></div>
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop"
                  alt="Deal Product"
                  className="relative z-10 w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -top-4 -right-4 bg-yellow-400 text-black font-bold w-24 h-24 rounded-full flex items-center justify-center transform rotate-12 shadow-lg z-20 border-4 border-white">
                  <div className="text-center leading-tight">
                    <div className="text-sm">SAVE</div>
                    <div className="text-2xl">50%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="glass-effect-strong p-8 rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:scale-105 border-2 border-white/40">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <TruckIcon className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent">Free Shipping</h3>
                <p className="text-gray-700 font-medium">On orders over $50</p>
              </div>
            </div>
            <div className="text-center group">
              <div className="glass-effect-strong p-8 rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:scale-105 border-2 border-white/40">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <ShieldCheck className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 bg-gradient-to-r from-gray-900 to-green-900 bg-clip-text text-transparent">Secure Payment</h3>
                <p className="text-gray-700 font-medium">100% secure transactions</p>
              </div>
            </div>
            <div className="text-center group">
              <div className="glass-effect-strong p-8 rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:scale-105 border-2 border-white/40">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Package className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 bg-gradient-to-r from-gray-900 to-pink-900 bg-clip-text text-transparent">Easy Returns</h3>
                <p className="text-gray-700 font-medium">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/10 to-orange-500/10 text-pink-600 font-semibold mb-4 border border-pink-200">
              💬 Customer Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-pink-900 to-orange-900 bg-clip-text text-transparent">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Read trusted reviews from our happy customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Fashion Enthusiast",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
                text: "I absolutely love the quality of the clothes! The delivery was super fast, and the packaging was eco-friendly. Highly recommended!"
              },
              {
                name: "Michael Chen",
                role: "Tech Geek",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
                text: "The electronics selection is amazing. I bought a pair of headphones and they are perfect. Great prices too!"
              },
              {
                name: "Emily Davis",
                role: "Home Decorator",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
                text: "Found the perfect rug for my living room. The customer support team was very helpful in answering my questions."
              }
            ].map((testimonial, index) => (
              <div key={index} className="glass-effect-strong p-8 rounded-2xl shadow-premium-lg border-2 border-white/40 hover:shadow-premium-lg hover:scale-105 transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-6">
                  <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-white/50 shadow-lg" />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 font-medium">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic font-medium leading-relaxed">"{testimonial.text}"</p>
                <div className="flex gap-1 mt-6 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current drop-shadow" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        </div>
        <div className="container mx-auto relative z-10 text-center max-w-2xl">
          <div className="glass-effect-strong p-10 rounded-3xl shadow-premium-lg animate-float">
            <span className="inline-block px-4 py-2 rounded-full bg-white/30 text-sm font-bold mb-6 border border-white/40">📧 Stay Updated</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">Subscribe to our Newsletter</h2>
            <p className="text-white/95 mb-10 text-lg font-medium">Get the latest updates, exclusive offers, and 10% off your first order!</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-white/50 shadow-premium"
              />
              <Button size="lg" className="bg-gradient-to-r from-yellow-400 to-orange-400 text-indigo-900 hover:from-yellow-300 hover:to-orange-300 font-bold px-10 py-4 h-auto shadow-premium-lg transform hover:scale-105 transition-all duration-300">
                Subscribe Now
              </Button>
            </div>
            <p className="text-xs text-white/80 mt-6 font-medium">
              By subscribing, you agree to our Terms & Conditions and Privacy Policy.
            </p>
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

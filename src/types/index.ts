export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  competitorPrice?: number;
  lastChecked?: Date;
  marketTrend?: 'up' | 'down' | 'stable';
  rating?: number;
  reviewCount?: number;
  specifications?: Record<string, string>;
  discountPrice?: number;
  discountEndTime?: Date;
}

export interface CartItem extends Product {
  quantity: number;
  negotiatedPrice?: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'card' | 'phonepe' | 'gpay' | 'cod';
  date: Date;
  status: 'pending' | 'accepted' | 'rejected';
  customerName: string;
  shippingAddress?: {
    fullName: string;
    addressLine1: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  userId?: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  recipientRole: 'seller' | 'customer';
  timestamp: Date;
  orderId?: string;
}

// ML-related types
export interface UserInteraction {
  userId: string;
  productId: string;
  type: 'view' | 'click' | 'cart_add' | 'purchase';
  timestamp: Date;
  duration?: number; // time spent on product page in seconds
  metadata?: Record<string, any>;
}

export interface Recommendation {
  productId: string;
  score: number; // 0-1 confidence score
  reason: string; // explanation for recommendation
  type: 'collaborative' | 'content-based' | 'hybrid';
}

export interface PriceInsight {
  productId: string;
  currentPrice: number;
  suggestedPrice: number;
  confidence: number; // 0-1
  reasoning: string[];
  demandForecast: 'high' | 'medium' | 'low';
  priceElasticity: number;
  expectedImpact: {
    salesChange: number; // percentage
    revenueChange: number; // percentage
  };
}

export interface UserPreferences {
  userId: string;
  favoriteCategories: string[];
  priceRange: { min: number; max: number };
  viewedProducts: string[];
  purchasedProducts: string[];
  lastUpdated: Date;
}

// Performance Benchmark types
export interface PerformanceMetric {
  operation: string;
  averageTime: number;
  minTime: number;
  maxTime: number;
  samples: number;
}

export interface BenchmarkResults {
  timestamp: Date;
  metrics: PerformanceMetric[];
}

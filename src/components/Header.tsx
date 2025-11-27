import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, User, LogOut, Store, Search, ChevronDown, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LiveTicker from "./LiveTicker";
import PersonalizedGreeting from "./PersonalizedGreeting";

const categories = [
  { name: "Electronics", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Home", icon: "🪑" },
  { name: "Accessories", icon: "👜" },
  { name: "Sports", icon: "⚽" },
];

const Header = () => {
  const { cartCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const { userNotifications, getUnreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="z-50 bg-background/95 backdrop-blur-sm shadow-sm">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          {/* Top Row - Logo, Search, Cart, User */}
          <div className="flex items-center justify-between h-16 gap-4">
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <Store className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">ShopHub</span>
            </Link>

            {/* Search Bar */}
            {/* Search Bar - Hide for sellers */}
            {user?.role !== 'seller' && (
              <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            <nav className="hidden md:flex items-center space-x-8">
              {user?.role === 'seller' ? (
                <>
                  <Link
                    to="/admin/pricing"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/ml-analytics"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    📊 ML Analytics
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    Home
                  </Link>
                  <Link
                    to="/products"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    Products
                  </Link>
                  <Link
                    to="/orders"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    My Orders
                  </Link>
                </>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              {isAuthenticated && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="h-5 w-5" />
                      {getUnreadCount() > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                          {getUnreadCount()}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="flex items-center justify-between px-4 py-2 border-b">
                      <span className="font-semibold">Notifications</span>
                      {getUnreadCount() > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-xs text-blue-600 hover:text-blue-800"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      {userNotifications.length === 0 ? (
                        <div className="p-4 text-center text-muted-foreground text-sm">
                          No notifications
                        </div>
                      ) : (
                        userNotifications.map((notification) => (
                          <DropdownMenuItem
                            key={notification.id}
                            className={`flex flex-col items-start p-3 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
                            onClick={() => {
                              markAsRead(notification.id);
                              if (notification.orderId && user?.role === 'seller') {
                                navigate('/admin/pricing');
                              }
                            }}
                          >
                            <div className="flex justify-between w-full mb-1">
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${notification.type === 'info' ? 'bg-blue-100 text-blue-800' :
                                notification.type === 'success' ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                {notification.type.toUpperCase()}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-sm text-gray-800 line-clamp-2">{notification.message}</p>
                          </DropdownMenuItem>
                        ))
                      )}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {user?.role !== 'seller' && (
                <Link to="/cart">
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Button>
                </Link>
              )}

              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem disabled>
                      <span className="font-medium">{user?.name}</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Categories Row */}
      {/* Categories Row - Hide for sellers */}
      {!location.pathname.includes('/product/') && user?.role !== 'seller' && (
        <>
          <PersonalizedGreeting />
          <LiveTicker />
        </>
      )}
    </header>
  );
};

export default Header;

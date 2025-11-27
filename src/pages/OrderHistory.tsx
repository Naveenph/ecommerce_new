import { useOrders } from "@/context/OrderContext";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const OrderHistory = () => {
    const { orders } = useOrders();
    const { user } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container mx-auto px-4 py-16 text-center">
                    <h2 className="text-2xl font-bold mb-4">Please login to view your orders</h2>
                    <Button onClick={() => navigate("/login")}>Login</Button>
                </div>
            </div>
        );
    }

    // Filter orders for the current user
    // We check for userId match OR customerName match (fallback for older orders or guest checkout)
    const myOrders = orders.filter(
        (order) => order.userId === user.id || order.customerName === user.name
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
                    <ShoppingBag className="h-8 w-8" />
                    My Orders
                </h1>

                {myOrders.length === 0 ? (
                    <div className="text-center py-12 bg-muted/30 rounded-lg">
                        <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                        <h3 className="text-xl font-medium text-muted-foreground">No orders found</h3>
                        <p className="text-sm text-muted-foreground mt-2">Start shopping to see your orders here!</p>
                        <Button className="mt-4" onClick={() => navigate("/products")}>
                            Browse Products
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {myOrders.map((order) => (
                            <Card key={order.id} className="overflow-hidden">
                                <CardHeader className="bg-muted/40 py-4">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm text-muted-foreground">Order Placed</span>
                                            <span className="font-medium">
                                                {new Date(order.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm text-muted-foreground">Total Amount</span>
                                            <span className="font-medium">₹{order.total.toLocaleString("en-IN")}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm text-muted-foreground">Order ID</span>
                                            <span className="font-mono text-sm">#{order.id}</span>
                                        </div>
                                        <div>
                                            <Badge
                                                variant={
                                                    order.status === 'accepted' ? 'default' :
                                                        order.status === 'rejected' ? 'destructive' :
                                                            'secondary'
                                                }
                                                className={order.status === 'accepted' ? 'bg-green-600 hover:bg-green-700' : ''}
                                            >
                                                {order.status.toUpperCase()}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="flex items-start justify-between">
                                                <div className="flex items-center gap-4">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-16 w-16 object-cover rounded-md border"
                                                    />
                                                    <div>
                                                        <h4 className="font-medium">{item.name}</h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            Qty: {item.quantity}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium">
                                                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {order.shippingAddress && (
                                        <div className="mt-6 pt-4 border-t">
                                            <h5 className="text-sm font-semibold mb-2">Shipping To:</h5>
                                            <p className="text-sm text-muted-foreground">
                                                {order.shippingAddress.fullName}<br />
                                                {order.shippingAddress.addressLine1}<br />
                                                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                                                Phone: {order.shippingAddress.phone}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistory;

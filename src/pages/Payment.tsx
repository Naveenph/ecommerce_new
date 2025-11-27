import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/context/ProductContext";
import { toast } from "sonner";
import { CreditCard, Truck } from "lucide-react";

import { useOrders } from "@/context/OrderContext";
import { useNotifications } from "@/context/NotificationContext";
import { useAuth } from "@/context/AuthContext";

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "phonepe" | "gpay" | "cod">("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const { cart, cartTotal, clearCart } = useCart();
  const { updateStock } = useProducts();
  const { createOrder } = useOrders();
  const { addNotification } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    addressLine1: "",
    city: "",
    state: "",
    zipCode: "",
    phone: ""
  });

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // Validate Shipping Address
    if (!shippingAddress.fullName || !shippingAddress.addressLine1 || !shippingAddress.city || !shippingAddress.state || !shippingAddress.zipCode || !shippingAddress.phone) {
      toast.error("Please fill in all shipping address details");
      return;
    }

    if (paymentMethod === 'card') {
      // Basic validation for demo
      const cardNumber = (document.getElementById('cardNumber') as HTMLInputElement)?.value;
      const expiry = (document.getElementById('expiry') as HTMLInputElement)?.value;
      const cvv = (document.getElementById('cvv') as HTMLInputElement)?.value;
      const name = (document.getElementById('name') as HTMLInputElement)?.value;

      if (!cardNumber || !expiry || !cvv || !name) {
        toast.error("Please fill in all card details");
        return;
      }
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create order in context
    const orderId = await createOrder(
      cart,
      cartTotal,
      paymentMethod,
      shippingAddress.fullName,
      shippingAddress,
      user?.id
    );

    // Decrement stock for each item in cart
    cart.forEach(item => {
      updateStock(item.id, item.quantity);
    });

    // Notify Seller
    addNotification(
      `New Order #${orderId} received! Value: ₹${cartTotal.toLocaleString('en-IN')}`,
      'info',
      'seller',
      orderId
    );

    clearCart();
    setIsProcessing(false);

    toast.success("Order placed successfully! Waiting for seller approval.");
    navigate(`/order-success?orderId=${orderId}&total=${cartTotal.toFixed(2)}`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">No items in cart</h2>
          <Button onClick={() => navigate("/products")}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  const isAddressValid = shippingAddress.fullName && shippingAddress.addressLine1 && shippingAddress.city && shippingAddress.state && shippingAddress.zipCode && shippingAddress.phone;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Payment</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address Section */}
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name <span className="text-red-500">*</span></Label>
                    <Input
                      id="fullName"
                      placeholder="John Doe"
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                    <Input
                      id="phone"
                      placeholder="+91 98765 43210"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="addressLine1">Address Line 1 <span className="text-red-500">*</span></Label>
                  <Input
                    id="addressLine1"
                    placeholder="123 Main St, Apt 4B"
                    value={shippingAddress.addressLine1}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine1: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City <span className="text-red-500">*</span></Label>
                    <Input
                      id="city"
                      placeholder="Mumbai"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State <span className="text-red-500">*</span></Label>
                    <Input
                      id="state"
                      placeholder="Maharashtra"
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code <span className="text-red-500">*</span></Label>
                    <Input
                      id="zipCode"
                      placeholder="400001"
                      value={shippingAddress.zipCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Choose Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(value) =>
                    setPaymentMethod(value as "card" | "phonepe" | "gpay" | "cod")
                  }
                  className="space-y-4"
                >
                  {/* Credit/Debit Card */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:border-primary/50'}`}>
                    <div className="flex items-center space-x-2 mb-4">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center cursor-pointer font-medium">
                        <CreditCard className="h-5 w-5 mr-3 text-primary" />
                        Credit / Debit Card
                      </Label>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="pl-9 space-y-4 animate-in slide-in-from-top-2 duration-200">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input id="cardNumber" placeholder="0000 0000 0000 0000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input id="expiry" placeholder="MM/YY" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" placeholder="123" type="password" maxLength={3} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="name">Cardholder Name</Label>
                          <Input id="name" placeholder="John Doe" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* PhonePe */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'phonepe' ? 'border-[#5f259f] bg-[#5f259f]/5 ring-1 ring-[#5f259f]' : 'hover:border-[#5f259f]/50'}`}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="phonepe" id="phonepe" />
                      <Label htmlFor="phonepe" className="flex items-center flex-1 cursor-pointer font-medium">
                        <div className="h-8 w-8 rounded-full bg-[#5f259f] text-white flex items-center justify-center mr-3 font-bold text-xs">Pe</div>
                        PhonePe UPI
                      </Label>
                    </div>
                    {paymentMethod === 'phonepe' && (
                      <div className="pl-9 mt-3 text-sm text-muted-foreground animate-in slide-in-from-top-1">
                        You will be redirected to PhonePe to complete the payment securely.
                      </div>
                    )}
                  </div>

                  {/* Google Pay */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'gpay' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'hover:border-blue-500/50'}`}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="gpay" id="gpay" />
                      <Label htmlFor="gpay" className="flex items-center flex-1 cursor-pointer font-medium">
                        <div className="h-8 w-8 rounded-full bg-white border flex items-center justify-center mr-3">
                          <span className="text-blue-500 font-bold">G</span>
                          <span className="text-green-500 font-bold">P</span>
                          <span className="text-yellow-500 font-bold">a</span>
                          <span className="text-red-500 font-bold">y</span>
                        </div>
                        Google Pay
                      </Label>
                    </div>
                    {paymentMethod === 'gpay' && (
                      <div className="pl-9 mt-3 text-sm text-muted-foreground animate-in slide-in-from-top-1">
                        You will be redirected to Google Pay to complete the payment securely.
                      </div>
                    )}
                  </div>

                  {/* Cash on Delivery */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-green-600 bg-green-50 ring-1 ring-green-600' : 'hover:border-green-600/50'}`}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex items-center flex-1 cursor-pointer font-medium">
                        <Truck className="h-5 w-5 mr-3 text-green-600" />
                        Cash on Delivery
                      </Label>
                    </div>
                    {paymentMethod === 'cod' && (
                      <div className="pl-9 mt-3 text-sm text-muted-foreground animate-in slide-in-from-top-1">
                        Pay with cash when your order is delivered to your doorstep.
                      </div>
                    )}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                <div className="space-y-2 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-3 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing || !isAddressValid}
                >
                  {isProcessing ? "Processing..." : "Place Order"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

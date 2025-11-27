import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get("orderId");
  const total = searchParams.get("total");

  useEffect(() => {
    if (!orderId) {
      navigate("/");
    }
  }, [orderId, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-12 pb-8 text-center">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-success/10 mb-6">
              <CheckCircle className="h-12 w-12 text-success" />
            </div>

            <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>

            <p className="text-muted-foreground mb-8">
              Your order is currently <strong>Pending Approval</strong> by the seller. You will receive a notification once it is accepted.
            </p>

            <div className="bg-muted/50 rounded-lg p-6 mb-8">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono font-bold">{orderId}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Amount:</span>
                  <span className="text-2xl font-bold text-primary">
                    ₹{total}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button size="lg" className="w-full" onClick={() => navigate("/")}>
                Continue Shopping
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={() => navigate("/products")}
              >
                Browse Products
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderSuccess;

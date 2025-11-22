import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Link to="/">
          <Button variant="outline" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="space-y-8">
          <h1 className="text-4xl font-bold mb-6">Shipping Policy</h1>
          
          <div className="space-y-4 text-gray-700">
            <h2 className="text-2xl font-semibold mt-8 mb-3">Shipping Methods</h2>
            <p>
              We offer various shipping options to meet your delivery needs:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li><strong>Standard Delivery:</strong> 3-5 business days</li>
              <li><strong>Express Delivery:</strong> 1-2 business days</li>
              <li><strong>Same-Day Delivery:</strong> Available in select metro areas</li>
              <li><strong>International Shipping:</strong> 7-14 business days (varies by country)</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Shipping Costs</h2>
            <p>
              We calculate shipping costs based on the following:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Orders over ₹4,150: <strong>FREE shipping</strong> (standard delivery)</li>
              <li>Orders below ₹4,150: ₹99 flat shipping fee</li>
              <li>Express delivery: Add ₹199 to your order total</li>
              <li>Same-day delivery: Add ₹299 to your order total</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Delivery Time</h2>
            <p>
              Delivery times are calculated from the order processing date (not from the order placement date). Processing typically takes 24 hours. Delivery times may vary based on your location and current demand.
            </p>
            <p>
              <strong>Note:</strong> Weekends and public holidays are not counted in delivery timeframes.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Track Your Order</h2>
            <p>
              Once your order ships, you'll receive a tracking number via email and SMS. You can use this tracking number to monitor your delivery status in real-time on our website or through the carrier's website.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Delivery Address Requirements</h2>
            <p>
              Please ensure your delivery address is:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Complete and accurate</li>
              <li>In a location we deliver to</li>
              <li>Accessible for delivery personnel</li>
              <li>Updated before order processing (within 30 minutes of order)</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Shipping to Multiple Addresses</h2>
            <p>
              If you want to ship your order to multiple addresses, you will need to place separate orders for each address. This ensures accurate tracking and delivery for each shipment.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Lost or Damaged Shipments</h2>
            <p>
              If your package arrives damaged or does not arrive within the promised delivery window, please contact our support team immediately with:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Your order number</li>
              <li>Tracking number</li>
              <li>Photos of the damaged package (if applicable)</li>
            </ul>
            <p>
              We will investigate and provide a replacement or full refund at no additional cost.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Restricted Shipping Locations</h2>
            <p>
              We currently do not deliver to certain remote or mountainous areas. You can check if your area is serviceable by entering your postal code during checkout.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Contact Us</h2>
            <p>
              For any shipping-related inquiries, please contact us at: <strong>shipping@shophub.com</strong> or call <strong>1-800-SHOPHUB</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;

import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const RefundPolicy = () => {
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
          <h1 className="text-4xl font-bold mb-6">Return & Refund Policy</h1>
          
          <div className="space-y-4 text-gray-700">
            <h2 className="text-2xl font-semibold mt-8 mb-3">30-Day Return Guarantee</h2>
            <p>
              We offer a 30-day return policy on most products. If you're not satisfied with your purchase, you can return it for a full refund or exchange. The 30-day period begins from the date you receive your order.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Return Process</h2>
            <p>
              To initiate a return, please follow these steps:
            </p>
            <ol className="list-decimal list-inside ml-4 space-y-2">
              <li>Log in to your ShopHub account and go to "My Orders"</li>
              <li>Select the order containing the item you wish to return</li>
              <li>Click "Return Item" and select your reason for return</li>
              <li>We will provide you with a prepaid return shipping label</li>
              <li>Package the item securely and attach the shipping label</li>
              <li>Drop off the package at any authorized carrier location</li>
            </ol>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Refund Timeline</h2>
            <p>
              Once we receive and inspect your returned item, we will process your refund within 5-7 business days. The refund will be credited back to your original payment method. Please allow 5-10 additional business days for the amount to appear in your account, depending on your bank.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Return Conditions</h2>
            <p>
              To qualify for a return, items must meet the following conditions:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Items must be in original condition with all packaging and accessories</li>
              <li>Items must not have been used or altered in any way</li>
              <li>Tags must still be attached to clothing items</li>
              <li>Electronics must be in working condition</li>
              <li>Used or damaged items may not qualify for a full refund</li>
              <li>Items damaged due to customer misuse are not eligible for return</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Exceptions to Return Policy</h2>
            <p>
              The following items cannot be returned:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Customized or personalized products</li>
              <li>Perishable items</li>
              <li>Items clearly marked as final sale</li>
              <li>Digital products and downloadable content</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Partial Returns</h2>
            <p>
              If you ordered multiple items and only want to return some of them, you can choose which items to return. The refund will be calculated based on the items returned.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Defective or Damaged Items</h2>
            <p>
              If you receive a defective or damaged item, please contact our customer support team immediately with photos of the damage. We will arrange a replacement or full refund at no extra cost to you.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Contact Us</h2>
            <p>
              For any questions about returns or refunds, please contact us at: <strong>returns@shophub.com</strong> or call our support team at <strong>1-800-SHOPHUB</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;

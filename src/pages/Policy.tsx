import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Policy = () => {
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

        <div className="space-y-12">
          {/* Privacy Policy */}
          <section>
            <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
            <div className="space-y-4 text-gray-700">
              <p>
                At ShopHub, we are committed to protecting your privacy and ensuring you have a positive experience on our platform.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account, make a purchase, or contact our customer support. This includes your name, email address, phone number, shipping address, and payment information.
              </p>
              <p>
                We also automatically collect information about how you interact with our website, including your IP address, browser type, and pages you visit.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">How We Use Your Information</h2>
              <p>
                We use your information to process your orders, provide customer support, improve our services, and send you marketing communications (if you opt-in).
              </p>
              <p>
                Your personal information will never be sold to third parties without your explicit consent.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, and destruction.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Cookies</h2>
              <p>
                ShopHub uses cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.
              </p>
            </div>
          </section>

          {/* Terms and Conditions */}
          <section className="border-t pt-12">
            <h1 className="text-4xl font-bold mb-6">Terms and Conditions</h1>
            <div className="space-y-4 text-gray-700">
              <h2 className="text-2xl font-semibold mt-6 mb-3">Agreement to Terms</h2>
              <p>
                By accessing and using ShopHub, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on ShopHub for personal, non-commercial transitory viewing only.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Disclaimer</h2>
              <p>
                The materials on ShopHub are provided on an 'as is' basis. ShopHub makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Limitations</h2>
              <p>
                In no event shall ShopHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ShopHub.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Accuracy of Materials</h2>
              <p>
                The materials appearing on ShopHub could include technical, typographical, or photographic errors. ShopHub does not warrant that any of the materials on its website are accurate, complete, or current.
              </p>
            </div>
          </section>

          {/* Return and Refund Policy */}
          <section className="border-t pt-12">
            <h1 className="text-4xl font-bold mb-6">Return and Refund Policy</h1>
            <div className="space-y-4 text-gray-700">
              <h2 className="text-2xl font-semibold mt-6 mb-3">30-Day Return Guarantee</h2>
              <p>
                We offer a 30-day return policy on most products. If you're not satisfied with your purchase, you can return it for a full refund or exchange.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Return Process</h2>
              <p>
                To initiate a return, please contact our customer support team with your order number and reason for return. We will provide you with a return shipping label.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Refund Timeline</h2>
              <p>
                Once we receive and inspect your returned item, we will process your refund within 5-7 business days. The refund will be credited back to your original payment method.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Conditions</h2>
              <p>
                Items must be in original condition with all packaging and accessories. Used or damaged items may not qualify for a full refund.
              </p>
            </div>
          </section>

          {/* Shipping Policy */}
          <section className="border-t pt-12">
            <h1 className="text-4xl font-bold mb-6">Shipping Policy</h1>
            <div className="space-y-4 text-gray-700">
              <h2 className="text-2xl font-semibold mt-6 mb-3">Shipping Methods</h2>
              <p>
                We offer various shipping options including standard delivery, express delivery, and same-day delivery in select areas.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Shipping Costs</h2>
              <p>
                Orders over ₹500 qualify for free shipping. For orders below ₹500, a flat shipping fee of ₹99 applies.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Delivery Time</h2>
              <p>
                Standard delivery typically takes 3-5 business days. Express delivery takes 1-2 business days. Delivery times may vary based on your location.
              </p>
              <h2 className="text-2xl font-semibold mt-6 mb-3">Track Your Order</h2>
              <p>
                Once your order ships, you'll receive a tracking number via email. You can use this to monitor your delivery status in real-time.
              </p>
            </div>
          </section>

          {/* Contact Us */}
          <section className="border-t pt-12 pb-12">
            <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
            <div className="space-y-4 text-gray-700">
              <p>
                If you have any questions about our policies or need further assistance, please contact us:
              </p>
              <p>
                <strong>Email:</strong> support@shophub.com
              </p>
              <p>
                <strong>Phone:</strong> 1-800-SHOPHUB (1-800-746-7482)
              </p>
              <p>
                <strong>Address:</strong> ShopHub Headquarters, 123 Shopping Street, Commerce City, SC 12345
              </p>
              <p>
                <strong>Customer Support Hours:</strong> Monday - Sunday, 24/7
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Policy;

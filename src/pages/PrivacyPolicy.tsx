import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => {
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
          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
          
          <div className="space-y-4 text-gray-700">
            <p className="text-lg">
              At ShopHub, we are committed to protecting your privacy and ensuring you have a positive experience on our platform.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, make a purchase, or contact our customer support. This includes your name, email address, phone number, shipping address, and payment information.
            </p>
            <p>
              We also automatically collect information about how you interact with our website, including your IP address, browser type, and pages you visit.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">How We Use Your Information</h2>
            <p>
              We use your information to process your orders, provide customer support, improve our services, and send you marketing communications (if you opt-in).
            </p>
            <p>
              Your personal information will never be sold to third parties without your explicit consent.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, and destruction.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Cookies</h2>
            <p>
              ShopHub uses cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. Please review their privacy policies before sharing your information.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Your Rights</h2>
            <p>
              You have the right to access, modify, or delete your personal information. To exercise these rights, please contact our support team.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Policy Updates</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on our website.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-3">Contact Us</h2>
            <p>
              If you have any questions about our privacy policy, please contact us at: <strong>privacy@shophub.com</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

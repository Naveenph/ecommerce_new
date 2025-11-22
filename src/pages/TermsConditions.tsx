import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const TermsConditions = () => {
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
          <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
          
          <div className="space-y-4 text-gray-700">
            <h2 className="text-2xl font-semibold mt-8 mb-3">Agreement to Terms</h2>
            <p>
              By accessing and using ShopHub, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on ShopHub for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on ShopHub</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Disclaimer</h2>
            <p>
              The materials on ShopHub are provided on an 'as is' basis. ShopHub makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Limitations</h2>
            <p>
              In no event shall ShopHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ShopHub, even if ShopHub or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Accuracy of Materials</h2>
            <p>
              The materials appearing on ShopHub could include technical, typographical, or photographic errors. ShopHub does not warrant that any of the materials on its website are accurate, complete, or current. ShopHub may make changes to the materials contained on its website at any time without notice.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Links</h2>
            <p>
              ShopHub has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by ShopHub of the site. Use of any such linked website is at the user's own risk.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Modifications</h2>
            <p>
              ShopHub may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-3">Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction where ShopHub operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;

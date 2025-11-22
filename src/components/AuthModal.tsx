import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { generateOTP, verifyOTP, checkPhoneExists } from "@/lib/otpService";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const navigate = useNavigate();
  const { isAuthenticated, login, loginWithOTP } = useAuth();
  const [showOTP, setShowOTP] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Don't show modal if user is already authenticated
  if (isAuthenticated) {
    return null;
  }

  const handleSendOTP = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (!phone) {
      toast.error("Please enter your phone number");
      return;
    }

    if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    try {
      // Check if phone exists in database
      const phoneExists = await checkPhoneExists(phone);
      if (!phoneExists) {
        toast.error("Account not registered. Please sign up first.");
        return;
      }

      generateOTP(phone);
      setOtpSent(true);
      toast.success(`OTP sent to ${phone}. Check the console for demo OTP.`);
    } catch (error) {
      toast.error("Failed to send OTP. Please try again.");
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otp) {
      toast.error("Please enter the OTP");
      return;
    }

    setIsLoading(true);
    try {
      if (verifyOTP(phone, otp)) {
        await loginWithOTP(phone);
        toast.success("Login successful with OTP!");
        onClose();
        navigate("/");
      } else {
        toast.error("Invalid or expired OTP");
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    navigate("/login");
    onClose();
  };

  const handleRegister = () => {
    navigate("/register");
    onClose();
  };

  const resetOTP = () => {
    setShowOTP(false);
    setPhone("");
    setOtp("");
    setOtpSent(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">Welcome!</DialogTitle>
              <DialogDescription>
                {showOTP ? "Login with OTP" : "Please login or register to continue shopping"}
              </DialogDescription>
            </div>
            <button
              onClick={() => {
                resetOTP();
                onClose();
              }}
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-4">
          {!showOTP ? (
            <>
              <Button
                onClick={handleLogin}
                size="lg"
                className="w-full bg-gradient-primary hover:bg-gradient-primary/90"
              >
                Sign In
              </Button>
              <Button
                onClick={handleRegister}
                size="lg"
                variant="outline"
                className="w-full"
              >
                Create Account
              </Button>
              <Button
                onClick={() => setShowOTP(true)}
                size="lg"
                variant="secondary"
                className="w-full"
              >
                Login with OTP
              </Button>
            </>
          ) : (
            <>
              <form onSubmit={handleSendOTP} className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="modal-phone">Phone Number</Label>
                  <Input
                    id="modal-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={otpSent}
                  />
                </div>
                {!otpSent && (
                  <Button type="submit" size="lg" className="w-full">
                    Send OTP
                  </Button>
                )}
              </form>

              {otpSent && (
                <form onSubmit={handleVerifyOTP} className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="modal-otp">Enter OTP</Label>
                    <Input
                      id="modal-otp"
                      type="text"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={6}
                    />
                    <p className="text-xs text-muted-foreground">
                      OTP is valid for 5 minutes
                    </p>
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? "Verifying..." : "Verify OTP"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={() => handleSendOTP()}
                  >
                    Resend OTP
                  </Button>
                </form>
              )}

              <Button
                type="button"
                variant="ghost"
                size="lg"
                className="w-full"
                onClick={resetOTP}
              >
                Back
              </Button>
            </>
          )}
        </div>

        {!showOTP && (
          <p className="text-center text-xs text-muted-foreground">
            You can browse products without logging in, but you'll need an account to checkout.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const navigate = useNavigate();
  const { isAuthenticated, loginWithGoogle } = useAuth();

  // Don't show modal if user is already authenticated
  if (isAuthenticated) {
    return null;
  }

  const handleLogin = () => {
    navigate("/login");
    onClose();
  };

  const handleRegister = () => {
    navigate("/register");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">Welcome!</DialogTitle>
              <DialogDescription>
                Please login or register to continue shopping
              </DialogDescription>
            </div>
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-4">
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

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button
            onClick={() => {
              loginWithGoogle('customer');
              onClose();
            }}
            size="lg"
            variant="secondary"
            className="w-full flex items-center gap-2"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
            Sign in with Google
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          You can browse products without logging in, but you'll need an account to checkout.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;

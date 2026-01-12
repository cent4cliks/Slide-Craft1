import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SiGoogle, SiApple, SiFacebook, SiGithub } from "react-icons/si";
import { Mail } from "lucide-react";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "login" | "signup";
}

export function AuthModal({ open, onOpenChange, mode = "signup" }: AuthModalProps) {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl font-bold text-center">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </DialogTitle>
          <p className="text-muted-foreground text-center mt-2">
            {mode === "signup" 
              ? "Get started with 3 free presentations" 
              : "Sign in to continue to DeckDraft"}
          </p>
        </DialogHeader>
        
        <div className="space-y-3 mt-6">
          <Button 
            variant="outline" 
            className="w-full h-12 gap-3 text-base font-medium"
            onClick={handleLogin}
            data-testid="button-continue-google"
          >
            <SiGoogle className="w-5 h-5 text-[#4285F4]" />
            Continue with Google
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 gap-3 text-base font-medium"
            onClick={handleLogin}
            data-testid="button-continue-apple"
          >
            <SiApple className="w-5 h-5" />
            Continue with Apple
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 gap-3 text-base font-medium"
            onClick={handleLogin}
            data-testid="button-continue-facebook"
          >
            <SiFacebook className="w-5 h-5 text-[#1877F2]" />
            Continue with Facebook
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 gap-3 text-base font-medium"
            onClick={handleLogin}
            data-testid="button-continue-github"
          >
            <SiGithub className="w-5 h-5" />
            Connect with GitHub
          </Button>
          
          <div className="relative my-4">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-xs text-muted-foreground">
              or
            </span>
          </div>
          
          <Button 
            variant="secondary" 
            className="w-full h-12 gap-3 text-base font-medium"
            onClick={handleLogin}
            data-testid="button-signup-email"
          >
            <Mail className="w-5 h-5" />
            Sign Up with Email
          </Button>
        </div>
        
        <p className="text-xs text-center text-muted-foreground mt-4">
          By continuing, you agree to our{" "}
          <a href="/terms" className="underline hover:text-foreground">Terms of Service</a>
          {" "}and{" "}
          <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>
        </p>
      </DialogContent>
    </Dialog>
  );
}

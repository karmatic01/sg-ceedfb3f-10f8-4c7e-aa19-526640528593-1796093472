import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Mail } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { authService } from "@/services/authService";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await authService.resetPassword(email);

      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive"
        });
      } else {
        setSubmitted(true);
        toast({
          title: "Check your email",
          description: "We've sent you a password reset link.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Forgot Password - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-md">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
            {!submitted ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to login
                  </Link>
                  <h1 className="font-display font-bold text-3xl">Reset Password</h1>
                  <p className="text-muted-foreground">
                    Enter your email and we'll send you a link to reset your password.
                  </p>
                </div>

                <form onSubmit={handleResetRequest} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full glow-accent" disabled={loading}>
                    {loading ? "Sending..." : "Send Reset Link"}
                  </Button>
                </form>
              </div>
            ) : (
              <div className="space-y-6 text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-accent" />
                </div>
                
                <div className="space-y-2">
                  <h1 className="font-display font-bold text-3xl">Check Your Email</h1>
                  <p className="text-muted-foreground">
                    We've sent a password reset link to <span className="text-foreground font-medium">{email}</span>
                  </p>
                  <p className="text-sm text-muted-foreground pt-4">
                    Didn't receive the email? Check your spam folder or{" "}
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setEmail("");
                      }}
                      className="text-accent hover:underline"
                    >
                      try again
                    </button>
                  </p>
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href="/login">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Link>
                </Button>
              </div>
            )}
          </Card>
        </div>
      </main>
    </>
  );
}
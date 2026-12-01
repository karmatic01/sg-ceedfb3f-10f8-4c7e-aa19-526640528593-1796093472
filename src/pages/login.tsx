import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <>
      <SEO title="Login - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-md">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="space-y-6 text-center">
              <div className="space-y-2">
                <h1 className="font-display font-bold text-3xl">Login Disabled</h1>
                <p className="text-muted-foreground">
                  Authentication is currently disabled for this platform. Submissions are open to everyone without an account.
                </p>
              </div>
              <Button className="w-full glow-accent" asChild>
                <Link href="/browse">Browse Playlists & Submit</Link>
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}
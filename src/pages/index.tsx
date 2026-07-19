import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SEO 
        title="CurateHub - Connect Artists with Playlist Curators"
        description="Submit your music to thousands of playlist curators and podcast hosts. Get featured, gain listeners, and grow your fanbase."
      />
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <Features />
        
        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 gradient-hero opacity-10" />
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8 p-12 rounded-2xl bg-card/50 backdrop-blur-sm border border-primary/20">
              <h2 className="font-display font-bold text-4xl md:text-5xl">
                Ready to Get Your Music Heard?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of artists already growing their fanbase through playlist placements and podcast features.
              </p>
              <Button size="lg" className="glow-accent font-semibold text-base h-12 px-8" asChild>
                <Link href="/signup">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="container">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © 2026 CurateHub. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms
                </Link>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
import { Button } from "@/components/ui/button";
import { ArrowRight, Music2, Radio } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero opacity-20" />
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="container relative z-10 text-center pt-20">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium">
            <Music2 className="w-4 h-4 text-accent" />
            <span>Connect Artists with Curators</span>
          </div>
          
          <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight">
            Get Your Music
            <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Heard by Millions
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Submit your tracks to thousands of playlist curators and podcast hosts. 
            Get featured, gain listeners, and grow your fanbase.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="glow-accent font-semibold text-base h-12 px-8" asChild>
              <Link href="/signup">
                Start Submitting
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="font-semibold text-base h-12 px-8 border-primary/30 hover:border-primary" asChild>
              <Link href="/browse">
                Browse Playlists
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent">2,500+</div>
              <div className="text-sm text-muted-foreground">Active Playlists</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-secondary">15M+</div>
              <div className="text-sm text-muted-foreground">Combined Reach</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
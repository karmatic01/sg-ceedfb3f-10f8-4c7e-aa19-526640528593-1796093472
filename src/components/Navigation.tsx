import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Music, Menu } from "lucide-react";

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <Music className="w-6 h-6 text-accent" />
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            CurateHub
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/browse" className="text-sm font-medium hover:text-accent transition-colors">
            Browse
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-accent transition-colors">
            How It Works
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button size="sm" className="glow-accent" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
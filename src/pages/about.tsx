import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Music, Radio, TrendingUp, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <SEO title="How It Works - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-4xl">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h1 className="font-display font-bold text-4xl md:text-5xl">
                How <span className="text-accent">CurateHub</span> Works
              </h1>
              <p className="text-muted-foreground text-lg">
                A simple, direct connection between artists and curators
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Music className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">For Artists</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Create a free account</li>
                    <li>• Browse thousands of playlists and podcasts</li>
                    <li>• Submit your music with a personalized message</li>
                    <li>• Track submission status in your dashboard</li>
                    <li>• Get featured and grow your audience</li>
                  </ul>
                </div>
              </Card>

              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Radio className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">For Curators</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Create curator account</li>
                    <li>• List your playlists and podcasts</li>
                    <li>• Receive quality submissions from artists</li>
                    <li>• Review and approve tracks easily</li>
                    <li>• Discover fresh talent daily</li>
                  </ul>
                </div>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-accent/20">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">Quality Over Quantity</h3>
                  <p className="text-muted-foreground">
                    We focus on meaningful connections. Every submission is reviewed by real curators who care about their playlists.
                  </p>
                </div>
              </Card>

              <Card className="p-8 bg-card/50 backdrop-blur-sm border-accent/20">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">Transparent Process</h3>
                  <p className="text-muted-foreground">
                    Track every submission. Know exactly when curators review your music and get instant feedback on decisions.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
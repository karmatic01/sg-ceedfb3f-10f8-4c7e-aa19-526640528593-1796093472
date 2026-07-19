import { Music, Headphones, TrendingUp, Shield, Zap, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Music,
    title: "Submit to Playlists",
    description: "Browse thousands of playlists across all genres and submit your tracks directly to curators.",
  },
  {
    icon: Headphones,
    title: "Podcast Features",
    description: "Get your music featured on popular music podcasts and reach engaged listeners.",
  },
  {
    icon: TrendingUp,
    title: "Track Performance",
    description: "Monitor your submission status and see which curators are interested in your music.",
  },
  {
    icon: Shield,
    title: "Verified Curators",
    description: "All curators are verified with real playlists and active follower bases.",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Get quick responses from curators and know exactly where your submissions stand.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Join a thriving community of artists and curators supporting independent music.",
  },
];

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Grow Your Audience
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Simple, powerful tools designed for independent artists who want to be heard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
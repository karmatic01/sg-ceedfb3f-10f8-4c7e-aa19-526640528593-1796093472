import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Music, Radio, Search, Users, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Link from "next/link";

type PlaylistOrPodcast = {
  id: string;
  title: string;
  description: string;
  genre: string;
  followers: number;
  type: "playlist" | "podcast";
  curator_name: string;
};

export default function BrowsePage() {
  const [items, setItems] = useState<PlaylistOrPodcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "playlist" | "podcast">("all");

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      // Load playlists
      const { data: playlists } = await supabase
        .from("playlists")
        .select(`
          id,
          title,
          description,
          genre,
          followers,
          profiles!playlists_curator_id_fkey(full_name)
        `)
        .eq("is_active", true);

      // Load podcasts
      const { data: podcasts } = await supabase
        .from("podcasts")
        .select(`
          id,
          title,
          description,
          genre,
          followers,
          profiles!podcasts_curator_id_fkey(full_name)
        `)
        .eq("is_active", true);

      const allItems: PlaylistOrPodcast[] = [
        ...(playlists || []).map(p => ({
          id: p.id,
          title: p.title,
          description: p.description || "",
          genre: p.genre || "Various",
          followers: p.followers || 0,
          type: "playlist" as const,
          curator_name: (p.profiles as any)?.full_name || "Unknown"
        })),
        ...(podcasts || []).map(p => ({
          id: p.id,
          title: p.title,
          description: p.description || "",
          genre: p.genre || "Various",
          followers: p.followers || 0,
          type: "podcast" as const,
          curator_name: (p.profiles as any)?.full_name || "Unknown"
        }))
      ];

      setItems(allItems);
    } catch (error) {
      console.error("Error loading items:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.genre.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <SEO title="Browse Playlists & Podcasts - CurateHub" />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="font-display font-bold text-4xl md:text-5xl">
                Browse <span className="text-accent">Playlists & Podcasts</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover curated playlists and podcasts to submit your music to
              </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by title or genre..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filter === "all" ? "default" : "outline"}
                  onClick={() => setFilter("all")}
                >
                  All
                </Button>
                <Button
                  variant={filter === "playlist" ? "default" : "outline"}
                  onClick={() => setFilter("playlist")}
                >
                  <Music className="w-4 h-4 mr-2" />
                  Playlists
                </Button>
                <Button
                  variant={filter === "podcast" ? "default" : "outline"}
                  onClick={() => setFilter("podcast")}
                >
                  <Radio className="w-4 h-4 mr-2" />
                  Podcasts
                </Button>
              </div>
            </div>

            {/* Results */}
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">Loading...</div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No items found. Try adjusting your search.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-accent/50 transition-all group">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          {item.type === "playlist" ? <Music className="w-6 h-6" /> : <Radio className="w-6 h-6" />}
                        </div>
                        <Badge variant={item.type === "playlist" ? "default" : "secondary"}>
                          {item.type}
                        </Badge>
                      </div>

                      <div>
                        <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{item.followers.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{item.genre}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-border">
                        <p className="text-xs text-muted-foreground mb-3">
                          Curated by <span className="text-foreground font-medium">{item.curator_name}</span>
                        </p>
                        <Button className="w-full glow-accent" asChild>
                          <Link href={`/submit?${item.type}=${item.id}`}>
                            Submit Your Music
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
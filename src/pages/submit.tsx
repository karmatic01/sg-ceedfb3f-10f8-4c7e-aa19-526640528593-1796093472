import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Radio, CheckCircle, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

type TargetItem = {
  id: string;
  name: string;
  description: string;
  type: "playlist" | "podcast";
  genre: string;
  curator_name: string;
  submission_guidelines: string | null;
};

export default function SubmitPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [loadingTarget, setLoadingTarget] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [target, setTarget] = useState<TargetItem | null>(null);
  const [formData, setFormData] = useState({
    artistName: "",
    artistEmail: "",
    songTitle: "",
    songUrl: "",
    spotifyUrl: "",
    message: ""
  });

  useEffect(() => {
    loadTarget();
  }, [router.query]);

  const loadTarget = async () => {
    const playlistId = router.query.playlist as string;
    const podcastId = router.query.podcast as string;

    if (!playlistId && !podcastId) {
      setLoadingTarget(false);
      return;
    }

    try {
      if (playlistId) {
        const { data, error } = await supabase
          .from("playlists")
          .select(`
            id,
            name,
            description,
            genre,
            submission_guidelines,
            profiles!playlists_curator_id_fkey(full_name)
          `)
          .eq("id", playlistId)
          .single();

        if (error) throw error;

        setTarget({
          id: data.id,
          name: data.name,
          description: data.description || "",
          type: "playlist",
          genre: data.genre || "Various",
          curator_name: (data.profiles as any)?.full_name || "Unknown",
          submission_guidelines: data.submission_guidelines
        });
      } else if (podcastId) {
        const { data, error } = await supabase
          .from("podcasts")
          .select(`
            id,
            name,
            description,
            category,
            submission_guidelines,
            profiles!podcasts_curator_id_fkey(full_name)
          `)
          .eq("id", podcastId)
          .single();

        if (error) throw error;

        setTarget({
          id: data.id,
          name: data.name,
          description: data.description || "",
          type: "podcast",
          genre: data.category || "Various",
          curator_name: (data.profiles as any)?.full_name || "Unknown",
          submission_guidelines: data.submission_guidelines
        });
      }
    } catch (error) {
      console.error("Error loading target:", error);
      toast({
        title: "Error",
        description: "Could not load submission target.",
        variant: "destructive"
      });
    } finally {
      setLoadingTarget(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submissionData = {
        artist_id: null, // Anonymous submission
        artist_name: formData.artistName,
        artist_email: formData.artistEmail,
        song_title: formData.songTitle,
        song_url: formData.songUrl,
        spotify_url: formData.spotifyUrl || null,
        message: formData.message || null,
        playlist_id: target?.type === "playlist" ? target.id : null,
        podcast_id: target?.type === "podcast" ? target.id : null,
        status: "pending"
      };

      const { error } = await supabase
        .from("submissions")
        .insert([submissionData]);

      if (error) throw error;

      setSubmitted(true);
      toast({
        title: "Submission sent!",
        description: "The curator will review your submission soon.",
      });
    } catch (error: any) {
      console.error("Submission error:", error);
      toast({
        title: "Submission failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (loadingTarget) {
    return (
      <>
        <SEO title="Submit Your Music - CurateHub" />
        <Navigation />
        <main className="min-h-screen pt-24 pb-12">
          <div className="container max-w-2xl">
            <div className="text-center py-12 text-muted-foreground">Loading...</div>
          </div>
        </main>
      </>
    );
  }

  if (!target) {
    return (
      <>
        <SEO title="Submit Your Music - CurateHub" />
        <Navigation />
        <main className="min-h-screen pt-24 pb-12">
          <div className="container max-w-2xl">
            <Card className="p-8 text-center space-y-4">
              <h1 className="font-display font-bold text-2xl">No Target Selected</h1>
              <p className="text-muted-foreground">Please select a playlist or podcast from the browse page.</p>
              <Button asChild>
                <Link href="/browse">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Browse Playlists & Podcasts
                </Link>
              </Button>
            </Card>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO title={`Submit to ${target.name} - CurateHub`} />
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        <div className="container max-w-2xl">
          {!submitted ? (
            <div className="space-y-6">
              <Link href="/browse" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to browse
              </Link>

              {/* Target Info */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {target.type === "playlist" ? <Music className="w-6 h-6" /> : <Radio className="w-6 h-6" />}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h1 className="font-display font-bold text-2xl">{target.name}</h1>
                      <Badge variant={target.type === "playlist" ? "default" : "secondary"}>
                        {target.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{target.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                      <span>Genre: {target.genre}</span>
                      <span>•</span>
                      <span>Curated by {target.curator_name}</span>
                    </div>
                    {target.submission_guidelines && (
                      <div className="mt-4 p-4 rounded-lg bg-muted/50 border border-border">
                        <p className="text-sm font-medium mb-2">Submission Guidelines:</p>
                        <p className="text-sm text-muted-foreground">{target.submission_guidelines}</p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>

              {/* Submission Form */}
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
                <h2 className="font-display font-bold text-xl mb-6">Submit Your Music</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="artistName">Artist Name *</Label>
                      <Input
                        id="artistName"
                        value={formData.artistName}
                        onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                        required
                        placeholder="Your name or band name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="artistEmail">Email *</Label>
                      <Input
                        id="artistEmail"
                        type="email"
                        value={formData.artistEmail}
                        onChange={(e) => setFormData({ ...formData, artistEmail: e.target.value })}
                        required
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="songTitle">Song Title *</Label>
                    <Input
                      id="songTitle"
                      value={formData.songTitle}
                      onChange={(e) => setFormData({ ...formData, songTitle: e.target.value })}
                      required
                      placeholder="Name of your track"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="songUrl">Song URL * (SoundCloud, YouTube, etc.)</Label>
                    <Input
                      id="songUrl"
                      type="url"
                      value={formData.songUrl}
                      onChange={(e) => setFormData({ ...formData, songUrl: e.target.value })}
                      required
                      placeholder="https://soundcloud.com/..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="spotifyUrl">Spotify URL (optional)</Label>
                    <Input
                      id="spotifyUrl"
                      type="url"
                      value={formData.spotifyUrl}
                      onChange={(e) => setFormData({ ...formData, spotifyUrl: e.target.value })}
                      placeholder="https://open.spotify.com/track/..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message to Curator (optional)</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell the curator about your track..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full glow-accent" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Your Music"}
                  </Button>
                </form>
              </Card>
            </div>
          ) : (
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="space-y-6 text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                
                <div className="space-y-2">
                  <h1 className="font-display font-bold text-3xl">Submission Sent!</h1>
                  <p className="text-muted-foreground">
                    Your music has been submitted to <span className="text-foreground font-medium">{target.name}</span>
                  </p>
                  <p className="text-sm text-muted-foreground pt-4">
                    We'll send updates to <span className="text-foreground font-medium">{formData.artistEmail}</span> as the curator reviews your submission.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <Button asChild>
                    <Link href="/browse">
                      Browse More Playlists
                    </Link>
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      artistName: formData.artistName,
                      artistEmail: formData.artistEmail,
                      songTitle: "",
                      songUrl: "",
                      spotifyUrl: "",
                      message: ""
                    });
                  }}>
                    Submit Another Song
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </main>
    </>
  );
}
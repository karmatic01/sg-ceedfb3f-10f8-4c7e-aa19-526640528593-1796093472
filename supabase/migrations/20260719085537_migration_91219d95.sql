-- Extend profiles table with role
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role text DEFAULT 'artist' CHECK (role IN ('artist', 'curator', 'admin'));

-- Playlists table
CREATE TABLE IF NOT EXISTS playlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  curator_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  genre text,
  cover_image_url text,
  submission_guidelines text,
  accepting_submissions boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Podcasts table
CREATE TABLE IF NOT EXISTS podcasts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  curator_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  category text,
  cover_image_url text,
  submission_guidelines text,
  accepting_submissions boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Submissions table
CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  playlist_id uuid REFERENCES playlists(id) ON DELETE CASCADE,
  podcast_id uuid REFERENCES podcasts(id) ON DELETE CASCADE,
  song_title text NOT NULL,
  artist_name text NOT NULL,
  song_url text NOT NULL,
  spotify_url text,
  message text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamp with time zone DEFAULT now(),
  reviewed_at timestamp with time zone,
  CONSTRAINT submission_target CHECK (
    (playlist_id IS NOT NULL AND podcast_id IS NULL) OR
    (playlist_id IS NULL AND podcast_id IS NOT NULL)
  )
);

-- Enable RLS
ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for playlists
CREATE POLICY "public_read_playlists" ON playlists FOR SELECT USING (true);
CREATE POLICY "curators_insert_playlists" ON playlists FOR INSERT WITH CHECK (auth.uid() = curator_id);
CREATE POLICY "curators_update_own_playlists" ON playlists FOR UPDATE USING (auth.uid() = curator_id);
CREATE POLICY "curators_delete_own_playlists" ON playlists FOR DELETE USING (auth.uid() = curator_id);

-- RLS Policies for podcasts
CREATE POLICY "public_read_podcasts" ON podcasts FOR SELECT USING (true);
CREATE POLICY "curators_insert_podcasts" ON podcasts FOR INSERT WITH CHECK (auth.uid() = curator_id);
CREATE POLICY "curators_update_own_podcasts" ON podcasts FOR UPDATE USING (auth.uid() = curator_id);
CREATE POLICY "curators_delete_own_podcasts" ON podcasts FOR DELETE USING (auth.uid() = curator_id);

-- RLS Policies for submissions
CREATE POLICY "public_read_submissions" ON submissions FOR SELECT USING (
  auth.uid() = artist_id OR 
  auth.uid() IN (SELECT curator_id FROM playlists WHERE id = playlist_id) OR
  auth.uid() IN (SELECT curator_id FROM podcasts WHERE id = podcast_id)
);
CREATE POLICY "artists_insert_submissions" ON submissions FOR INSERT WITH CHECK (auth.uid() = artist_id);
CREATE POLICY "artists_update_own_submissions" ON submissions FOR UPDATE USING (auth.uid() = artist_id);
CREATE POLICY "curators_update_submissions" ON submissions FOR UPDATE USING (
  auth.uid() IN (SELECT curator_id FROM playlists WHERE id = playlist_id) OR
  auth.uid() IN (SELECT curator_id FROM podcasts WHERE id = podcast_id)
);
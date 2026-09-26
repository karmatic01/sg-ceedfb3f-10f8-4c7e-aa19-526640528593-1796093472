-- Add email tracking columns for anonymous submissions
ALTER TABLE submissions 
  ADD COLUMN IF NOT EXISTS artist_email TEXT,
  ADD COLUMN IF NOT EXISTS artist_name TEXT;

-- Make artist_id nullable to support anonymous submissions
ALTER TABLE submissions ALTER COLUMN artist_id DROP NOT NULL;

-- Drop existing RLS policies
DROP POLICY IF EXISTS "artists_insert_submissions" ON submissions;
DROP POLICY IF EXISTS "artists_update_own_submissions" ON submissions;
DROP POLICY IF EXISTS "public_read_submissions" ON submissions;

-- Create new RLS policy for anonymous public inserts
CREATE POLICY "public_insert_submissions" ON submissions
  FOR INSERT
  WITH CHECK (
    -- Either authenticated user OR email provided for anonymous
    (auth.uid() = artist_id) OR 
    (artist_id IS NULL AND artist_email IS NOT NULL AND artist_name IS NOT NULL)
  );

-- Allow authenticated users to update their own submissions
CREATE POLICY "auth_update_own_submissions" ON submissions
  FOR UPDATE
  USING (auth.uid() = artist_id);

-- Allow users to view submissions where they are the artist OR the curator
CREATE POLICY "view_own_submissions" ON submissions
  FOR SELECT
  USING (
    (auth.uid() = artist_id) OR 
    (auth.uid() IN (SELECT curator_id FROM playlists WHERE id = playlist_id)) OR
    (auth.uid() IN (SELECT curator_id FROM podcasts WHERE id = podcast_id))
  );
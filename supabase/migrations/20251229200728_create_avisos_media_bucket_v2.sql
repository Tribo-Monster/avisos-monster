/*
  # Create storage bucket for avisos media

  1. Storage Setup
    - Create a public bucket called 'avisos-media' for storing media files
    - Allow public access for reading files
    - Allow public uploads
    
  2. Security
    - Enable RLS on storage.objects
    - Add policies for public read and insert access
*/

-- Create the storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('avisos-media', 'avisos-media', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing policies if they exist and recreate
DO $$
BEGIN
  DROP POLICY IF EXISTS "Public can view avisos media" ON storage.objects;
  DROP POLICY IF EXISTS "Public can upload avisos media" ON storage.objects;
END $$;

-- Allow public access to read files
CREATE POLICY "Public can view avisos media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avisos-media');

-- Allow public uploads
CREATE POLICY "Public can upload avisos media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avisos-media');
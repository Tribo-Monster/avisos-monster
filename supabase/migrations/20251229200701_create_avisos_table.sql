/*
  # Create avisos (notices) table

  1. New Tables
    - `avisos`
      - `id` (uuid, primary key) - Unique identifier for each aviso
      - `tipo` (text) - Type of aviso: 'text' or 'midia'
      - `texto` (text) - The text content of the aviso
      - `midia_url` (text, nullable) - URL to the media file if tipo is 'midia'
      - `webhook_sent` (boolean) - Flag indicating if webhook was sent successfully
      - `webhook_sent_at` (timestamptz, nullable) - Timestamp when webhook was sent
      - `created_at` (timestamptz) - Creation timestamp
      
  2. Security
    - Enable RLS on `avisos` table
    - Add policy for public read access (for viewing avisos)
    - Add policy for public insert access (for creating avisos)
*/

CREATE TABLE IF NOT EXISTS avisos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo text NOT NULL CHECK (tipo IN ('text', 'midia')),
  texto text NOT NULL,
  midia_url text,
  webhook_sent boolean DEFAULT false,
  webhook_sent_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE avisos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view avisos"
  ON avisos FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create avisos"
  ON avisos FOR INSERT
  WITH CHECK (true);
/*
  # Remove webhook tracking and update security

  1. Changes
    - Remove `webhook_sent` column from avisos table
    - Remove `webhook_sent_at` column from avisos table
    - Update RLS policies to require authentication
    
  2. Security
    - Drop existing public policies
    - Add new policies requiring authentication
    - Only authenticated users can view and create avisos
*/

-- Remove webhook tracking columns
ALTER TABLE avisos DROP COLUMN IF EXISTS webhook_sent;
ALTER TABLE avisos DROP COLUMN IF EXISTS webhook_sent_at;

-- Drop existing public policies
DROP POLICY IF EXISTS "Anyone can view avisos" ON avisos;
DROP POLICY IF EXISTS "Anyone can create avisos" ON avisos;

-- Create new authenticated-only policies
CREATE POLICY "Authenticated users can view avisos"
  ON avisos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create avisos"
  ON avisos FOR INSERT
  TO authenticated
  WITH CHECK (true);
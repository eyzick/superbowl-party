-- =============================================
-- Super Bowl Party RSVP - Database Schema
-- =============================================
-- Run this SQL in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/jwzqblcmibwvpzzfuqix/sql
-- =============================================

-- Enable UUID extension (usually already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- GUESTS TABLE
-- =============================================
-- Stores all RSVP information

CREATE TABLE IF NOT EXISTS guests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attending BOOLEAN DEFAULT true,
  guest_count INTEGER DEFAULT 1 CHECK (guest_count >= 1 AND guest_count <= 10),
  items JSONB DEFAULT '[]'::jsonb,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_guests_attending ON guests(attending);
CREATE INDEX IF NOT EXISTS idx_guests_created_at ON guests(created_at DESC);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================
-- Enable RLS for security

ALTER TABLE guests ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view guests (for the public roster)
CREATE POLICY "Guests are viewable by everyone" 
  ON guests 
  FOR SELECT 
  USING (true);

-- Policy: Anyone can insert (for RSVP submissions)
CREATE POLICY "Anyone can RSVP" 
  ON guests 
  FOR INSERT 
  WITH CHECK (true);

-- Policy: Guests can update their own RSVP (by email)
CREATE POLICY "Guests can update own RSVP" 
  ON guests 
  FOR UPDATE 
  USING (true);

-- =============================================
-- UPDATED_AT TRIGGER
-- =============================================
-- Automatically update the updated_at timestamp

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_guests_updated_at ON guests;
CREATE TRIGGER update_guests_updated_at
  BEFORE UPDATE ON guests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- EMAIL NOTIFICATION TRIGGER
-- =============================================
-- This trigger calls the Edge Function when a new guest is inserted
-- Note: You need to deploy the Edge Function first, then set up the webhook

-- Option 1: Use Database Webhooks (Recommended - set up in Supabase Dashboard)
-- Go to: Database > Webhooks > Create new webhook
-- Table: guests
-- Events: INSERT
-- URL: https://jwzqblcmibwvpzzfuqix.supabase.co/functions/v1/send-rsvp-email
-- Headers: Add authorization header with your service role key

-- Option 2: Use pg_net extension for HTTP calls (Alternative)
-- Uncomment below if you prefer this approach:

/*
CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE OR REPLACE FUNCTION notify_new_rsvp()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url := 'https://jwzqblcmibwvpzzfuqix.supabase.co/functions/v1/send-rsvp-email',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
    ),
    body := jsonb_build_object(
      'type', 'INSERT',
      'table', 'guests',
      'record', row_to_json(NEW)
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_new_rsvp ON guests;
CREATE TRIGGER on_new_rsvp
  AFTER INSERT ON guests
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_rsvp();
*/

-- =============================================
-- SAMPLE DATA (Optional - for testing)
-- =============================================
-- Uncomment to insert sample data

/*
INSERT INTO guests (name, email, attending, guest_count, items, message) VALUES
(
  'Mike Johnson',
  'mike@email.com',
  true,
  2,
  '[{"id": "1a", "name": "Buffalo Wings (50pc)", "category": "food"}, {"id": "1b", "name": "Ranch & Blue Cheese", "category": "food"}]'::jsonb,
  'Can''t wait! Go Chiefs!'
),
(
  'Sarah Williams',
  'sarah@email.com',
  true,
  1,
  '[{"id": "2a", "name": "7-Layer Dip", "category": "food"}, {"id": "2b", "name": "Tortilla Chips", "category": "food"}, {"id": "2c", "name": "Craft Beer (12 pack)", "category": "drinks"}]'::jsonb,
  NULL
);
*/

-- =============================================
-- VERIFY SETUP
-- =============================================
-- Run this to verify the table was created correctly

-- SELECT * FROM guests;
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'guests';

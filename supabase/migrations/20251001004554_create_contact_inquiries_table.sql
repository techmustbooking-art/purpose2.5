/*
  # Create Contact Inquiries Table

  ## Purpose
  Store all contact form submissions from potential and existing members inquiring about 
  Purpose Boxing Club programs, memberships, and general information.

  ## Tables Created
  
  ### `contact_inquiries`
  - `id` (uuid, primary key) - Unique identifier for each inquiry
  - `name` (text, required) - Full name of the person inquiring
  - `email` (text, required) - Email address for follow-up communication
  - `phone` (text, optional) - Phone number for direct contact
  - `program_interest` (text, optional) - Which program they're interested in
  - `message` (text, required) - Their inquiry or message
  - `created_at` (timestamptz) - Timestamp of when the inquiry was submitted
  - `contacted` (boolean) - Whether staff has followed up (default: false)
  - `notes` (text, optional) - Internal notes for staff about the inquiry
  
  ## Security
  - Enable RLS (Row Level Security) on `contact_inquiries` table
  - Allow anonymous users to INSERT (submit forms)
  - Allow authenticated admin users to SELECT, UPDATE inquiries
  
  ## Notes
  - All inquiries are stored for follow-up and analytics
  - Email validation should be performed on the client side
  - Phone numbers stored as text to accommodate international formats
*/

-- Create the contact_inquiries table
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  program_interest text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  contacted boolean DEFAULT false,
  notes text
);

-- Enable Row Level Security
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert contact inquiries (public form submissions)
CREATE POLICY "Anyone can submit contact inquiry"
  ON contact_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow authenticated users (admin) to view all inquiries
CREATE POLICY "Authenticated users can view all inquiries"
  ON contact_inquiries
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users (admin) to update inquiries
CREATE POLICY "Authenticated users can update inquiries"
  ON contact_inquiries
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for faster lookups by date
CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_idx ON contact_inquiries(created_at DESC);

-- Create index for finding uncontacted inquiries
CREATE INDEX IF NOT EXISTS contact_inquiries_contacted_idx ON contact_inquiries(contacted) WHERE contacted = false;

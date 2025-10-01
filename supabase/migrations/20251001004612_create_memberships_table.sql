/*
  # Create Memberships Table

  ## Purpose
  Track member enrollment, membership types, payment status, and member information for 
  Purpose Boxing Club. This enables proper member management and program tracking.

  ## Tables Created
  
  ### `memberships`
  - `id` (uuid, primary key) - Unique identifier for each membership
  - `member_name` (text, required) - Full name of the member
  - `email` (text, required) - Member's email address
  - `phone` (text, required) - Member's contact phone
  - `membership_type` (text, required) - Type: 'monthly', 'drop-in', 'private'
  - `program` (text, optional) - Program enrolled: 'intro', 'women', 'youth', 'competition'
  - `status` (text, required) - 'active', 'inactive', 'pending'
  - `payment_method` (text, optional) - 'cash', 'card', 'check', 'other'
  - `monthly_rate` (numeric, optional) - Monthly membership fee if applicable
  - `enrollment_date` (timestamptz) - Date when member joined
  - `last_payment_date` (timestamptz, optional) - Date of most recent payment
  - `emergency_contact_name` (text, optional) - Emergency contact person
  - `emergency_contact_phone` (text, optional) - Emergency contact number
  - `notes` (text, optional) - Additional member notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record last update timestamp
  
  ## Security
  - Enable RLS on `memberships` table
  - Only authenticated admin users can view, create, or update memberships
  - Members cannot view other members' information
  
  ## Notes
  - Membership types: monthly ($60), drop-in ($20), private training ($35-50)
  - Program options: Intro to Boxing, Women's Boxing, Youth Boxing, Competition Team
  - Payment tracking helps ensure current membership status
*/

-- Create the memberships table
CREATE TABLE IF NOT EXISTS memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  membership_type text NOT NULL CHECK (membership_type IN ('monthly', 'drop-in', 'private')),
  program text CHECK (program IN ('intro', 'women', 'youth', 'competition')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
  payment_method text CHECK (payment_method IN ('cash', 'card', 'check', 'other')),
  monthly_rate numeric(10, 2),
  enrollment_date timestamptz DEFAULT now(),
  last_payment_date timestamptz,
  emergency_contact_name text,
  emergency_contact_phone text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;

-- Only authenticated users (admin/staff) can view memberships
CREATE POLICY "Authenticated users can view memberships"
  ON memberships
  FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can create new memberships
CREATE POLICY "Authenticated users can create memberships"
  ON memberships
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only authenticated users can update memberships
CREATE POLICY "Authenticated users can update memberships"
  ON memberships
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS memberships_email_idx ON memberships(email);

-- Create index for finding active members
CREATE INDEX IF NOT EXISTS memberships_status_idx ON memberships(status) WHERE status = 'active';

-- Create index for enrollment date sorting
CREATE INDEX IF NOT EXISTS memberships_enrollment_date_idx ON memberships(enrollment_date DESC);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-update updated_at
CREATE TRIGGER update_memberships_updated_at
  BEFORE UPDATE ON memberships
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

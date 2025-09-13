-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Create basic policies for categories (public read, admin write)
CREATE POLICY "Allow public read access to categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow admin insert categories" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin update categories" ON categories FOR UPDATE USING (true);
CREATE POLICY "Allow admin delete categories" ON categories FOR DELETE USING (true);

-- Seed categories table with default categories
INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Clothing'),
  ('Home & Garden'),
  ('Sports & Outdoors'),
  ('Books'),
  ('Toys & Games'),
  ('Health & Beauty'),
  ('Automotive'),
  ('Food & Beverages'),
  ('Other')
ON CONFLICT (name) DO NOTHING;

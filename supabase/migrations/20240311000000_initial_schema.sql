-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  image_url TEXT,
  category TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create interactions table (for tracking clicks/shares)
CREATE TABLE IF NOT EXISTS interactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  interaction_type TEXT NOT NULL, -- 'view_details', 'share'
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access to products" ON products
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert access to interactions" ON interactions
  FOR INSERT WITH CHECK (true);

-- Insert initial data
INSERT INTO products (name, description, image_url, category, is_premium)
VALUES (
  'Stitch: O Novo Mascote',
  'A união improvável entre o espírito indomável do Stitch e a mística gloriosa do Sport Lisboa e Benfica.',
  'https://images.unsplash.com/photo-1511746015091-16730247c782?q=80&w=1000&auto=format&fit=crop',
  'Mascotes',
  true
);

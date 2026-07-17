-- Supabase SQL Schema for Dynamic Content

-- 1. Create the site_content table
CREATE TABLE IF NOT EXISTS site_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_slug VARCHAR(255) NOT NULL,
    section_key VARCHAR(255) NOT NULL,
    content_key VARCHAR(255) NOT NULL,
    content_value TEXT NOT NULL,
    content_type VARCHAR(50) DEFAULT 'text',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(page_slug, section_key, content_key)
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- 3. Create policies
-- Allow public read access (so the website can fetch the content)
CREATE POLICY "Allow public read access" 
ON site_content FOR SELECT 
USING (true);

-- Allow authenticated users to insert/update/delete (for the admin dashboard)
-- Note: In a real production app, you should restrict this to specific admin users.
-- For this setup, we allow any authenticated user or you can use the anon key with a more permissive policy for testing.
CREATE POLICY "Allow authenticated insert" 
ON site_content FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow authenticated update" 
ON site_content FOR UPDATE 
USING (true);

CREATE POLICY "Allow authenticated delete" 
ON site_content FOR DELETE 
USING (true);

-- 4. Insert default content (Optional, the admin dashboard will also allow saving these)
INSERT INTO site_content (page_slug, section_key, content_key, content_value, content_type) VALUES
('home', 'hero', 'title', 'Fisher Mills Animal Hospital', 'text'),
('home', 'hero', 'subtitle', 'Providing compassionate, state-of-the-art veterinary care for your beloved pets.', 'textarea'),
('home', 'hero', 'image_url', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80', 'image'),
('home', 'about', 'title', 'Welcome to Fisher Mills Animal Hospital', 'text'),
('home', 'about', 'description', 'We are a full-service veterinary medical facility, located in Cambridge, ON. The professional and courteous staff at Fisher Mills Animal Hospital seeks to provide the best possible medical care, surgical care and dental care for their highly-valued patients.', 'textarea'),
('home', 'about', 'image_url', 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80', 'image'),
('home', 'services', 'title', 'Our Services', 'text'),
('home', 'services', 'subtitle', 'Comprehensive veterinary care tailored to your pet''s unique needs.', 'textarea'),
('global', 'footer', 'about_text', 'Providing compassionate, state-of-the-art veterinary care for your beloved pets since 1995.', 'textarea'),
('global', 'footer', 'address', '123 Veterinary Way, Cambridge, ON N3C 1Z1', 'text'),
('global', 'footer', 'phone', '(555) 123-4567', 'text'),
('global', 'footer', 'email', 'care@fishermillsvet.com', 'text'),
('new-clients', 'header', 'title', 'Welcome New Clients', 'text'),
('new-clients', 'header', 'subtitle', 'We are always excited to welcome new pets and their families to our practice.', 'textarea')
ON CONFLICT (page_slug, section_key, content_key) DO NOTHING;

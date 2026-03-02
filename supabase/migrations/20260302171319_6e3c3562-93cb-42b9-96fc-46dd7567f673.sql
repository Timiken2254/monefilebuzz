
-- Add advanced columns to links table
ALTER TABLE public.links
  ADD COLUMN IF NOT EXISTS custom_alias text,
  ADD COLUMN IF NOT EXISTS password text,
  ADD COLUMN IF NOT EXISTS expiry_date timestamp with time zone,
  ADD COLUMN IF NOT EXISTS max_clicks integer,
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS og_title text,
  ADD COLUMN IF NOT EXISTS og_description text,
  ADD COLUMN IF NOT EXISTS og_image text,
  ADD COLUMN IF NOT EXISTS tags text[] DEFAULT '{}';

-- Add advanced columns to qr_codes table
ALTER TABLE public.qr_codes
  ADD COLUMN IF NOT EXISTS style text NOT NULL DEFAULT 'square',
  ADD COLUMN IF NOT EXISTS bg_color text NOT NULL DEFAULT '#FFFFFF',
  ADD COLUMN IF NOT EXISTS frame_text text,
  ADD COLUMN IF NOT EXISTS logo_url text,
  ADD COLUMN IF NOT EXISTS target_type text NOT NULL DEFAULT 'url',
  ADD COLUMN IF NOT EXISTS is_dynamic boolean NOT NULL DEFAULT true;

-- Add advanced columns to files table
ALTER TABLE public.files
  ADD COLUMN IF NOT EXISTS file_size bigint,
  ADD COLUMN IF NOT EXISTS file_type text,
  ADD COLUMN IF NOT EXISTS password text,
  ADD COLUMN IF NOT EXISTS expiry_date timestamp with time zone,
  ADD COLUMN IF NOT EXISTS max_downloads integer,
  ADD COLUMN IF NOT EXISTS email_gate boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS description text,
  ADD COLUMN IF NOT EXISTS thumbnail_url text,
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;

-- Add advanced columns to pages table
ALTER TABLE public.pages
  ADD COLUMN IF NOT EXISTS template text NOT NULL DEFAULT 'minimal',
  ADD COLUMN IF NOT EXISTS theme_color text NOT NULL DEFAULT '#0A0A0A',
  ADD COLUMN IF NOT EXISTS font_style text NOT NULL DEFAULT 'default',
  ADD COLUMN IF NOT EXISTS cover_image text,
  ADD COLUMN IF NOT EXISTS avatar_url text,
  ADD COLUMN IF NOT EXISTS description text,
  ADD COLUMN IF NOT EXISTS blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS seo_title text,
  ADD COLUMN IF NOT EXISTS seo_description text,
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT false;

-- Create storage bucket for file uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('uploads', 'uploads', true, 104857600, null)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Users can upload to their own folder
CREATE POLICY "Users can upload own files"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'uploads' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can view own files"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'uploads' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'uploads' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Public can view uploaded files (for download pages)
CREATE POLICY "Public can view uploads"
ON storage.objects FOR SELECT TO anon
USING (bucket_id = 'uploads');

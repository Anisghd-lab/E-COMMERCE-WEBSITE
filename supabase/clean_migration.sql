-- ============================================================================
-- E-COMMERCE-WEBSITE — MIGRATION SQL CLEAN & AUTONOME (MULTI-CLIENTS)
-- ============================================================================
-- Exécutez ce script unique dans le SQL Editor de n'importe quel nouveau
-- projet Supabase client pour déployer instantanément toute la structure.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Paramètres White-Label de la Boutique (Nom, Couleurs, WhatsApp, R2 CDN)
CREATE TABLE IF NOT EXISTS public.store_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  store_name text NOT NULL DEFAULT 'NOVA_STORE',
  primary_color text NOT NULL DEFAULT '#38bdf8',
  bg_depth_color text NOT NULL DEFAULT '#03131e',
  whatsapp_phone text NOT NULL DEFAULT '213550000000',
  r2_public_url text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Catégories / Univers Dynamiques
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  icon text NOT NULL DEFAULT '📦',
  accent_color text NOT NULL DEFAULT '#38bdf8',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Produits (Prix en DA, Stock, Images R2 CDN + Galerie / 360°)
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  category_slug text NOT NULL DEFAULT 'hightech',
  badge text NOT NULL DEFAULT 'NOUVEAU',
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_da integer NOT NULL DEFAULT 0,
  original_price_da integer NOT NULL DEFAULT 0,
  accent_color text NOT NULL DEFAULT '#38bdf8',
  rating numeric(2,1) NOT NULL DEFAULT 5.0,
  reviews_count integer NOT NULL DEFAULT 0,
  stock_quantity integer NOT NULL DEFAULT 10,
  is_featured boolean NOT NULL DEFAULT false,
  is_flash_sale boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  variants jsonb NOT NULL DEFAULT '["Standard"]'::jsonb,
  image_url text,
  photo_url text,
  gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Commandes Clients (69 Wilayas Algérie + Agent WhatsApp & Fallback Appel)
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  wilaya text NOT NULL,
  commune text DEFAULT '',
  address text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total_price_da integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  whatsapp_status text NOT NULL DEFAULT 'pending',
  call_required boolean NOT NULL DEFAULT false,
  agent_notes text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Index de Performance
CREATE INDEX IF NOT EXISTS idx_products_active_order ON public.products (is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_products_category_slug ON public.products (category_slug);
CREATE INDEX IF NOT EXISTS idx_orders_created_status ON public.orders (created_at DESC, status);

-- 6. Sécurité RLS (Row Level Security)
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read store_settings" ON public.store_settings;
CREATE POLICY "Public read store_settings" ON public.store_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write store_settings" ON public.store_settings;
CREATE POLICY "Admin write store_settings" ON public.store_settings FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read categories" ON public.categories;
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write categories" ON public.categories;
CREATE POLICY "Admin write categories" ON public.categories FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read products" ON public.products;
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write products" ON public.products;
CREATE POLICY "Admin write products" ON public.products FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert orders" ON public.orders;
CREATE POLICY "Public insert orders" ON public.orders FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Admin manage orders" ON public.orders;
CREATE POLICY "Admin manage orders" ON public.orders FOR ALL USING (true) WITH CHECK (true);

-- 7. Activation Supabase Realtime (Sync instantanée App Mobile <-> Site Web)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'store_settings') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.store_settings;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'categories') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.categories;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'products') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'orders') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
  END IF;
END $$;

-- 8. Données initiales de démonstration
INSERT INTO public.store_settings (store_name, primary_color, bg_depth_color)
SELECT 'NOVA_STORE', '#38bdf8', '#03131e'
WHERE NOT EXISTS (SELECT 1 FROM public.store_settings);

INSERT INTO public.categories (slug, name, icon, accent_color, display_order) VALUES
  ('hightech', 'High-Tech & Audio', '🎧', '#38bdf8', 1),
  ('fashion', 'Mode & Sneakers', '👟', '#facc15', 2),
  ('wearables', 'Montres & Wearables', '⌚', '#10b981', 3),
  ('living', 'Maison & Living', '🏠', '#c084fc', 4)
ON CONFLICT (slug) DO NOTHING;

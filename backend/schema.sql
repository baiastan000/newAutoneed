CREATE TABLE IF NOT EXISTS public.users (
  email text PRIMARY KEY,
  password_salt text NOT NULL,
  password_hash text NOT NULL,
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  telegram_chat_id text UNIQUE,
  telegram_linked_at bigint,
  created_at bigint NOT NULL,
  email_updated_at bigint,
  profile_updated_at bigint,
  password_updated_at bigint
);

CREATE TABLE IF NOT EXISTS public.orders (
  id text PRIMARY KEY,
  number text NOT NULL UNIQUE,
  name text NOT NULL,
  phone text NOT NULL,
  items jsonb NOT NULL,
  total numeric NOT NULL,
  created bigint NOT NULL,
  status text NOT NULL
);

CREATE TABLE IF NOT EXISTS public.admin_credentials (
  id smallint PRIMARY KEY CHECK (id = 1),
  email text NOT NULL UNIQUE,
  password_salt text NOT NULL,
  password_hash text NOT NULL,
  updated_at bigint NOT NULL
);

CREATE TABLE IF NOT EXISTS public.categories (
  id bigserial PRIMARY KEY,
  name_ky text NOT NULL CHECK (length(trim(name_ky)) > 0),
  name_ru text NOT NULL CHECK (length(trim(name_ru)) > 0),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id bigserial PRIMARY KEY,
  title_ky text NOT NULL CHECK (length(trim(title_ky)) > 0),
  title_ru text NOT NULL CHECK (length(trim(title_ru)) > 0),
  sku text NOT NULL CHECK (length(trim(sku)) > 0),
  brand text NOT NULL DEFAULT '',
  price numeric(12, 2) NOT NULL CHECK (price >= 0),
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  category_id bigint NOT NULL
    REFERENCES public.categories(id) ON DELETE RESTRICT,
  image_urls text[] NOT NULL DEFAULT '{}'::text[],
  description_ky text,
  description_ru text,
  is_admin_added boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_created_idx ON public.orders (created DESC);
CREATE UNIQUE INDEX IF NOT EXISTS products_sku_lower_uidx
  ON public.products (lower(trim(sku)));
CREATE INDEX IF NOT EXISTS products_category_id_idx
  ON public.products (category_id);
CREATE INDEX IF NOT EXISTS products_created_at_idx
  ON public.products (created_at DESC);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON TABLE public.categories, public.products TO anon, authenticated;

DROP POLICY IF EXISTS categories_public_read ON public.categories;
CREATE POLICY categories_public_read
  ON public.categories FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS products_public_read ON public.products;
CREATE POLICY products_public_read
  ON public.products FOR SELECT TO anon, authenticated
  USING (true);

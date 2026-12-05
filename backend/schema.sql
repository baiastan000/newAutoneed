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

CREATE INDEX IF NOT EXISTS orders_created_idx ON public.orders (created DESC);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- Lyly's – Schéma Supabase (déjà appliqué sur xlvumowmmlfafzupjqky)
-- Ce fichier est la référence — ne pas ré-appliquer tel quel.
-- ============================================================

create table if not exists products (
  id                     uuid        default gen_random_uuid() primary key,
  name                   text        not null,
  slug                   text        not null unique,
  -- Carte produit (une ligne par item)
  short_description      text,
  -- Page produit
  description            text,
  category               text        not null,
  images                 text[]      not null default '{}',
  -- Best-seller
  is_bestseller          boolean     not null default false,
  meal_time              text        check (meal_time in ('petit-dejeuner','brunch','lunch','desserts')),
  -- Accordéons page produit (texte libre, une ligne par item)
  composition            text,
  conditions_preparation text,
  infos_pratiques        text,
  allergenes             text,
  options                text,
  -- Affichage
  display_order          integer     not null default 0,
  active                 boolean     not null default true,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

-- RLS : lecture publique des produits actifs
-- Écriture réservée aux utilisateurs authentifiés (admins)

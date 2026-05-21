import type { NavItem, ProductCategory, Box, Address, InfoBannerItem, InstagramPost } from './types'

// ─── Global ───
export const SITE_NAME = "Lyly's"
export const SITE_URL = "https://lylysgoodconcept.fr"
export const INSTAGRAM_HANDLE = "@LYLY'SGOODCONCEPT"
export const INSTAGRAM_URL = "https://www.instagram.com/lylysgoodconcept"
export const EMAIL = "contact@lylysgoodconcept.fr"
export const PHONE = "01 00 00 00 00"
export const PHONE_TEL = "0100000000"

// ─── Navigation ───
export const NAV_ITEMS: NavItem[] = [
  { label: "Qui sommes-nous?", href: "/#notre-histoire" },
  { label: "Nos produits",     href: "/nos-produits" },
  { label: "Nos bons",         href: "/#nos-bons" },
  { label: "Contact",          href: "/#contact" },
]
export const NAV_CTA_LABEL = "Commandez pour pro"
export const NAV_CTA_HREF  = "/#contact"

// ─── Hero ───
export const HERO_TITLE_LINE1 = "Manger bien sans"
export const HERO_TITLE_LINE2 = "se prendre la tête"
export const HERO_DESCRIPTION =
  "Une cuisine faite maison, livrée fraîche, préparée avec des produits du marché. Parce que manger sainement ne devrait jamais être compliqué."
export const HERO_BTN_PRODUCTS       = "Voir nos produits"
export const HERO_BTN_PRODUCTS_HREF  = "/nos-produits"
export const HERO_BTN_ORDER          = "Commander pour le pro"
export const HERO_BTN_ORDER_HREF     = "/#contact"

// ─── Ticker ───
export const TICKER_ITEMS: string[] = [
  "Fait maison",
  "Livré frais",
  "Cuisine du marché",
  "Sur commande",
  "Fait maison",
  "Livré frais",
  "Cuisine du marché",
  "Sur commande",
]

// ─── Notre histoire ───
export const STORY_EYEBROW         = "Notre histoire"
export const STORY_TAGLINE_1       = "FAIT AVEC"
export const STORY_TAGLINE_ACCENT  = "amour,"
export const STORY_TAGLINE_2       = "SERVI AVEC"
export const STORY_TAGLINE_3       = "CARACTÈRE."
export const STORY_DESCRIPTION     =
  "Chez Lyly's — c'est un mardi hypotique. Reprendre les choses en main et créer quelque chose de bon, de vrai, de généreux. C'est comme ça que Lyly's est née : une cuisine engagée, des saveurs sincères, pour tous ceux qui veulent manger bien sans se priser la tête."
export const STORY_CTA_LABEL = "En savoir plus"
export const STORY_CTA_HREF  = "/#notre-histoire"

// ─── Produits ───
export const PRODUCTS_TITLE       = "NOS PRODUITS"
export const PRODUCTS_CTA_LABEL   = "Voir tous les produits"
export const PRODUCTS_CTA_HREF    = "/nos-produits"
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: "petit-dejeuner",      label: "Petit-déj",       icon: "☕" },
  { id: "boissons",            label: "Boissons",         icon: "🥤" },
  { id: "viennoiserie",        label: "Viennoiserie",     icon: "🥐" },
  { id: "petit-dejeuner-sale", label: "Petit-déj salé",  icon: "🍳" },
  { id: "sandwichs",           label: "Sandwichs",        icon: "🥪" },
  { id: "plats",               label: "Plats",            icon: "🍱" },
  { id: "desserts",            label: "Desserts",         icon: "🍰" },
]

// ─── Bestsellers ───
export const BESTSELLERS_TITLE       = "NOS BESTSELLERS"
export const BESTSELLERS_CTA_LABEL   = "Voir nos best-sellers"
export const BESTSELLERS_CTA_HREF    = "/nos-produits"
export const BESTSELLERS_TABS: { id: string; label: string }[] = [
  { id: "petit-dejeuner", label: "Petit Déjeuner" },
  { id: "brunch",         label: "Brunch" },
  { id: "lunch",          label: "Lunch" },
  { id: "desserts",       label: "Desserts" },
]
export const BESTSELLERS_ORDER_LABEL = "En savoir plus"

// ─── Nos bons (Boxes) ───
export const BOXES_TITLE     = "NOS BONS"
export const BOXES_CTA_LABEL = "Composer ta box"
export const BOXES_CTA_HREF  = "/#contact"
export const BOXES: Box[] = [
  { id: "brunch-box",  label: "BRUNCH BOX",  image: "", href: "/#contact" },
  { id: "lunch-box",   label: "LUNCH BOX",   image: "", href: "/#contact" },
  { id: "dinner-box",  label: "DINNER BOX",  image: "", href: "/#contact" },
]

// ─── Instagram ───
export const INSTAGRAM_TITLE       = "SUIVEZ-NOUS AU QUOTIDIEN"
export const INSTAGRAM_CTA_LABEL   = "Suivre sur Instagram"
export const INSTAGRAM_POSTS: InstagramPost[] = [
  { id: "1", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
  { id: "2", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
  { id: "3", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
  { id: "4", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
  { id: "5", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
  { id: "6", image: "", url: "https://www.instagram.com/lylysgoodconcept" },
]

// ─── Bannière info ───
export const INFO_BANNER_ITEMS: InfoBannerItem[] = [
  { label: "FAIT MAISON, VRAIMENT",     sublabel: "Cuisin avec amour, des produits frais" },
  { label: "LIVRÉ DANS VOTRE ÉCOLE",    sublabel: "Tu commandes, on livre" },
  { label: "À PARTIR DE 1 PLATEAU",     sublabel: "Rien de minimum, tout est possible" },
]

// ─── Contact ───
export const CONTACT_TITLE       = "NOUS CONTACTER"
export const CONTACT_DESCRIPTION = "Vous souhaitez passer une commande pro ou en savoir plus ? Contactez-nous."
export const CONTACT_BTN_LABEL   = "Envoyer un message"

// ─── Adresses ───
export const ADDRESSES_TITLE = "NOS ADRESSES"
export const ADDRESSES: Address[] = [
  {
    id: 1,
    name:   "Lyly's – Adresse principale",
    street: "12 rue de la Bonne Cuisine",
    city:   "75001 Paris",
    mapUrl: "https://www.google.com/maps",
  },
  {
    id: 2,
    name:   "Lyly's – Deuxième adresse",
    street: "8 avenue du Marché Frais",
    city:   "75011 Paris",
    mapUrl: "https://www.google.com/maps",
  },
]
export const ADDRESSES_CTA_LABEL = "Voir sur place"

// ─── Footer ───
export const FOOTER_TAGLINE_1 = "MANGER VITE,"
export const FOOTER_TAGLINE_2 = "MANGER BIEN."
export const FOOTER_TAGLINE_3 = "POINT."
export const FOOTER_LINKS: NavItem[] = [
  { label: "Accueil",           href: "/" },
  { label: "Notre histoire",    href: "/#notre-histoire" },
  { label: "Nos produits",      href: "/nos-produits" },
  { label: "Nos bons",          href: "/#nos-bons" },
  { label: "Contact",           href: "/#contact" },
]
export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: "Mentions légales",  href: "/mentions-legales" },
  { label: "CGU",               href: "/cgu" },
]
export const FOOTER_COPYRIGHT = `© ${new Date().getFullYear()} Lyly's. Tous droits réservés.`

// ─── SEO – Accueil ───
export const SEO_HOME_TITLE       = "Lyly's – Manger bien sans se prendre la tête"
export const SEO_HOME_DESCRIPTION =
  "Lyly's, c'est une cuisine faite maison livrée fraîche : petits-déjeuners, brunchs, lunchs et desserts préparés avec des produits du marché."
export const SEO_HOME_OG_IMAGE    = "/og-image.jpg"

// ─── SEO – Nos produits ───
export const SEO_PRODUCTS_TITLE       = "Nos produits – Lyly's"
export const SEO_PRODUCTS_DESCRIPTION =
  "Découvrez toute la gamme Lyly's : petit-déjeuners, viennoiseries, sandwichs, plats et desserts préparés maison avec des produits frais du marché."

// ─── SEO – Notre histoire ───
export const SEO_STORY_TITLE       = "Notre histoire – Lyly's"
export const SEO_STORY_DESCRIPTION =
  "L'histoire de Lyly's, née d'une envie de manger bien sans se compliquer la vie. Une cuisine engagée, des saveurs sincères."

export interface NavItem {
  label: string
  href: string
}

export interface ProductCategory {
  id: string
  label: string
  icon: string
}

export interface Product {
  id: string
  name: string
  slug: string
  short_description: string | null   // bullet list on card (one item per line)
  description: string | null         // long paragraph on product page
  category: string
  images: string[]                   // array of URLs — first = main image
  is_bestseller: boolean
  meal_time: 'petit-dejeuner' | 'brunch' | 'lunch' | 'desserts' | null
  // Accordion / dropdown fields (plain text)
  composition: string | null
  conditions_preparation: string | null
  infos_pratiques: string | null
  allergenes: string | null
  options: string | null
  display_order: number
  active: boolean
  created_at: string
  updated_at: string
}

export interface Box {
  id: string
  label: string
  image: string
  href: string
}

export interface Address {
  id: number
  name: string
  street: string
  city: string
  mapUrl: string
}

export interface InfoBannerItem {
  label: string
  sublabel?: string
}

export interface InstagramPost {
  id: string
  image: string
  url: string
}

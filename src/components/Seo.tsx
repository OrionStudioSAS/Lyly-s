import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '../constants'

interface SeoProps {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  ogType?: string
  noIndex?: boolean
}

export default function Seo({
  title,
  description,
  canonical,
  ogImage = '/og-image.jpg',
  ogType  = 'website',
  noIndex = false,
}: SeoProps) {
  const url = canonical ? `${SITE_URL}${canonical}` : undefined

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {url && <link rel="canonical" href={url} />}

      <meta property="og:title"       content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type"        content={ogType} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image"       content={`${SITE_URL}${ogImage}`} />

      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={`${SITE_URL}${ogImage}`} />
    </Helmet>
  )
}

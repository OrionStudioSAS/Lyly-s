import Seo from '../components/Seo'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Story from '../components/Story'
import ProductsSection from '../components/ProductsSection'
import Bestsellers from '../components/Bestsellers'
import BoxesSection from '../components/BoxesSection'
import InstagramSection from '../components/InstagramSection'
import InfoBanner from '../components/InfoBanner'
import ContactSection from '../components/ContactSection'
import {
  SEO_HOME_TITLE,
  SEO_HOME_DESCRIPTION,
  SEO_HOME_OG_IMAGE,
} from '../constants'

export default function Home() {
  return (
    <>
      <Seo
        title={SEO_HOME_TITLE}
        description={SEO_HOME_DESCRIPTION}
        canonical="/"
        ogImage={SEO_HOME_OG_IMAGE}
      />
      <Hero />
      <Ticker />
      <Story />
      <ProductsSection />
      <Bestsellers />
      <BoxesSection />
      <InstagramSection />
      <InfoBanner />
      <ContactSection />
    </>
  )
}

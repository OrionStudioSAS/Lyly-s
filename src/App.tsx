import { Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import NosProduitsPage from './pages/NosProduitsPage'
import ProductPage from './pages/ProductPage'
import AdminLayout from './admin/AdminLayout'
import AdminProducts from './admin/AdminProducts'

function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <Routes>
        {/* Public site */}
        <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
        <Route path="/nos-produits" element={<SiteLayout><NosProduitsPage /></SiteLayout>} />
        <Route path="/nos-produits/:slug" element={<SiteLayout><ProductPage /></SiteLayout>} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminProducts />} />
          <Route path="products" element={<AdminProducts />} />
        </Route>
      </Routes>
    </HelmetProvider>
  )
}

import { useEffect, useState } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { LayoutGrid, LogOut, Package } from 'lucide-react'
import { supabase } from '../lib/supabase'
import AdminLogin from './AdminLogin'
import { SITE_NAME } from '../constants'

export default function AdminLayout() {
  const [session, setSession]   = useState<boolean | null>(null)
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(!!s)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  if (session === null) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center">
        <span className="text-white/40 text-sm">Chargement…</span>
      </div>
    )
  }

  if (!session) return <AdminLogin />

  const navLinks = [
    { href: '/admin/products', label: 'Produits', icon: Package },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-56 bg-brand-dark flex flex-col flex-shrink-0">
        <div className="px-6 py-5 border-b border-white/10">
          <Link to="/" className="font-display text-3xl text-white">{SITE_NAME}</Link>
          <p className="text-white/30 text-[10px] uppercase tracking-widest mt-0.5">Admin</p>
        </div>

        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-semibold transition-colors ${
                location.pathname.startsWith(href)
                  ? 'bg-brand-red text-white'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-semibold text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LayoutGrid size={16} />
            Voir le site
          </Link>
          <button
            onClick={async () => {
              await supabase.auth.signOut()
              navigate('/admin')
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-semibold text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}

import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { SITE_NAME } from '../constants'

export default function AdminLogin() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) setError(err.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="font-display text-5xl text-white">{SITE_NAME}</span>
          <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Admin</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-brand-brown rounded-sm p-8 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-brand-dark border border-white/10 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red"
              placeholder="admin@lylysgoodconcept.fr"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-1.5">
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-brand-dark border border-white/10 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-brand-red text-xs font-medium">
              {error === 'Invalid login credentials'
                ? 'Email ou mot de passe incorrect.'
                : error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  )
}

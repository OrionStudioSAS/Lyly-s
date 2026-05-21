import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Check, AlertCircle, Image } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { PRODUCT_CATEGORIES, BESTSELLERS_TABS } from '../constants'
import { useAdminProducts } from '../hooks/useProducts'
import type { Product } from '../types'

type FormData = Omit<Product, 'id' | 'created_at' | 'updated_at'>

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const EMPTY_FORM: FormData = {
  name: '',
  slug: '',
  short_description: '',
  description: '',
  category: PRODUCT_CATEGORIES[0].id,
  images: [],
  is_bestseller: false,
  meal_time: null,
  composition: '',
  conditions_preparation: '',
  infos_pratiques: '',
  allergenes: '',
  options: '',
  display_order: 0,
  active: true,
}

// ── Modal wrapper ─────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-white rounded-sm shadow-xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-display text-brand-dark text-2xl uppercase tracking-wide">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  )
}

// ── Text area field ────────────────────────────────────────────────────────────
function TextareaField({
  label, hint, value, onChange, rows = 3, placeholder,
}: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string
}) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
        {label}
        {hint && <span className="ml-2 text-gray-300 normal-case font-normal">{hint}</span>}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red resize-none"
      />
    </div>
  )
}

// ── Product Form ──────────────────────────────────────────────────────────────
function ProductForm({
  initial, onSave, onCancel, saving,
}: {
  initial: FormData
  onSave: (data: FormData) => void
  onCancel: () => void
  saving: boolean
}) {
  const [form, setForm] = useState<FormData>({ ...initial })
  const [imageInput, setImageInput] = useState('')

  const set = <K extends keyof FormData>(key: K, val: FormData[K]) =>
    setForm(f => ({ ...f, [key]: val }))

  const handleNameChange = (name: string) => {
    setForm(f => ({
      ...f,
      name,
      slug: f.slug === slugify(f.name) || f.slug === '' ? slugify(name) : f.slug,
    }))
  }

  const addImage = () => {
    const url = imageInput.trim()
    if (url) {
      set('images', [...(form.images ?? []), url])
      setImageInput('')
    }
  }

  const removeImage = (i: number) =>
    set('images', (form.images ?? []).filter((_, idx) => idx !== i))

  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form) }} className="space-y-5">
      {/* Name + Slug */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Nom *</label>
          <input
            required
            value={form.name}
            onChange={e => handleNameChange(e.target.value)}
            className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red"
            placeholder="Ex: Croissant beurre"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Slug *</label>
          <input
            required
            value={form.slug}
            onChange={e => set('slug', e.target.value)}
            className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red font-mono"
            placeholder="croissant-beurre"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Catégorie *</label>
        <select
          required
          value={form.category}
          onChange={e => set('category', e.target.value)}
          className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red bg-white"
        >
          {PRODUCT_CATEGORIES.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
          ))}
        </select>
      </div>

      {/* Short description */}
      <TextareaField
        label="Description courte (carte)"
        hint="— une ligne par ingrédient/item"
        value={form.short_description ?? ''}
        onChange={v => set('short_description', v || null)}
        rows={4}
        placeholder={"1 boisson chaude\n1 viennoiserie\n1 plat salé"}
      />

      {/* Long description */}
      <TextareaField
        label="Description longue (page produit)"
        value={form.description ?? ''}
        onChange={v => set('description', v || null)}
        rows={4}
        placeholder="Texte de présentation du produit…"
      />

      {/* Images */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
          Images <span className="text-gray-300 normal-case font-normal">— URLs, première = principale</span>
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="url"
            value={imageInput}
            onChange={e => setImageInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImage())}
            className="flex-1 border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red"
            placeholder="https://…"
          />
          <button
            type="button"
            onClick={addImage}
            className="px-4 py-2 bg-gray-100 text-gray-600 text-sm font-bold rounded-sm hover:bg-gray-200 flex items-center gap-1"
          >
            <Image size={14} /> Ajouter
          </button>
        </div>
        {(form.images ?? []).length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {(form.images ?? []).map((url, i) => (
              <div key={i} className="relative group">
                <img src={url} alt="" className="w-16 h-16 object-cover rounded-sm border border-gray-100" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute -top-1.5 -right-1.5 bg-brand-red text-white rounded-full w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={10} />
                </button>
                {i === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] bg-black/60 text-white rounded-b-sm py-0.5">
                    Principale
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bestseller */}
      <div className="flex items-center gap-3 py-1">
        <input
          type="checkbox" id="is_bestseller"
          checked={form.is_bestseller}
          onChange={e => set('is_bestseller', e.target.checked)}
          className="w-4 h-4 accent-brand-red"
        />
        <label htmlFor="is_bestseller" className="text-sm font-medium text-gray-700">Best-seller</label>
      </div>

      {form.is_bestseller && (
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Onglet best-sellers</label>
          <select
            value={form.meal_time ?? ''}
            onChange={e => set('meal_time', (e.target.value as Product['meal_time']) || null)}
            className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red bg-white"
          >
            <option value="">— Choisir —</option>
            {BESTSELLERS_TABS.map(tab => (
              <option key={tab.id} value={tab.id}>{tab.label}</option>
            ))}
          </select>
        </div>
      )}

      {/* Separator */}
      <p className="text-xs font-bold uppercase tracking-widest text-gray-300 pt-2 border-t border-gray-100">
        Contenus accordéons (page produit)
      </p>

      <TextareaField
        label="Composition"
        hint="— une ligne par ingrédient"
        value={form.composition ?? ''}
        onChange={v => set('composition', v || null)}
        rows={4}
        placeholder={"Farine de blé\nBeurre AOP\nLevure boulangère"}
      />

      <TextareaField
        label="Conditions de préparation"
        value={form.conditions_preparation ?? ''}
        onChange={v => set('conditions_preparation', v || null)}
        rows={3}
        placeholder="Préparé le matin même, livré dans les 2h…"
      />

      <TextareaField
        label="Infos pratiques"
        value={form.infos_pratiques ?? ''}
        onChange={v => set('infos_pratiques', v || null)}
        rows={3}
        placeholder="Disponible à partir de 1 plateau…"
      />

      <TextareaField
        label="Allergènes"
        hint="— une ligne par allergène"
        value={form.allergenes ?? ''}
        onChange={v => set('allergenes', v || null)}
        rows={3}
        placeholder={"Gluten\nLait\nŒufs"}
      />

      <TextareaField
        label="Options"
        value={form.options ?? ''}
        onChange={v => set('options', v || null)}
        rows={3}
        placeholder={"Sans gluten sur demande\nVersion végane disponible"}
      />

      {/* Display order + active */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Ordre d'affichage</label>
          <input
            type="number" min={0}
            value={form.display_order}
            onChange={e => set('display_order', parseInt(e.target.value) || 0)}
            className="w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red"
          />
        </div>
        <div className="flex items-end pb-2.5">
          <div className="flex items-center gap-3">
            <input
              type="checkbox" id="active"
              checked={form.active}
              onChange={e => set('active', e.target.checked)}
              className="w-4 h-4 accent-brand-red"
            />
            <label htmlFor="active" className="text-sm font-medium text-gray-700">Visible sur le site</label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2 sticky bottom-0 bg-white py-4 border-t border-gray-100 -mx-6 px-6">
        <button
          type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors disabled:opacity-50"
        >
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
        <button
          type="button" onClick={onCancel}
          className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-gray-50"
        >
          Annuler
        </button>
      </div>
    </form>
  )
}

// ── Main admin page ───────────────────────────────────────────────────────────
export default function AdminProducts() {
  const { products, loading, error: loadError, reload } = useAdminProducts()
  const [modal, setModal] = useState<
    | { type: 'create' }
    | { type: 'edit'; product: Product }
    | { type: 'delete'; product: Product }
    | null
  >(null)
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState<string | null>(null)
  const [toast, setToast]   = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleCreate = async (form: FormData) => {
    setSaving(true); setError(null)
    const { error: err } = await supabase.from('products').insert([form])
    setSaving(false)
    if (err) { setError(err.message); return }
    setModal(null); showToast('Produit créé ✓'); reload()
  }

  const handleEdit = async (form: FormData) => {
    if (modal?.type !== 'edit') return
    setSaving(true); setError(null)
    const { error: err } = await supabase
      .from('products')
      .update({ ...form, updated_at: new Date().toISOString() })
      .eq('id', modal.product.id)
    setSaving(false)
    if (err) { setError(err.message); return }
    setModal(null); showToast('Produit mis à jour ✓'); reload()
  }

  const handleDelete = async () => {
    if (modal?.type !== 'delete') return
    setSaving(true)
    const { error: err } = await supabase.from('products').delete().eq('id', modal.product.id)
    setSaving(false)
    if (err) { setError(err.message); return }
    setModal(null); showToast('Produit supprimé'); reload()
  }

  const catLabel = (id: string) => PRODUCT_CATEGORIES.find(c => c.id === id)?.label ?? id

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-brand-dark text-4xl uppercase tracking-wide">Produits</h1>
          <p className="text-gray-400 text-sm mt-1">{products.length} produit{products.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => setModal({ type: 'create' })}
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-600 transition-colors"
        >
          <Plus size={16} /> Nouveau produit
        </button>
      </div>

      {/* Errors */}
      {(error || loadError) && (
        <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 rounded-sm px-4 py-3">
          <AlertCircle size={16} className="text-brand-red flex-shrink-0" />
          <p className="text-red-700 text-sm">{error || loadError}</p>
          <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-600"><X size={16} /></button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-sm shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-400">Produit</th>
              <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hidden sm:table-cell">Catégorie</th>
              <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hidden lg:table-cell">Slug</th>
              <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hidden lg:table-cell">Best-seller</th>
              <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hidden lg:table-cell">Statut</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="border-b border-gray-50 animate-pulse">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gray-200 rounded-sm" /><div className="h-4 bg-gray-200 rounded w-40" /></div></td>
                  <td className="px-6 py-4 hidden sm:table-cell"><div className="h-4 bg-gray-100 rounded w-24" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-4 bg-gray-100 rounded w-28" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-4 bg-gray-100 rounded w-8" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-5 bg-gray-100 rounded w-16" /></td>
                  <td className="px-6 py-4" />
                </tr>
              ))
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center text-gray-400 text-sm">
                  Aucun produit — cliquez sur « Nouveau produit » pour commencer.
                </td>
              </tr>
            ) : (
              products.map(product => (
                <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {product.images?.[0] ? (
                        <img src={product.images[0]} alt={product.name} className="w-10 h-10 object-cover rounded-sm flex-shrink-0" />
                      ) : (
                        <div className="w-10 h-10 bg-gray-100 rounded-sm flex-shrink-0 flex items-center justify-center text-lg">
                          {PRODUCT_CATEGORIES.find(c => c.id === product.category)?.icon ?? '📦'}
                        </div>
                      )}
                      <span className="font-semibold text-brand-dark">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">{catLabel(product.category)}</td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className="font-mono text-xs text-gray-400">{product.slug}</span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    {product.is_bestseller
                      ? <Check size={16} className="text-green-500" />
                      : <span className="text-gray-200">—</span>}
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-semibold ${product.active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {product.active ? 'Visible' : 'Masqué'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => setModal({ type: 'edit', product })} className="p-2 text-gray-400 hover:text-brand-dark rounded-sm hover:bg-gray-100 transition-colors" title="Modifier">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => setModal({ type: 'delete', product })} className="p-2 text-gray-400 hover:text-brand-red rounded-sm hover:bg-red-50 transition-colors" title="Supprimer">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit modal */}
      {(modal?.type === 'create' || modal?.type === 'edit') && (
        <Modal
          title={modal.type === 'create' ? 'Nouveau produit' : 'Modifier le produit'}
          onClose={() => setModal(null)}
        >
          <ProductForm
            initial={modal.type === 'edit' ? { ...modal.product } : EMPTY_FORM}
            onSave={modal.type === 'create' ? handleCreate : handleEdit}
            onCancel={() => setModal(null)}
            saving={saving}
          />
        </Modal>
      )}

      {/* Delete confirmation */}
      {modal?.type === 'delete' && (
        <Modal title="Supprimer le produit" onClose={() => setModal(null)}>
          <p className="text-gray-600 text-sm mb-6">
            Supprimer <strong className="text-brand-dark">"{modal.product.name}"</strong> ? Action irréversible.
          </p>
          <div className="flex gap-3">
            <button onClick={handleDelete} disabled={saving} className="flex-1 py-2.5 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-red-700 disabled:opacity-50">
              {saving ? 'Suppression…' : 'Supprimer'}
            </button>
            <button onClick={() => setModal(null)} className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-gray-50">
              Annuler
            </button>
          </div>
        </Modal>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-dark text-white px-5 py-3 rounded-sm shadow-lg text-sm font-medium flex items-center gap-2">
          <Check size={16} className="text-green-400" /> {toast}
        </div>
      )}
    </div>
  )
}

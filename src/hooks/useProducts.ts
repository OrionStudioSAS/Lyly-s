import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Product } from '../types'

interface UseProductsOptions {
  category?: string
  isBestseller?: boolean
  mealTime?: string
  search?: string
  limit?: number
}

export function useProducts(options?: UseProductsOptions) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)

    let query = supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .order('display_order', { ascending: true })

    if (options?.category)     query = query.eq('category', options.category)
    if (options?.isBestseller) query = query.eq('is_bestseller', true)
    if (options?.mealTime)     query = query.eq('meal_time', options.mealTime)
    if (options?.search)       query = query.ilike('name', `%${options.search}%`)
    if (options?.limit)        query = query.limit(options.limit)

    const { data, error: err } = await query
    if (err) setError(err.message)
    else setProducts((data as Product[]) ?? [])
    setLoading(false)
  }, [options?.category, options?.isBestseller, options?.mealTime, options?.search, options?.limit])

  useEffect(() => { load() }, [load])

  return { products, loading, error, reload: load }
}

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    let cancelled = false

    async function fetch() {
      setLoading(true)
      setError(null)
      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .eq('active', true)
        .single()

      if (!cancelled) {
        if (err) setError(err.message)
        else setProduct(data as Product)
        setLoading(false)
      }
    }
    fetch()
    return () => { cancelled = true }
  }, [slug])

  return { product, loading, error }
}

// Admin: fetch all products including inactive
export function useAdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error: err } = await supabase
      .from('products')
      .select('*')
      .order('display_order', { ascending: true })
    if (err) setError(err.message)
    else setProducts((data as Product[]) ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  return { products, loading, error, reload: load }
}

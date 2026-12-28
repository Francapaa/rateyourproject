import { createClient } from '@/lib/supabase/server'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

interface ApiEnvelope<T> {
  success: boolean
  data: T
  error?: string
}

export async function fetchFromApiServer<T>(path: string): Promise<T | null> {
  try {
    const supabase = await createClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const token = session?.access_token
    if (!token) return null

    const response = await fetch(`${API_URL}${path}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })
    if (!response.ok) return null

    const json = (await response.json()) as ApiEnvelope<T>
    if (!json.success) return null
    return json.data
  } catch {
    return null
  }
}

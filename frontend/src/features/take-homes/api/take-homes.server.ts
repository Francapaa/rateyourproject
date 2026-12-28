import { fetchFromApiServer } from '@/lib/api-server'
import type { TakeHomeEvaluation } from '../types/take-home.types'

export async function getTakeHomes(): Promise<TakeHomeEvaluation[]> {
  const data = await fetchFromApiServer<TakeHomeEvaluation[]>('/api/take-homes')
  return data ?? []
}

export async function getTakeHome(id: string): Promise<TakeHomeEvaluation | null> {
  return fetchFromApiServer<TakeHomeEvaluation>(`/api/take-homes/${id}`)
}

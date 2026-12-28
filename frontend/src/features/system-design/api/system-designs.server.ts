import { fetchFromApiServer } from '@/lib/api-server'
import type { SystemDesignEvaluation } from '../types/system-design.types'

export async function getSystemDesigns(): Promise<SystemDesignEvaluation[]> {
  const data = await fetchFromApiServer<SystemDesignEvaluation[]>('/api/system-design')
  return data ?? []
}

export async function getSystemDesign(id: string): Promise<SystemDesignEvaluation | null> {
  return fetchFromApiServer<SystemDesignEvaluation>(`/api/system-design/${id}`)
}

import { fetchFromApiServer } from '@/lib/api-server'
import type { AnalysisResult } from '@/types/analysis'

export async function getProjects(): Promise<AnalysisResult[]> {
  const data = await fetchFromApiServer<AnalysisResult[]>('/api/analysis')
  return data ?? []
}

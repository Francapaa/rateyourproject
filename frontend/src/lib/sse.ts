export interface SSEEvent {
  event: string
  data: unknown
}

export async function readSSE(
  response: Response,
  onEvent: (event: SSEEvent) => boolean | void
): Promise<boolean> {
  const reader = response.body?.getReader()
  if (!reader) return false

  const decoder = new TextDecoder()
  let buffer = ''
  let currentEvent = ''
  let stopped = false

  while (!stopped) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const rawLine of lines) {
      const line = rawLine.trimEnd()
      if (!line.trim()) {
        currentEvent = ''
        continue
      }
      if (line.startsWith('event: ')) {
        currentEvent = line.slice(7).trim()
        continue
      }
      if (line.startsWith('data: ')) {
        try {
          const data: unknown = JSON.parse(line.slice(6))
          stopped = Boolean(onEvent({ event: currentEvent, data }))
          if (stopped) break
        } catch {
          continue
        }
      }
    }
  }

  if (stopped) await reader.cancel()
  return stopped
}

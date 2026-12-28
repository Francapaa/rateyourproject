import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { NewProjectButton } from './NewProjectButton'

const push = vi.fn()
const fetchFromApi = vi.fn()

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}))

vi.mock('@/lib/api', () => ({
  fetchFromApi: (...args: unknown[]) => fetchFromApi(...args),
}))

describe('NewProjectButton', () => {
  beforeEach(() => {
    push.mockReset()
    fetchFromApi.mockReset()
  })

  afterEach(() => {
    cleanup()
  })

  it('opens the chat for the created conversation', async () => {
    fetchFromApi.mockResolvedValue({ id: 'conversation-1' })
    render(<NewProjectButton />)

    await userEvent.click(screen.getByRole('button', { name: /new project review/i }))

    expect(fetchFromApi).toHaveBeenCalledWith('/api/conversations', {
      method: 'POST',
      credentials: 'include',
    })
    expect(push).toHaveBeenCalledWith('/chat/conversation-1')
  })

  it('shows the API error when a review cannot be started', async () => {
    fetchFromApi.mockRejectedValue(new Error('You have reached the limit of 2 project reviews.'))
    render(<NewProjectButton />)

    await userEvent.click(screen.getByRole('button', { name: /new project review/i }))

    expect((await screen.findByRole('alert')).textContent).toMatch(/limit of 2 project reviews/i)
    expect(push).not.toHaveBeenCalled()
  })
})

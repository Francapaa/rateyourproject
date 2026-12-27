'use client'

import { useState, type FormEvent } from 'react'
import { FileUpload } from './FileUpload'

interface ProjectSourceFormProps {
  disabled: boolean
  onSubmit: (source: File | string) => void
}

export function ProjectSourceForm({ disabled, onSubmit }: ProjectSourceFormProps) {
  const [source, setSource] = useState<'github' | 'zip'>('github')
  const [repository, setRepository] = useState('')
  const [error, setError] = useState('')

  function submitGitHub(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const url = repository.trim()
    if (!/^https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100}\/?$/.test(url)) {
      setError('Enter a GitHub repository URL like https://github.com/owner/repository.')
      return
    }
    setError('')
    onSubmit(url)
  }

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Project source" className="flex w-fit gap-1 rounded-xl border border-surface-700 p-1">
        {(['github', 'zip'] as const).map((option) => (
          <button
            key={option}
            type="button"
            disabled={disabled}
            aria-pressed={source === option}
            onClick={() => setSource(option)}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-muted-light aria-pressed:bg-accent aria-pressed:text-surface-950 focus-visible:outline-accent disabled:opacity-50"
          >
            {option === 'github' ? 'GitHub link' : 'Upload ZIP'}
          </button>
        ))}
      </div>
      {source === 'zip' ? (
        <FileUpload onFileSelect={onSubmit} disabled={disabled} />
      ) : (
        <form onSubmit={submitGitHub} className="space-y-2">
          <label htmlFor="github-repository" className="block text-sm font-semibold text-white">
            Public GitHub repository
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="github-repository"
              type="url"
              required
              disabled={disabled}
              value={repository}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'github-repository-error' : 'github-repository-help'}
              onChange={(event) => { setRepository(event.target.value); setError('') }}
              placeholder="https://github.com/owner/repository"
              className="min-w-0 flex-1 rounded-xl border border-surface-700 bg-surface-900 px-4 py-3 text-sm text-white placeholder:text-muted focus-visible:outline-accent"
            />
            <button type="submit" disabled={disabled} className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-surface-950 focus-visible:outline-white disabled:opacity-50">
              Evaluate repository
            </button>
          </div>
          {error && <p id="github-repository-error" role="alert" className="text-sm text-red-400">{error}</p>}
          <p id="github-repository-help" className="text-xs text-muted-light">We evaluate the default branch. ZIP limit is 100 MB.</p>
        </form>
      )}
    </div>
  )
}

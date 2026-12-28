'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ProgressPanel } from '@/components/ui/ProgressPanel'
import { UploadDropzone } from './UploadDropzone'
import { useTakeHomeEvaluation } from '../hooks/use-take-home-evaluation'
import { MAX_TEXT_FILE_BYTES, MAX_ZIP_FILE_BYTES } from '../constants/take-home.constants'

interface TakeHomeUploaderProps {
  defaultRole: string
  defaultSeniority: string
}

const GITHUB_URL_PATTERN = /^https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100}\/?$/

function isTextFile(name: string) {
  return /\.(md|markdown|txt)$/i.test(name)
}

function isZipFile(name: string) {
  return /\.zip$/i.test(name)
}

function validateAssignment(file: File): string | null {
  if (!isTextFile(file.name)) return 'The assignment must be a .md or .txt file.'
  if (file.size > MAX_TEXT_FILE_BYTES) return 'The assignment must be 256 KB or smaller.'
  return null
}

function validateSolution(file: File): string | null {
  if (isZipFile(file.name)) {
    if (file.size > MAX_ZIP_FILE_BYTES) return 'The solution ZIP must be 100 MB or smaller.'
    return null
  }
  if (!isTextFile(file.name)) return 'Upload the solution as .md, .txt, or .zip.'
  if (file.size > MAX_TEXT_FILE_BYTES) return 'Text solutions must be 256 KB or smaller.'
  return null
}

const REVIEW_INCLUDES = [
  'Score across 6 tech-lead dimensions',
  'Concrete strengths and missing pieces',
  'Prioritized feedback with next actions',
  'Follow-up interview questions',
]

export function TakeHomeUploader({ defaultRole, defaultSeniority }: TakeHomeUploaderProps) {
  const router = useRouter()
  const { progress, message, error: evaluationError, isLoading, submit } = useTakeHomeEvaluation()
  const [title, setTitle] = useState('')
  const [assignmentFile, setAssignmentFile] = useState<File | null>(null)
  const [solutionMode, setSolutionMode] = useState<'file' | 'github'>('file')
  const [solutionFile, setSolutionFile] = useState<File | null>(null)
  const [githubUrl, setGithubUrl] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  function handleAssignment(file: File) {
    const error = validateAssignment(file)
    if (error) {
      setFormError(error)
      return
    }
    setFormError(null)
    setAssignmentFile(file)
  }

  function handleSolution(file: File) {
    const error = validateSolution(file)
    if (error) {
      setFormError(error)
      return
    }
    setFormError(null)
    setSolutionFile(file)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!assignmentFile) {
      setFormError('Upload the take-home assignment first.')
      return
    }
    if (solutionMode === 'file' && !solutionFile) {
      setFormError('Upload your solution file or switch to a GitHub link.')
      return
    }
    if (solutionMode === 'github' && !GITHUB_URL_PATTERN.test(githubUrl.trim())) {
      setFormError('Enter a GitHub repository URL like https://github.com/owner/repository.')
      return
    }
    setFormError(null)
    const result = await submit({
      title,
      assignmentFile,
      solutionFile: solutionMode === 'file' ? solutionFile ?? undefined : undefined,
      githubUrl: solutionMode === 'github' ? githubUrl.trim() : undefined,
    })
    if (result) router.push(`/take-homes/${result.id}`)
  }

  const shownError = formError ?? evaluationError

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-5">
        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl md:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-display text-xs font-bold text-accent">01</span>
            <h2 className="font-display text-lg font-semibold text-white">The assignment</h2>
          </div>
          <label htmlFor="take-home-title" className="mb-2 block text-sm font-medium text-muted-light">
            Review title <span className="text-muted">(optional)</span>
          </label>
          <input
            id="take-home-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isLoading}
            maxLength={120}
            placeholder="e.g. Orders API take-home"
            className="mb-5 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted transition-colors duration-300 focus:border-accent/50 focus-visible:outline-none disabled:opacity-50"
          />
          <UploadDropzone
            id="take-home-assignment"
            accept=".md,.markdown,.txt"
            file={assignmentFile}
            onFile={handleAssignment}
            onClear={() => setAssignmentFile(null)}
            disabled={isLoading}
            prompt="Drop the assignment .md here"
            hint="or click to browse — .md or .txt up to 256 KB"
          />
        </section>

        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl [animation-delay:80ms] md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-display text-xs font-bold text-accent">02</span>
              <h2 className="font-display text-lg font-semibold text-white">Your solution</h2>
            </div>
            <div role="group" aria-label="Solution source" className="flex rounded-xl border border-white/[0.08] bg-white/[0.02] p-1">
              {(['file', 'github'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  disabled={isLoading}
                  aria-pressed={solutionMode === mode}
                  onClick={() => {
                    setSolutionMode(mode)
                    setFormError(null)
                  }}
                  className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-muted-light transition-all duration-300 ease-spring aria-pressed:bg-accent aria-pressed:text-surface-950 disabled:opacity-50"
                >
                  {mode === 'file' ? 'Upload files' : 'GitHub link'}
                </button>
              ))}
            </div>
          </div>

          {solutionMode === 'file' ? (
            <UploadDropzone
              id="take-home-solution"
              accept=".md,.markdown,.txt,.zip"
              file={solutionFile}
              onFile={handleSolution}
              onClear={() => setSolutionFile(null)}
              disabled={isLoading}
              prompt="Drop your solution here"
              hint=".md, .txt, or a project .zip up to 100 MB"
            />
          ) : (
            <div className="animate-fade-in">
              <label htmlFor="take-home-github" className="mb-2 block text-sm font-medium text-muted-light">
                Public GitHub repository
              </label>
              <input
                id="take-home-github"
                type="url"
                value={githubUrl}
                onChange={(event) => {
                  setGithubUrl(event.target.value)
                  setFormError(null)
                }}
                disabled={isLoading}
                placeholder="https://github.com/owner/repository"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted transition-colors duration-300 focus:border-accent/50 focus-visible:outline-none disabled:opacity-50"
              />
              <p className="mt-2 text-xs text-muted-light">We evaluate the default branch of the repository.</p>
            </div>
          )}
        </section>

        {isLoading && <ProgressPanel progress={progress} message={message} title="Reviewing your take-home" />}

        {shownError && !isLoading && (
          <p role="alert" className="animate-fade-in rounded-2xl border border-rose-400/25 bg-rose-400/[0.08] px-4 py-3 text-sm text-rose-300">
            {shownError}
          </p>
        )}
      </div>

      <aside className="animate-rise lg:sticky lg:top-24 lg:self-start [animation-delay:160ms]">
        <div className="rounded-3xl border border-white/[0.08] bg-surface-900/70 p-5 shadow-card backdrop-blur-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Tech lead review</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-white">What you&apos;ll get</h3>
          <ul className="mt-5 space-y-3">
            {REVIEW_INCLUDES.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-snug text-muted-light">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5 text-[11px] text-muted-light">
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{defaultRole.replace('-', ' ')}</span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{defaultSeniority.replace('-', ' ')}</span>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isLoading ? 'Reviewing…' : 'Review take-home'}
            {!isLoading && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            )}
          </button>
          <p className="mt-3 text-center text-[11px] text-muted">Up to 2 take-home reviews per account.</p>
        </div>
      </aside>
    </form>
  )
}

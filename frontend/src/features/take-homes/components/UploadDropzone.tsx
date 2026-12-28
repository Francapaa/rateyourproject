'use client'

import { useRef, useState, type DragEvent } from 'react'

interface UploadDropzoneProps {
  id: string
  accept: string
  file: File | null
  onFile: (file: File) => void
  onClear: () => void
  disabled?: boolean
  prompt: string
  hint: string
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function UploadDropzone({ id, accept, file, onFile, onClear, disabled, prompt, hint }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    if (disabled) return
    const dropped = event.dataTransfer.files?.[0]
    if (dropped) onFile(dropped)
  }

  if (file) {
    return (
      <div className="animate-scale-in flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent/[0.06] px-4 py-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5 text-accent">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{file.name}</p>
          <p className="text-xs text-muted-light">{formatFileSize(file.size)}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClear()
            if (inputRef.current) inputRef.current.value = ''
          }}
          disabled={disabled}
          className="rounded-lg p-2 text-muted transition-colors duration-300 hover:bg-white/5 hover:text-white focus-visible:outline-accent disabled:opacity-40"
          aria-label={`Remove ${file.name}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault()
        if (!disabled) setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`group relative rounded-2xl border border-dashed px-5 py-7 text-center transition-all duration-500 ease-spring ${
        isDragging ? 'scale-[1.01] border-accent/60 bg-accent/[0.08]' : 'border-white/[0.12] bg-white/[0.02] hover:border-accent/40 hover:bg-white/[0.04]'
      } ${disabled ? 'opacity-50' : ''}`}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          const selected = event.target.files?.[0]
          if (selected) onFile(selected)
        }}
      />
      <label htmlFor={id} className="cursor-pointer">
        <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-muted-light transition-all duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </span>
        <span className="block text-sm font-semibold text-white">{prompt}</span>
        <span className="mt-1 block text-xs text-muted-light">{hint}</span>
      </label>
    </div>
  )
}

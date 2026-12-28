export const TAKE_HOME_LIMIT = 2

export const TAKE_HOME_DIMENSIONS = [
  { key: 'problem_understanding', label: 'Problem understanding' },
  { key: 'solution_quality', label: 'Solution quality' },
  { key: 'code_quality', label: 'Code quality' },
  { key: 'testing', label: 'Testing' },
  { key: 'communication', label: 'Communication' },
  { key: 'tradeoffs', label: 'Tradeoffs' },
] as const

export const MAX_TEXT_FILE_BYTES = 256 * 1024
export const MAX_ZIP_FILE_BYTES = 100 * 1024 * 1024

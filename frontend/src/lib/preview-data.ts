import type { AnalysisResult } from '@/types/analysis'
import type { ProfileData } from '@/types/profile'
import type { TakeHomeEvaluation } from '@/features/take-homes'
import type { SystemDesignEvaluation } from '@/features/system-design'

export const mockProfile: ProfileData = {
  id: 'preview-user',
  email: 'alex@rateyourproject.local',
  name: 'Alex Rivera',
  avatar_url: null,
  role: 'backend',
  seniority: 'senior',
  is_premium: false,
}

export const mockProjects: AnalysisResult[] = [
  {
    id: 'project-1',
    conversation_id: 'conversation-preview',
    filename: 'alex/orders-api',
    title: 'Orders API platform',
    dimensions: {
      architecture: 88,
      code_quality: 84,
      maintainability: 82,
      testing: 76,
      documentation: 90,
      product_idea: 78,
    },
    improvements: [
      'Add contract tests for the webhook retries.',
      'Document idempotency keys for the payments endpoint.',
    ],
    created_at: '2026-12-22T14:20:00Z',
  },
]

export const mockTakeHome: TakeHomeEvaluation = {
  id: 'takehome-preview',
  title: 'Orders API take-home',
  assignment_name: 'backend-takehome.md',
  solution_name: 'solution.zip',
  role: 'backend',
  seniority: 'senior',
  verdict: 'hire',
  score: 78,
  dimensions: {
    problem_understanding: 86,
    solution_quality: 80,
    code_quality: 78,
    testing: 62,
    communication: 84,
    tradeoffs: 76,
  },
  summary:
    'You understood the core requirements and delivered a clean, working API with sensible boundaries. The main gaps are around failure handling, test depth, and explaining why you chose the current persistence model.',
  strengths: [
    'Clear separation between HTTP handlers, domain logic, and persistence.',
    'Idempotency handled for duplicate order creation requests.',
    'Error responses are consistent and easy to consume from the client.',
  ],
  gaps: [
    'No integration tests for concurrent order updates.',
    'Retry strategy for the payment webhook is not described or implemented.',
    'The README explains how to run the app but not the main design decisions.',
  ],
  feedback: [
    {
      severity: 'high',
      title: 'Testing is the biggest interview risk',
      detail:
        'The only tests cover happy-path handler validation. An interviewer will probe what happens when two requests update the same order or when the queue is unavailable.',
      suggestion:
        'Add integration tests against a real Postgres container for concurrent updates, webhook retries, and failure states.',
    },
    {
      severity: 'medium',
      title: 'Make failure handling explicit',
      detail:
        'Webhook processing currently assumes the downstream call succeeds. There is no retry budget, dead-letter path, or idempotency note.',
      suggestion:
        'Introduce a retry policy with exponential backoff, store failed deliveries, and document the recovery flow in the README.',
    },
    {
      severity: 'medium',
      title: 'Explain the tradeoffs you made',
      detail:
        'The solution uses a single relational store but never discusses read scaling, locking, or why a queue was not needed for this scope.',
      suggestion:
        'Add a short “Design decisions” section with the alternatives you considered and what would change at 10x traffic.',
    },
    {
      severity: 'low',
      title: 'Tighten the API documentation',
      detail:
        'The OpenAPI file misses error union types and the pagination contract for order listings.',
      suggestion: 'Document error responses, pagination, and example payloads for each endpoint.',
    },
  ],
  follow_up_questions: [
    'How would you prevent double charges if the payment provider sends the same webhook twice?',
    'Where would you add caching for order reads, and what invalidation strategy would you use?',
    'What changes first if order volume grows by 20x?',
    'How would you test a race condition between two concurrent status updates?',
  ],
  next_steps: [
    'Add integration tests for concurrency and webhook retries.',
    'Write a short design-decisions section in the README.',
    'Add structured logs and correlation IDs to the order flow.',
  ],
  created_at: '2026-12-24T11:05:00Z',
}

export const mockDesign: SystemDesignEvaluation = {
  id: 'design-preview',
  title: 'URL shortener',
  brief:
    'Design a URL shortener like bit.ly. Support 100M new links per month, 10K redirects per second at peak, click analytics, custom aliases, and link expiration.',
  role: 'backend',
  seniority: 'senior',
  verdict: 'strong_hire',
  score: 86,
  dimensions: {
    requirements: 88,
    scalability: 84,
    reliability: 82,
    data_modeling: 86,
    tradeoffs: 90,
    communication: 84,
  },
  summary:
    'Strong end-to-end design with a clear read/write split and a sensible caching strategy. The diagram covers the hot path well; reliability details like cache stampedes and analytics backpressure are the next things to deepen.',
  covered: [
    'Clear separation between write path and redirect hot path.',
    'Cache-aside layer in front of the key-value store for fast redirects.',
    'Async click analytics pipeline keeps redirects off the critical path.',
    'Custom aliases and expiration are both represented in the data model.',
  ],
  gaps: [
    'No mention of how short-code collisions are handled on writes.',
    'Cache invalidation and stampede protection are not shown.',
    'Analytics queue has no dead-letter or backpressure strategy in the diagram.',
  ],
  feedback: [
    {
      severity: 'high',
      title: 'Show how short codes stay unique',
      detail:
        'The write path goes straight from the API to the store but does not explain whether codes are generated via a counter, random with retry, or a pre-generated pool.',
      suggestion:
        'Add a code-generator component and note the collision handling strategy in the diagram or a text note.',
    },
    {
      severity: 'medium',
      title: 'Add cache failure behavior',
      detail:
        'A hot key expiring could stampede the database. The diagram shows the cache but not how it recovers.',
      suggestion: 'Note request coalescing or probabilistic early expiration next to the cache node.',
    },
    {
      severity: 'low',
      title: 'Clarify the analytics contract',
      detail:
        'Click events are sent to a queue, but it is unclear what happens if consumers lag or a message fails.',
      suggestion: 'Add a dead-letter queue and retention notes to the analytics pipeline.',
    },
  ],
  follow_up_questions: [
    'How would you generate unique short codes at 100M writes per month without a single bottleneck?',
    'What would happen to redirect latency if the cache layer went down?',
    'How would you handle a hot link receiving 1M requests per second?',
    'Describe how expiration works without a costly scan of the entire table.',
  ],
  next_steps: [
    'Add a collision-safe code generator to the diagram.',
    'Sketch cache invalidation and stampede protection.',
    'Practice explaining the write path in under two minutes.',
  ],
  created_at: '2026-12-26T09:40:00Z',
}

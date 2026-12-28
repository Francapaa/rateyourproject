import { ROLES } from '@/const/roles'
import { JsonLd } from '@/components/seo/JsonLd'

const FAQS = [
  {
    question: 'What is RateYourProject?',
    answer:
      'RateYourProject is an AI-powered career prep workspace for developers. Evaluate your projects, get take-home assignments reviewed like a tech lead, practice system design in Excalidraw, and track your interview readiness from one dashboard.',
  },
  {
    question: 'How does the project evaluation work?',
    answer:
      'Choose your role and seniority, paste a public GitHub repository link or upload a ZIP, and get a hexagonal score chart across 6 dimensions with concrete recommendations. You can download the result as a shareable PNG.',
  },
  {
    question: 'What are the 6 project evaluation dimensions?',
    answer:
      'The project review analyzes Architecture (structure and design patterns), Code Quality (readability and consistency), Testing (coverage and test quality), Documentation (README and technical decisions), Maintainability (how easy the project is to evolve), and Product Idea (the problem it solves and how it stands out).',
  },
  {
    question: 'How do take-home reviews work?',
    answer:
      'Upload the assignment brief as a .md or .txt file and your solution as Markdown, text, a ZIP project, or a public GitHub repository. RateYourProject reviews it like a tech lead and returns a verdict, score across six dimensions, strengths, gaps, prioritized feedback, follow-up interview questions, and next steps.',
  },
  {
    question: 'How does system design practice work?',
    answer:
      'Pick a prompt such as a URL shortener or real-time chat, or write your own brief. Draw the architecture on the Excalidraw canvas, submit it, and get interviewer-style feedback on requirements, scalability, reliability, data modeling, tradeoffs, and communication — plus follow-up questions to practice.',
  },
  {
    question: 'What is interview readiness?',
    answer:
      'Your dashboard combines your project, take-home, and system design scores with profile calibration and practice coverage into a single readiness score. It also recommends the next review to run so you know what to work on next.',
  },
  {
    question: 'Which roles can I get evaluated in?',
    answer:
      `RateYourProject supports ${ROLES.map(({ title }) => title).join(', ')}. Project reviews, take-home reviews, and system design feedback are all calibrated to the role you choose.`,
  },
  {
    question: 'What seniority levels are supported?',
    answer:
      '4 seniority levels are supported: Junior (0-2 years), Mid-Level (2-5 years), Senior (5-8 years) and Staff (8+ years). Every review adapts its expectations to your level.',
  },
  {
    question: 'Is RateYourProject free to use?',
    answer:
      'Yes. RateYourProject is free to start. Sign in with Google and use project reviews, take-home reviews, and system design practice at no cost. Each track currently includes up to 2 reviews per account.',
  },
  {
    question: 'How do I submit a project?',
    answer:
      'Paste a public GitHub repository link to evaluate its default branch, or upload a ZIP file up to 100 MB. Include a README to explain the project and its technical decisions.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export function FAQSection() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <section id="faq" className="relative py-24 md:py-32 bg-surface-950">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-xs text-accent font-body tracking-[0.2em] uppercase">
              FAQ
            </span>
            <h2 className="mt-4 font-display font-light text-3xl md:text-4xl lg:text-5xl tracking-tight text-balance">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about projects, take-homes, system design,
              and how RateYourProject evaluates your work.
            </p>
          </div>

          <div className="divide-y divide-surface-700/30 rounded-2xl bg-surface-900 border border-surface-700/50 overflow-hidden">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group px-6 md:px-8">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 list-none select-none marker:hidden font-display font-normal text-base md:text-lg text-white transition-colors hover:text-accent">
                  {faq.question}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-5 h-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                  >
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="pb-6 text-sm md:text-base text-muted-light leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
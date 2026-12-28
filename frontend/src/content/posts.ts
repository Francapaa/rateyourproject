export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }

export interface PostSection {
  heading: string
  blocks: PostBlock[]
}

export interface Post {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  tags: string[]
  sections: PostSection[]
}

export const POSTS: Post[] = [
  {
    slug: 'what-is-hireability',
    title: 'What is hireability and how do you improve it?',
    description:
      'Hireability measures how ready your skills and your code are for the job market. Learn what it really means, the 6 dimensions that define it, and how to improve yours before your next technical interview.',
    publishedAt: '2026-08-12',
    updatedAt: '2026-08-12',
    tags: ['hireability', 'career', 'technical interview'],
    sections: [
      {
        heading: 'What is hireability?',
        blocks: [
          {
            type: 'p',
            text: 'Hireability is how ready your skills, experience and — most importantly — your code are for the job market. It is not about how many years you have worked. It is about how clearly your projects prove you can solve the problems a company needs solved.',
          },
          {
            type: 'quote',
            text: 'A developer with two strong public projects is often more hireable than one with eight years of experience and no code you can see.',
          },
          {
            type: 'p',
            text: 'Recruiters and hiring managers cannot watch you work. They can, however, open your GitHub, read your README, and skim your architecture. That code is your real resume, and hireability is a measure of how strong that resume is.',
          },
        ],
      },
      {
        heading: 'What does hireable mean for a developer?',
        blocks: [
          {
            type: 'p',
            text: 'A hireable developer is not the one who knows every framework. It is the one who demonstrates, through their work, the skills a specific role requires. For a Frontend role that might be component design and state management. For a Backend role, API design and database modeling.',
          },
          {
            type: 'list',
            items: [
              'You follow the conventions of your stack instead of fighting them',
              'Your project tells a story: README, architecture decisions and setup instructions',
              'Tests exist and actually cover the behavior that matters',
              'Your code reads like it was written for other humans, not just for a computer',
            ],
          },
        ],
      },
      {
        heading: 'The 6 dimensions of a hireable project',
        blocks: [
          {
            type: 'p',
            text: 'When companies evaluate a candidate project, they consistently analyze the same six areas. If you know them, you can audit yourself against them before anyone else does.',
          },
          {
            type: 'list',
            items: [
              'Architecture — structure, separation of concerns and scalability',
              'Code Quality — readability, naming and consistency',
              'Testing — coverage, test types and case quality',
              'Documentation — README clarity, API docs and decisions',
              'Deploy — CI/CD, environment configuration and production readiness',
              'Best Practices — security, performance and accessibility',
            ],
          },
          {
            type: 'p',
            text: 'This is exactly the model RateYourProject uses to evaluate projects automatically when you upload a .ZIP file.',
          },
        ],
      },
      {
        heading: 'How to measure your own hireability',
        blocks: [
          {
            type: 'p',
            text: 'You can get a rough score in an afternoon. Open one of your best projects and ask yourself a question per dimension. Does the folder structure make the purpose of each module obvious? Is there a README that a stranger could follow? Have you written a single test? Could another engineer deploy this without asking you questions?',
          },
          {
            type: 'p',
            text: 'Each honest "no" is one improvement point. If you want a complete, structured evaluation across all six dimensions at once, you can also upload your project to RateYourProject and receive a hexagonal score chart automatically.',
          },
        ],
      },
      {
        heading: 'How to improve your hireability',
        blocks: [
          {
            type: 'list',
            items: [
              'Write the README first: title, description, setup steps, and one architecture note',
              'Pick a real problem and solve it end to end, instead of a generic todo app',
              'Add at least one test per meaningful behavior in your main module',
              'Configure CI/CD so the "deploy" dimension stops being a weak signal',
              'Document the decisions you made and why — that is what seniority looks like',
            ],
          },
          {
            type: 'p',
            text: 'Improving one of the six dimensions changes your overall profile, but improving all of them is what turns a "shows effort" project into a "clearly hireable" one.',
          },
        ],
      },
    ],
  },
  {
    slug: 'how-to-evaluate-your-project',
    title: 'How to evaluate your project before a technical interview',
    description:
      'A step-by-step guide to audit your code the way hiring teams do: architecture, code quality, testing, documentation, deploy and best practices. Run this checklist in an afternoon.',
    publishedAt: '2026-08-12',
    updatedAt: '2026-08-12',
    tags: ['code review', 'technical interview', 'portfolio'],
    sections: [
      {
        heading: 'Why evaluate your project before the interview',
        blocks: [
          {
            type: 'p',
            text: 'In a technical interview, your project is your strongest asset and your weakest point at the same time. It is the only piece of your work the interviewer can examine critically before you even speak. Evaluating it beforehand turns a weakness you know nothing about into a list of concrete fixes.',
          },
          {
            type: 'quote',
            text: 'The goal is never perfect code. The goal is knowing exactly where your project stands so you can explain it, improve it, or honestly discuss its trade-offs.',
          },
        ],
      },
      {
        heading: 'How the evaluation works',
        blocks: [
          {
            type: 'p',
            text: 'A complete evaluation has three steps. First, define the profile against which you are being measured: your role (Frontend, Backend, Fullstack or Infrastructure) and your seniority (Junior to Staff). Second, gather the code that represents you. Third, audit it across the six dimensions.',
          },
          {
            type: 'list',
            items: [
              'Step 1 — choose your role and seniority so the evaluation is fair',
              'Step 2 — upload or prepare your project, including the README and architecture notes',
              'Step 3 — score each dimension and collect concrete recommendations',
            ],
          },
        ],
      },
      {
        heading: 'What each dimension actually checks',
        blocks: [
          {
            type: 'h3',
            text: 'Architecture',
          },
          {
            type: 'list',
            items: [
              'Is the folder structure obvious without a guide?',
              'Are concerns separated (UI, business logic, data access)?',
              'Would the structure survive a doubling in size?',
            ],
          },
          {
            type: 'h3',
            text: 'Code quality',
          },
          {
            type: 'list',
            items: [
              'Are names descriptive and consistent?',
              'Do functions do one thing?',
              'Would a teammate understand it in a 15-minute read?',
            ],
          },
          {
            type: 'h3',
            text: 'Testing',
          },
          {
            type: 'list',
            items: [
              'Does the critical behavior have tests?',
              'Do tests assert behavior, not implementation trivia?',
              'Is the coverage realistic and not purely vanity metrics?',
            ],
          },
          {
            type: 'h3',
            text: 'Documentation, deploy and best practices',
          },
          {
            type: 'list',
            items: [
              'Documentation: does the README explain setup, usage and decisions?',
              'Deploy: is there CI/CD, environment config and a production story?',
              'Best practices: security, performance and accessibility basics covered?',
            ],
          },
        ],
      },
      {
        heading: 'Common mistakes that lower your score',
        blocks: [
          {
            type: 'list',
            items: [
              'No README, forcing the interviewer to reverse-engineer everything',
              'One giant folder with every file at the same level',
              'Commits that mix features, fixes and "misc changes"',
              'Secrets committed to the repository',
              'A .gitignore that includes node_modules or build artifacts',
            ],
          },
          {
            type: 'p',
            text: 'Most of these are easy to fix once you know they exist, which is precisely why an automated evaluation is useful: it does not judge you, it lists what to improve.',
          },
        ],
      },
      {
        heading: 'Start with an automated evaluation',
        blocks: [
          {
            type: 'p',
            text: 'If you want a structured start, upload your project to RateYourProject. You choose role and seniority, the analysis runs across the six dimensions, and you get a hexagonal chart plus recommendations you can act on before the interview.',
          },
        ],
      },
    ],
  },
  {
    slug: 'what-companies-look-for-in-your-code',
    title: 'Code review: what companies really look for in your GitHub',
    description:
      'Hiring teams review your public repositories before they ever interview you. Learn the signals they scan for in the first minutes and how to make your portfolio pass the review.',
    publishedAt: '2026-08-12',
    updatedAt: '2026-08-12',
    tags: ['code review', 'github', 'recruiting'],
    sections: [
      {
        heading: 'The 30-second first impression',
        blocks: [
          {
            type: 'p',
            text: 'The first thing anyone reviews in your GitHub is the repository landing page: your README, your folder structure and your commit history. In roughly 30 seconds a reviewer decides whether your project feels serious. If the README is missing or generic, the review rarely recovers.',
          },
          {
            type: 'quote',
            text: 'A README that explains what the project does, how to run it, and the decisions behind it is the single highest-leverage file in a portfolio.',
          },
        ],
      },
      {
        heading: 'What hiring teams scan for',
        blocks: [
          {
            type: 'list',
            items: [
              'A clear, specific README that a stranger could follow',
              'A logical folder structure that matches the stack\'s conventions',
              'Meaningful commit messages that tell a story',
              'Tests that run and cover real behavior',
              'A deploy story: CI config, environment handling, documentation of release',
              'No obvious security red flags like committed secrets',
            ],
          },
        ],
      },
      {
        heading: 'The signals that separate you from other candidates',
        blocks: [
          {
            type: 'p',
            text: 'Most portfolios are fine. The ones that stand out show deliberate decisions: a documented trade-off, a typed interface used consistently, a test that catches a subtle bug. These are signals of seniority because they prove judgment, not just syntax.',
          },
          {
            type: 'list',
            items: [
              'Architecture decisions written down (why did you choose this pattern?)',
              'A growing test suite that protects the main flow',
              'Automated checks configured so the project can be deployed by anyone',
              'Accessibility and performance work that comes from care, not from a checklist',
            ],
          },
        ],
      },
      {
        heading: 'Red flags that hurt you',
        blocks: [
          {
            type: 'list',
            items: [
              'No tests anywhere, especially for a full project',
              'A single commit containing the entire application',
              'Hardcoded credentials in source files',
              'Deprecated dependencies with no upgrade path',
              'Code that ignores the stack\'s conventions (the classic "JavaScript in a Go project style")',
            ],
          },
          {
            type: 'p',
            text: 'None of these are fatal on their own. Together, they suggest a project built under pressure and never revisited — which is exactly what you do not want to communicate before an interview.',
          },
        ],
      },
      {
        heading: 'How RateYourProject mirrors hiring-team review',
        blocks: [
          {
            type: 'p',
            text: 'RateYourProject automates this exact review. Upload your project, choose your role and seniority, and the analysis evaluates architecture, code quality, testing, documentation, deploy and best practices — the same dimensions a senior engineer mentally checks when they open your repository.',
          },
        ],
      },
    ],
  },
  {
    slug: 'six-dimensions-hireable-project',
    title: 'The 6 dimensions of a hireable project, explained',
    description:
      'Architecture, code quality, testing, documentation, deploy and best practices. What each dimension evaluates, why it matters to hiring teams, and how to score well in all six.',
    publishedAt: '2026-08-12',
    updatedAt: '2026-08-12',
    tags: ['hireability', 'code quality', 'architecture'],
    sections: [
      {
        heading: 'A hireable project, dimension by dimension',
        blocks: [
          {
            type: 'table',
            headers: ['Dimension', 'What it evaluates', 'How to score well'],
            rows: [
              ['Architecture', 'Structure, separation of concerns, patterns, scalability', 'Organize by domain or feature, not by file type'],
              ['Code Quality', 'Readability, naming, complexity, consistency', 'Small functions, descriptive names, consistent style'],
              ['Testing', 'Coverage, test types, case quality', 'Test behavior that matters, not implementation detail'],
              ['Documentation', 'README, API docs, decisions, guides', 'Explain what, how, and why in plain language'],
              ['Deploy', 'CI/CD, configuration, monitoring, strategy', 'Automate the pipeline and document the release flow'],
              ['Best Practices', 'Security, performance, accessibility, errors', 'Apply the basics deliberately and consistently'],
            ],
          },
          {
            type: 'p',
            text: 'A project can be technically advanced and still score low, because scoring is about how the code communicates readiness. Each dimension is a different professional signal.',
          },
        ],
      },
      {
        heading: 'Architecture: structure reveals thinking',
        blocks: [
          {
            type: 'p',
            text: 'Architecture is the first thing a reviewer notices because it appears before any code is read. A clear structure says you think in systems; everything dumped in one folder says the opposite. Good architecture also survives the next feature being added.',
          },
          {
            type: 'list',
            items: [
              'Separate responsibilities between UI, logic and data access',
              'Use patterns the stack already recommends',
              'Keep the dependency direction pointing inward, not randomly',
            ],
          },
        ],
      },
      {
        heading: 'Code quality: the code reads like prose',
        blocks: [
          {
            type: 'p',
            text: 'Code quality is readability under a microscope. Hiring teams assume you can write working code; they want proof you can write code other people can maintain. Names, function size, and consistency matter far more than cleverness.',
          },
        ],
      },
      {
        heading: 'Testing: proof of understanding',
        blocks: [
          {
            type: 'p',
            text: 'Tests are the closest thing to a proof that you understand your own system. A project with no tests tells a reviewer the author never had to protect their own work. A project with good tests shows they thought about failure modes.',
          },
        ],
      },
      {
        heading: 'Documentation: you work with other humans',
        blocks: [
          {
            type: 'p',
            text: 'Documentation demonstrates empathy for whoever inherits your code — the same way you would like a codebase handed to you. A README with setup steps, and a note or two on decisions, instantly raises how senior your work looks.',
          },
        ],
      },
      {
        heading: 'Deploy: make the project real',
        blocks: [
          {
            type: 'p',
            text: 'A project that runs only on your machine is half a project. A deploy story — CI/CD, environment variables, a release process — tells a reviewer you understand production, not just local development.',
          },
        ],
      },
      {
        heading: 'Best practices: the quality bar',
        blocks: [
          {
            type: 'p',
            text: 'Security, performance and accessibility signals separate a hobby project from a professional one. Small, consistent application of these basics is usually enough to pass; large violations in any one area can sink the whole profile.',
          },
        ],
      },
      {
        heading: 'Turning weak scores into strengths',
        blocks: [
          {
            type: 'p',
            text: 'You do not need to be excellent in all six dimensions immediately. Improve the worst ones first, because the final hireability score is the shape of the whole, not the highest single number. Get your project measured, find the two weakest dimensions, and fix those.',
          },
        ],
      },
    ],
  },
  {
    slug: 'developer-job-market-2026',
    title: 'The developer job market changed in 2026. Here is what gets you hired now',
    description:
      'AI tools did not kill software hiring — they moved the bar. Entry-level roles narrowed, AI literacy spread into every job post, and interviews shifted from writing code to judging it. Here is what companies screen for now and how to prove it.',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    tags: ['job market', 'career', 'ai', 'hiring'],
    sections: [
      {
        heading: 'The market did not shrink. The entry point moved.',
        blocks: [
          {
            type: 'p',
            text: 'If you only read headlines, it looks like software hiring collapsed. The data is more specific: companies are still hiring developers, but they are far more selective about who gets hired without experience. Indeed Hiring Lab found software-development postings up almost 15% from early 2025 to mid 2026, though still roughly 27% below the pre-pandemic peak. Senior roles accounted for 71% of that increase.',
          },
          {
            type: 'p',
            text: 'The entry-level door narrowed at the same time. A 2026 Burning Glass Institute and Girls Who Code study found that the share of software-developer postings asking for two years of experience or less fell from 19.3% to 14.1% between early 2022 and early 2026, while postings asking for ten or more years rose from 10.7% to 15.9%. An MIT and Microsoft Research working paper found that companies adopting AI coding tools cut entry-level developer hiring by roughly 40% within a year.',
          },
          {
            type: 'quote',
            text: 'Employers have not quit hiring developers. They have stopped hiring people to learn on the job.',
          },
          {
            type: 'p',
            text: 'That is the real shift. The market rewards evidence that you can already operate with judgment: reading unfamiliar code, debugging, explaining trade-offs, and owning a result. You no longer get credit just for being early in your career.',
          },
        ],
      },
      {
        heading: 'AI skills became baseline, not a bonus',
        blocks: [
          {
            type: 'p',
            text: 'In 2025, knowing Cursor or Claude Code might have made you stand out. In 2026 it is increasingly part of the job description. A September 2026 analysis of 4,820 engineering job postings by Match.dev found that one in five mentioned AI coding tools, rising from 11% in the first quarter to 26% in the third quarter. About half of those postings made it a requirement.',
          },
          {
            type: 'p',
            text: 'The same pattern holds across the wider market. Wobo analyzed three million postings and found that mentions of LLM tooling inside ordinary backend, frontend, and platform roles grew roughly 35 times in a year, even when the job title said nothing about AI. CoderPad’s 2026 survey found 54% of developers rely on AI for productivity, while companies remain split on interviews: 34% ban AI, 46% allow it with or without constraints, and 20% decide case by case.',
          },
          {
            type: 'list',
            items: [
              'Know the tools well enough to move faster without losing control of the code',
              'Be able to explain where you used AI, where you did not, and why',
              'Show that you can catch a plausible but wrong AI-generated change',
              'Keep strong fundamentals: debugging, testing, security, and system design',
            ],
          },
        ],
      },
      {
        heading: 'Interviews test judgment, not typing speed',
        blocks: [
          {
            type: 'p',
            text: 'CoderPad recorded 48% growth in global technical assessments since mid 2023, even as AI wrote more code. The format changed with it. When AI is allowed in an assessment, hiring leaders said the signals that prove real skill are catching and fixing AI mistakes (66%), explaining trade-offs and correctness (56%), handling edge cases (28%), and considering security and privacy (25%).',
          },
          {
            type: 'table',
            headers: ['What changed', 'What interviewers look for now', 'How to prove it'],
            rows: [
              ['AI writes the first draft', 'Code review and debugging judgment', 'Explain what you changed and why in a take-home defense'],
              ['Algorithm puzzles lose signal', 'System design and real-world scenarios', 'Practice architecture diagrams and trade-off conversations'],
              ['Resumes look alike', 'Evidence of shipped work', 'Case-study READMEs with decisions, tests, and results'],
              ['Tool fluency is assumed', 'When to use AI and when not to', 'Show a workflow, including verification steps'],
            ],
          },
          {
            type: 'p',
            text: 'On X, engineering leaders repeated the same idea in different words: the bottleneck is no longer typing code, it is choosing the right problem, giving context, and noticing when the output is confidently wrong. That is what a senior engineer does every day, and interviewers are now looking for it at every level.',
          },
        ],
      },
      {
        heading: 'What this means for junior developers',
        blocks: [
          {
            type: 'p',
            text: 'The bar went up, not because juniors need to know more tools, but because they are expected to show adult judgment earlier. A 2026 Dev Barometer survey of 1,569 developers across 77 countries found that almost half of junior developers rank problem-solving and analytical thinking as the most important hiring skill, nearly three times the share citing AI tool proficiency. Seniors agreed: 70% pointed to real-world project experience as the signal that a junior is ready to contribute.',
          },
          {
            type: 'p',
            text: 'That is good news for anyone who builds proof of work instead of collecting certificates. You cannot control whether a company hires juniors, but you can control whether your portfolio, take-homes, and system design answers look like someone who can already be trusted with production work.',
          },
          {
            type: 'list',
            items: [
              'Go deep on two or three projects instead of listing ten shallow ones',
              'Write a case study for each: problem, constraints, decisions, result, limitations',
              'Ship something that runs, with tests and a README a stranger can follow',
              'Practice take-homes and system design before a recruiter asks you to do one',
              'Use referrals and direct conversations instead of only cold applications',
            ],
          },
        ],
      },
      {
        heading: 'A 30-day plan that matches the new market',
        blocks: [
          {
            type: 'p',
            text: 'You do not need a career pivot to adapt. You need to make your evidence easier to see and your thinking easier to interview.',
          },
          {
            type: 'list',
            items: [
              'Week 1 — Pick one target role and audit your strongest project with RateYourProject. Fix its two weakest dimensions.',
              'Week 2 — Rewrite the README as a decision log and record a five-minute walkthrough of the architecture.',
              'Week 3 — Complete a take-home review and practice the follow-up questions it generates.',
              'Week 4 — Run two system design sessions in Excalidraw and explain each design out loud without notes.',
            ],
          },
          {
            type: 'p',
            text: 'Companies are not looking for perfect candidates. They are looking for people who can reduce risk on a team. Clear projects, honest trade-offs, tested code, and practiced interview answers do exactly that.',
          },
        ],
      },
    ],
  },
  {
    slug: 'take-home-assignments-ai-era',
    title: 'Take-home assignments in the AI era: what hiring managers actually grade',
    description:
      'AI made it easy to produce a solution. That is why take-homes are now reviewed as a defense of your decisions: what you delegated, what you verified, and what you would change under pressure.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    tags: ['take-home', 'interviews', 'ai', 'career'],
    sections: [
      {
        heading: 'Take-homes did not die. They became more realistic.',
        blocks: [
          {
            type: 'p',
            text: 'Many people predicted AI would kill the take-home assignment. The opposite happened. LeadDev reported in 2026 that take-homes are thriving, while companies such as Speak replaced parts of their loop with open-ended take-home projects where candidates build a light product spec with agents. CoderPad’s survey found technical assessments grew 48% globally since mid 2023.',
          },
          {
            type: 'quote',
            text: 'The assignment is no longer the test. The conversation about the assignment is the test.',
          },
          {
            type: 'p',
            text: 'Companies are not trying to catch you using AI. Most are trying to see whether you can use it and still own the result. CoderPad found 46% of companies allow AI in assessments in some form, while 34% ban it and 20% decide per candidate or role. The first thing to do when you receive a take-home is read the rules carefully.',
          },
        ],
      },
      {
        heading: 'What reviewers look for in 2026',
        blocks: [
          {
            type: 'p',
            text: 'When AI is allowed, hiring leaders say the strongest signals are not how fast you generated code. They are what happens around the code.',
          },
          {
            type: 'table',
            headers: ['Signal', 'What reviewers want to see', 'Weak signal'],
            rows: [
              ['Catching mistakes', 'You found and fixed a bug the assistant introduced', 'Submitting the first output unchanged'],
              ['Trade-offs', 'You can explain why you chose this schema, queue, or library', 'A list of technologies with no reasoning'],
              ['Edge cases', 'Tests for retries, concurrency, validation, or failure states', 'Only happy-path screenshots'],
              ['Communication', 'README explains setup, decisions, and known limits', 'No setup steps or “works on my machine”'],
              ['Security', 'Secrets handled safely and inputs validated', 'API keys committed or auth skipped'],
            ],
          },
          {
            type: 'p',
            text: 'CoderPad’s data backs this up: 66% of hiring leaders said catching and fixing AI mistakes proves real skill, followed by explaining trade-offs and correctness at 56%, iterating on output at 28%, and handling edge cases or failures at 28%.',
          },
        ],
      },
      {
        heading: 'Treat the take-home like a pull request you would merge',
        blocks: [
          {
            type: 'p',
            text: 'The fastest way to raise your score is to review your own submission the way a tech lead would before they approve a pull request. That means asking uncomfortable questions about what is missing, not polishing the README with adjective-heavy marketing copy.',
          },
          {
            type: 'list',
            items: [
              'Restate the requirements at the top and note any assumptions you made',
              'Explain your architecture and the two or three decisions that mattered most',
              'Include tests for the behavior a reviewer would worry about breaking',
              'Add a short “AI usage” note if tools were allowed: what you delegated and what you verified',
              'List what you would do next with one more day, and what you deliberately left out',
              'Verify a fresh clone runs with the exact commands in your README',
            ],
          },
          {
            type: 'p',
            text: 'If the assignment includes code, a ZIP of a larger solution works well, but the same rules apply: you need a readable entry point. Reviewers should not have to hunt through 40 files to find the main flow.',
          },
        ],
      },
      {
        heading: 'Prepare for the defense',
        blocks: [
          {
            type: 'p',
            text: 'More teams now pair the take-home with a live review. They will ask what you would change at ten times the traffic, why you picked that database, where the design breaks if a dependency changes, and which parts you wrote versus which parts you accepted from an assistant. Rehearse those answers before you submit.',
          },
          {
            type: 'list',
            items: [
              'Walk through the main request from the client to the database and back',
              'Name one failure mode and how you would detect and recover from it',
              'Point to one trade-off you made and the alternative you rejected',
              'Be specific about your verification process: tests, logs, manual checks',
            ],
          },
        ],
      },
      {
        heading: 'Review your take-home like a tech lead',
        blocks: [
          {
            type: 'p',
            text: 'RateYourProject now includes a take-home review track. Upload the assignment brief as Markdown and your solution as Markdown, a ZIP, or a public GitHub repository. You get a score across six tech-lead dimensions, prioritized feedback, likely follow-up questions, and concrete next steps before you send it to a company.',
          },
          {
            type: 'p',
            text: 'Use the follow-up questions as a practice script. The gap between a good submission and a hire decision is usually how well you can defend the decisions behind it.',
          },
        ],
      },
    ],
  },
  {
    slug: 'system-design-interviews-2026',
    title: 'System design is becoming the interview that decides offers',
    description:
      'As AI writes more first drafts, companies are leaning on system design to see how you think under ambiguity. Here is what interviewers score, how to structure a 45-minute answer, and how to practice without a mock partner.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    tags: ['system design', 'interviews', 'architecture', 'career'],
    sections: [
      {
        heading: 'Why system design is showing up earlier in the loop',
        blocks: [
          {
            type: 'p',
            text: 'When code generation became cheap, companies needed a round that could not be solved by autocomplete. System design became that round. CoderPad’s 2026 survey found 38% of recruiters include system design problems in their technical tests, alongside 38% using real-world scenario simulations and 30% using pair programming.',
          },
          {
            type: 'p',
            text: 'Engineers on X are saying the quiet part out loud: if agentic coding handles implementation, the interview can collapse toward system design plus building a real project with agents. Even if your target company does not follow that extreme, the direction is clear. The skill being measured is judgment under ambiguity.',
          },
          {
            type: 'quote',
            text: 'The interviewer is not checking whether you memorized the “right” architecture. They are checking whether you can clarify constraints, follow the data, and defend trade-offs.',
          },
        ],
      },
      {
        heading: 'What interviewers actually score',
        blocks: [
          {
            type: 'table',
            headers: ['Dimension', 'What a strong answer sounds like', 'Common mistake'],
            rows: [
              ['Requirements', 'Asks about scale, read/write ratio, latency, and must-haves first', 'Starts drawing boxes before understanding the problem'],
              ['Scalability', 'Explains where the bottleneck is and what changes at 10x', 'Says “add Kafka” without saying why'],
              ['Reliability', 'Covers retries, idempotency, failover, and degraded mode', 'Assumes every dependency is always available'],
              ['Data modeling', 'Chooses access patterns and explains keys, indexes, or sharding', 'Hides the schema inside vague service boxes'],
              ['Trade-offs', 'Names the alternative and what you gave up', 'Claims the design has no downsides'],
              ['Communication', 'Narrates the main flow and leaves clean notes on the diagram', 'Draws silently and explains only at the end'],
            ],
          },
          {
            type: 'p',
            text: 'Notice that only two of those dimensions are about infrastructure. The rest are about how you think and communicate. That is why system design is hard to cram and easy to improve with deliberate practice.',
          },
        ],
      },
      {
        heading: 'A 45-minute structure that works',
        blocks: [
          {
            type: 'list',
            items: [
              'Minutes 0–5: Restate the problem and ask clarifying questions about users, scale, and priorities',
              'Minutes 5–10: Do rough back-of-the-envelope estimates and define the core APIs',
              'Minutes 10–25: Draw the high-level architecture and walk through the main request path',
              'Minutes 25–35: Deep dive into the part you consider riskiest: storage, queues, caching, or consistency',
              'Minutes 35–45: Discuss failure modes, what breaks at 10x, and one trade-off you would revisit',
            ],
          },
          {
            type: 'p',
            text: 'This structure works because it forces you to spend time on requirements and trade-offs before adding components. An interviewer can follow your reasoning even if you never reach the “textbook” diagram.',
          },
        ],
      },
      {
        heading: 'Draw the diagram like an engineer, not a slide deck',
        blocks: [
          {
            type: 'p',
            text: 'Your diagram is a conversation starter. Label every component with what it does, not just what technology it uses. Use arrows to show request and data flow. Add short notes next to the parts where you made a deliberate decision.',
          },
          {
            type: 'list',
            items: [
              'Prefer boring, clear boxes over impressive-sounding names',
              'Draw the read path and write path separately when they differ',
              'Mark where data is stored, cached, queued, or replicated',
              'Leave space for the failure discussion: timeouts, retries, dead letters, fallbacks',
              'If you do not know a number, state the assumption and move on',
            ],
          },
        ],
      },
      {
        heading: 'How to practice without a mock partner',
        blocks: [
          {
            type: 'p',
            text: 'Pick a prompt: a URL shortener, a social feed, a real-time chat system, or ride dispatch. Set a 45-minute timer and draw the design from memory in Excalidraw. Then record a five-minute explanation of the main flow and the trade-offs you made.',
          },
          {
            type: 'p',
            text: 'When you finish, submit the diagram and brief in the RateYourProject system design workspace. You get interviewer-style feedback on requirements, scalability, reliability, data modeling, trade-offs, and communication, plus the follow-up questions you should be ready to answer.',
          },
          {
            type: 'p',
            text: 'Do that twice with different prompts and compare your diagrams. The improvement is usually obvious: fewer boxes, clearer connections, and better reasons for every arrow.',
          },
        ],
      },
    ],
  },
  {
    slug: 'get-developer-interviews-2026',
    title: 'How to get developer interviews in 2026 without sending 500 applications',
    description:
      'Cold applications are noisy and AI makes them easier to send than ever. The way through is proof of work: fewer projects, stronger case studies, referrals, and interview practice that turns your portfolio into a conversation.',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    tags: ['job search', 'portfolio', 'career', 'networking'],
    sections: [
      {
        heading: 'Volume is not a strategy',
        blocks: [
          {
            type: 'p',
            text: 'Sending 500 applications feels productive because the effort is visible. But when every candidate can generate a tailored resume in seconds, volume stops being a differentiator. Hiring managers still spend minutes, not hours, on a first review. You need to make those minutes count.',
          },
          {
            type: 'p',
            text: 'The strongest job-search advice in 2026 repeats one idea: stop describing the artifact and start describing the decision. A recruiter can find a thousand “full-stack apps with authentication.” Far fewer candidates can explain the constraint they hit, the option they rejected, and what they would change at ten times the traffic.',
          },
          {
            type: 'quote',
            text: 'A portfolio is not a list of repositories. It is evidence that you can make good decisions with incomplete information.',
          },
        ],
      },
      {
        heading: 'Build two or three projects with a decision in them',
        blocks: [
          {
            type: 'p',
            text: 'You do not need ten side projects. You need two or three that a reviewer can understand quickly and that give you something substantive to talk about for ten minutes.',
          },
          {
            type: 'list',
            items: [
              'One real problem you personally felt, so you can defend the edge cases from experience',
              'One deep technical build: a rate limiter, job queue, small key-value store, or API gateway',
              'One project with scope beyond yourself: a team build, migration, or feature with users',
              'A live demo where practical, and a README that a stranger can run in a few commands',
            ],
          },
          {
            type: 'p',
            text: 'Tutorial clones are fine for learning, but they are weak evidence. Add your own feature, deploy it, write tests, and document the trade-off you made. That turns practice into proof.',
          },
        ],
      },
      {
        heading: 'Write a case study, not a README brochure',
        blocks: [
          {
            type: 'p',
            text: 'Open your README with the five things a reviewer actually wants to know. Keep it short, concrete, and honest. If you worked on a team, say what you personally owned.',
          },
          {
            type: 'table',
            headers: ['Section', 'Question it answers'],
            rows: [
              ['Problem', 'What was broken or missing, and who felt it?'],
              ['Constraints', 'What made it hard: time, budget, legacy code, load, team size?'],
              ['Decision and trade-off', 'What options did you consider, what did you pick, and what did you give up?'],
              ['Result', 'What changed? A number, a behavior, or a user outcome.'],
              ['Your role and limits', 'What did you personally do, and what is intentionally out of scope?'],
            ],
          },
          {
            type: 'p',
            text: 'This format works in a README, a LinkedIn post, or a five-minute interview answer. The stack goes last, as tags, because it supports the story rather than being the story.',
          },
        ],
      },
      {
        heading: 'Use referrals and proof of work instead of cold applications',
        blocks: [
          {
            type: 'p',
            text: 'Most strong candidates still get interviews through people. That does not mean you need a large network. It means you need a few specific conversations where your work gives the other person something to react to.',
          },
          {
            type: 'list',
            items: [
              'Share a short build log or case study publicly instead of only posting “open to work”',
              'Ask engineers for feedback on a specific decision, not for a generic referral',
              'Apply to fewer roles and reference a concrete detail from the team’s product or engineering blog',
              'Talk to people at meetups, open-source projects, or communities around your stack',
              'Keep a simple tracking sheet: role, contact, referral, follow-up date, outcome',
            ],
          },
          {
            type: 'p',
            text: 'A message like “I built a job queue with retries and wrote up why I chose at-least-once delivery. I saw your team is working on payments infrastructure — would you be open to giving me feedback on the design?” is far more likely to get a reply than “Can you refer me?”',
          },
        ],
      },
      {
        heading: 'Practice the loop before you get it',
        blocks: [
          {
            type: 'p',
            text: 'Getting the interview is only half the problem. The candidates who convert interviews are the ones who have already practiced the formats companies use: project deep dives, take-home defenses, and system design conversations.',
          },
          {
            type: 'p',
            text: 'Use RateYourProject as a practice loop. Evaluate a project to find the weakest dimensions of your portfolio, review a take-home to prepare for the follow-up conversation, and rehearse a system design in Excalidraw. Each track gives you concrete feedback and follow-up questions so the first time you hear them is not in the real interview.',
          },
        ],
      },
    ],
  },
]

export function getAllPosts(): Post[] {
  return [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug)
}

export function getReadingTime(post: Post): string {
  const words = post.sections.reduce((count, section) => {
    return (
      count +
      section.blocks.reduce((blockCount, block) => {
        if (block.type === 'list') {
          return blockCount + block.items.join(' ').split(/\s+/).length
        }
        if (block.type === 'table') {
          return blockCount + block.rows.flat().join(' ').split(/\s+/).length
        }
        return blockCount + block.text.split(/\s+/).length
      }, 0)
    )
  }, 0)
  return `${Math.max(1, Math.round(words / 200))} min read`
}
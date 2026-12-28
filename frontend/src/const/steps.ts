export type Step = {
  number: string
  title: string
  description: string
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Set up your profile',
    description:
      'Choose your target role and seniority. Every review is calibrated to the job you actually want.',
  },
  {
    number: '02',
    title: 'Evaluate a project',
    description:
      'Paste a public GitHub repo or upload a ZIP. Get a six-dimension hireability score and a shareable scorecard.',
  },
  {
    number: '03',
    title: 'Review a take-home',
    description:
      'Upload the assignment brief and your solution in Markdown, ZIP, or GitHub. Get tech-lead feedback and follow-up questions.',
  },
  {
    number: '04',
    title: 'Practice system design',
    description:
      'Sketch the architecture in Excalidraw and receive interviewer-style feedback on scale, reliability, and tradeoffs.',
  },
]

export type Step = {
  number: string
  title: string
  description: string
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Choose your profile',
    description:
      'Choose your role and seniority. The evaluation adapts to the skills expected for your profile.',
  },
  {
    number: '02',
    title: 'Add your project',
    description:
      'Paste a public GitHub repository link or upload a ZIP up to 100 MB. Include a README that explains your technical decisions.',
  
  },
  {
    number: '03',
    title: 'Get your evaluation',
    description:
      'Get your score across six dimensions, see what to improve, and export a scorecard to share.',
  },
]
import type { Metadata } from 'next'
import { Hero } from '@/components/landing/Hero'
import { CareerToolkit } from '@/components/landing/CareerToolkit'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { Dimensions } from '@/components/landing/Dimensions'
import { Roles } from '@/components/landing/Roles'
import { SeniorityLevels } from '@/components/landing/SeniorityLevels'
import { FAQSection } from '@/components/landing/FAQSection'
import { CTA } from '@/components/landing/CTA'
import { Navbar } from '@/components/landing/Navbar'

export const metadata: Metadata = {
  title: {
    absolute: 'Evaluate the hireability of your project | RateYourProject',
  },
  description: 'Prepare for developer interviews with project reviews, tech-lead take-home feedback, and Excalidraw system design practice. Track your interview readiness in one career cockpit.',
  openGraph: {
    title: 'RateYourProject — From practice to your next dev role',
    description: 'Project reviews, take-home feedback, and system design practice in one interview readiness workspace.',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CareerToolkit />
      <HowItWorks />
      <Dimensions />
      <Roles />
      <SeniorityLevels />
      <FAQSection />
      <CTA />
    </main>
  )
}

"use client"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ExperienceSection } from "@/components/experience-section"
import { EducationSection } from "@/components/education-section"
import { ProjectsSection } from "@/components/projects-section"
import { CareerDevelopmentSection } from "@/components/career-development-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Chatbot } from "@/components/chatbot"
import { InteractiveCursor } from "@/components/interactive-cursor"
import { CertificationsSection } from "@/components/certifications-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <ProjectsSection />
      <CareerDevelopmentSection />
      <ContactSection />
      <Chatbot />
      <InteractiveCursor />
    </main>
  )
}

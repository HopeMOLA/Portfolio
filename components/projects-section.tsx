"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Play } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"

const projects = [
  {
    title: "Sentiment Analysis Application",
    description:
      "An intelligent sentiment analysis tool that uses natural language processing to analyze text and determine emotional tone. Features real-time analysis, sentiment scoring, and comprehensive visualizations of emotional indicators. Perfect for analyzing customer feedback, social media content, and market research data.",
    technologies: ["Python", "NLP", "Machine Learning", "React", "Next.js", "Data Visualization"],
    github: "https://github.com/TshegofatsoSebone/Metho-Pro-sentiment-analyzes2",
    liveDemo: "https://sentimentanalyzes.vercel.app/",
    image: "/sentiment-analysis-dashboard-with-emotion-indicato.jpg",
    featured: true,
  },
  {
    title: "AI-Powered CV Generator",
    description:
      "A professional CV generation platform that leverages AI to create compelling, ATS-optimized resumes. Features include intelligent content suggestions, multiple professional templates, real-time preview, and export to PDF. Helps job seekers create standout resumes with data-driven insights and formatting recommendations.",
    technologies: ["Next.js", "AI/ML", "TypeScript", "PDF Generation", "React", "Tailwind CSS"],
    github: "https://github.com/durksie/ATS-FREE-CV-GENERATOR-APP",
    liveDemo: "https://cvgeneration-rho.vercel.app/",
    image: "/modern-cv-resume-builder-interface-with-profession.jpg",
    featured: true,
  },
  {
    title: "Marketing Content Generator",
    description:
      "An AI-powered marketing content creation platform that generates compelling copy for various marketing channels. Features include blog post generation, social media captions, email campaigns, and ad copy. Utilizes advanced language models to produce engaging, brand-consistent content that drives conversions and engagement.",
    technologies: ["Next.js", "Groq AI", "TypeScript", "Content Generation", "React", "API Integration"],
    github: "https://github.com/durksie/marketgen2",
    liveDemo: "https://marketgen2.vercel.app/",
    image: "/ai-marketing-content-generator-dashboard-interface.jpg",
    featured: true,
  },
]

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">
            Showcasing production-ready applications with live demonstrations
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8" style={{ perspective: "2000px" }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
            >
              <Card className="overflow-hidden bg-card border-border group">
                <motion.div
                  className="grid md:grid-cols-2 gap-6"
                  whileHover={{
                    scale: 1.02,
                    rotateY: 2,
                    z: 50,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <div className="relative h-64 md:h-full bg-muted overflow-hidden">
                    {project.featured && (
                      <div className="absolute top-4 left-4 z-20">
                        <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                          Featured Project
                        </span>
                      </div>
                    )}
                    <motion.div
                      className="w-full h-full"
                      animate={hoveredProject === index ? { scale: 1.15 } : { scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-transparent"
                      initial={{ opacity: 0 }}
                      animate={hoveredProject === index ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <motion.h3
                        className="text-2xl font-bold mb-3 text-card-foreground"
                        animate={hoveredProject === index ? { x: 10, color: "var(--primary)" } : { x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {project.title}
                      </motion.h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: techIndex * 0.05 }}
                            whileHover={{
                              scale: 1.15,
                              backgroundColor: "var(--primary)",
                              color: "var(--primary-foreground)",
                            }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      {project.liveDemo && (
                        <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
                          <Button asChild variant="default">
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <Play className="mr-2 h-4 w-4" />
                              Live Demo
                            </a>
                          </Button>
                        </motion.div>
                      )}
                      <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
                        <Button asChild variant={project.liveDemo ? "outline" : "default"}>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            View Code
                          </a>
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com/HopeMOLA" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                View All Projects on GitHub
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

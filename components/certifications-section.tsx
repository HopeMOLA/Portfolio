"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award } from "lucide-react"
import { motion } from "framer-motion"

const certifications = [
  {
    title: "AI For Everyone",
    provider: "DeepLearning.AI",
    category: "AI Fundamentals",
  },
  {
    title: "Introduction to Artificial Intelligence (AI)",
    provider: "IBM",
    category: "AI Fundamentals",
  },
  {
    title: "Introduction to Generative AI",
    provider: "Google Cloud",
    category: "Generative AI",
  },
  {
    title: "AI Essentials",
    provider: "Intel",
    category: "AI Fundamentals",
  },
  {
    title: "Python for Data Science, AI & Development",
    provider: "IBM",
    category: "Programming",
  },
  {
    title: "Building AI Powered Chatbots Without Programming",
    provider: "IBM",
    category: "AI Applications",
  },
  {
    title: "Generative AI with Large Language Models",
    provider: "Multiple Educators",
    category: "Generative AI",
  },
  {
    title: "Generative AI for Everyone",
    provider: "DeepLearning.AI",
    category: "Generative AI",
  },
  {
    title: "Introduction to Responsible AI",
    provider: "Google Cloud",
    category: "AI Ethics",
  },
  {
    title: "Trustworthy AI: Managing Bias, Ethics, and Accountability",
    provider: "Johns Hopkins University",
    category: "AI Ethics",
  },
  {
    title: "Artificial Intelligence on Microsoft Azure",
    provider: "Microsoft",
    category: "Cloud AI",
  },
  {
    title: "AI Foundations: Prompt Engineering with ChatGPT",
    provider: "Arizona State University",
    category: "Prompt Engineering",
  },
]

const categories = [
  { name: "AI Fundamentals", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { name: "Generative AI", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
  { name: "Programming", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
  { name: "AI Applications", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { name: "AI Ethics", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  { name: "Cloud AI", color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
  { name: "Prompt Engineering", color: "bg-pink-500/10 text-pink-600 dark:text-pink-400" },
]

export function CertificationsSection() {
  const getCategoryColor = (category: string) => {
    return categories.find((cat) => cat.name === category)?.color || "bg-gray-500/10 text-gray-600"
  }

  return (
    <section id="certifications" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Certifications</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications demonstrating expertise in AI, machine learning, and data science
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Badge variant="secondary" className={`${category.color} font-medium px-3 py-1`}>
                {category.name}
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <Card className="p-6 h-full bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                <div className="flex items-start gap-3 mb-4">
                  <motion.div
                    className="bg-primary/10 p-2 rounded-lg flex-shrink-0"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Award className="h-5 w-5 text-primary" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-card-foreground mb-2 leading-tight text-balance">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-3">{cert.provider}</p>
                    <Badge variant="secondary" className={`${getCategoryColor(cert.category)} text-xs`}>
                      {cert.category}
                    </Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Card className="inline-block p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Award className="h-6 w-6 text-primary" />
              <p className="text-lg">
                <span className="font-bold text-primary text-2xl">{certifications.length}</span> Professional
                Certifications Completed
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

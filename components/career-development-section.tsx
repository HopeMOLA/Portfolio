"use client"

import { Card } from "@/components/ui/card"
import { BookOpen, Target, TrendingUp, Award } from "lucide-react"
import { motion } from "framer-motion"

const developmentAreas = [
  {
    icon: BookOpen,
    title: "Current Studies",
    items: [
      "Postgraduate Diploma in Data Analytics",
      "Advanced Machine Learning Algorithms",
      "Cloud-Native Architecture Patterns",
      "Deep Learning & Neural Networks",
    ],
  },
  {
    icon: Target,
    title: "Short-Term Goals (6-12 months)",
    items: [
      "Complete Data Analytics certification",
      "Contribute to 3+ open-source ML projects",
      "Build production-ready AI applications",
      "Master advanced statistical modeling",
    ],
  },
  {
    icon: TrendingUp,
    title: "Long-Term Vision (2-5 years)",
    items: [
      "Lead AI/ML engineering teams",
      "Architect enterprise-scale data systems",
      "Mentor junior data scientists",
      "Contribute to tech community through speaking",
    ],
  },
  {
    icon: Award,
    title: "Target Industries",
    items: ["AI/ML Product Companies", "FinTech & Healthcare", "Enterprise SaaS Platforms", "Data-Driven Startups"],
  },
]

export function CareerDevelopmentSection() {
  return (
    <section id="career" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Career Development & Future Plans</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Committed to continuous learning and strategic growth in AI/ML and data science
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto" style={{ perspective: "1500px" }}>
          {developmentAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.03,
                  rotateY: 3,
                  z: 50,
                }}
              >
                <Card className="p-6 h-full bg-card border-border hover:shadow-2xl transition-shadow duration-500">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground pt-2">{area.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {area.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-2 text-muted-foreground"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <span className="text-primary mt-1 flex-shrink-0">→</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

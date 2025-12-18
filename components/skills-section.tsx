"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useState } from "react"

const skillCategories = [
  {
    category: "Frontend Development",
    skills: ["React", "TypeScript", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "Next.js", "Responsive Design"],
    color: "bg-primary/10 text-primary border-primary/30",
  },
  {
    category: "Backend Development",
    skills: ["Node.js", "Java", "C#", "REST APIs", "Express", "Microservices", "API Design"],
    color: "bg-accent/10 text-accent border-accent/30",
  },
  {
    category: "AI & Machine Learning",
    skills: ["Python", "Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Machine Learning", "Deep Learning"],
    color: "bg-primary/10 text-primary border-primary/30",
  },
  {
    category: "Data Science & ML Operations",
    skills: [
      "Model Training",
      "Model Evaluation",
      "Feature Engineering",
      "Data Preprocessing",
      "Jupyter",
      "Model Deployment",
    ],
    color: "bg-accent/10 text-accent border-accent/30",
  },
  {
    category: "AI Application Development",
    skills: ["React", "TypeScript", "Next.js", "Python APIs", "Chatbot Development", "LLM Integration", "REST APIs"],
    color: "bg-chart-1/10 text-chart-1 border-chart-1/30",
  },
  {
    category: "ML Algorithms & Techniques",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Neural Networks",
      "NLP",
      "Predictive Modeling",
      "Classification",
    ],
    color: "bg-chart-2/10 text-chart-2 border-chart-2/30",
  },
  {
    category: "Programming & AI Tools",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Git", "Cloud Platforms", "Jupyter Notebooks"],
    color: "bg-chart-3/10 text-chart-3 border-chart-3/30",
  },
  {
    category: "Professional Skills",
    skills: [
      "Problem Solving",
      "Research & Development",
      "Technical Communication",
      "Team Collaboration",
      "Agile Methodology",
      "Documentation",
    ],
    color: "bg-chart-4/10 text-chart-4 border-chart-4/30",
  },
]

export function SkillsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Technical Skills & Competencies</h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive expertise in AI/ML, machine learning, and intelligent system development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1500px" }}>
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{
                scale: 1.05,
                rotateY: 3,
                z: 50,
              }}
            >
              <Card className="p-6 bg-card border-border h-full relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={hoveredCard === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.4 }}
                />

                <h3 className="text-xl font-semibold mb-4 text-card-foreground relative z-10">{category.category}</h3>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05 }}
                      whileHover={{
                        scale: 1.15,
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.3 },
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Badge variant="secondary" className={`${category.color} cursor-pointer`}>
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

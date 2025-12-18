"use client"

import { Card } from "@/components/ui/card"
import { Code2, Users, Zap, Target, Brain, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

const highlights = [
  {
    icon: Brain,
    title: "AI/ML Integration",
    description:
      "Experienced in implementing machine learning models and data analytics solutions for real-world problems",
  },
  {
    icon: Code2,
    title: "Technical Development",
    description:
      "Proficient in modern technologies including Python, React, and data science tools for analytical applications",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Strong communication skills with experience working in agile teams and cross-functional environments",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    description: "Adaptable and committed to staying current with emerging technologies and industry best practices",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description:
      "Analytical mindset focused on creating efficient, data-driven solutions with measurable business impact",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    description: "Pursuing postgraduate studies in Data Analytics while contributing to innovative tech projects",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            AI/ML specialist with a passion for building intelligent systems and machine learning solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  z: 50,
                }}
              >
                <Card className="p-6 h-full bg-card border-border hover:shadow-2xl transition-shadow duration-500">
                  <motion.div
                    className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <h3 className="text-lg font-semibold mb-2 text-card-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 max-w-4xl mx-auto bg-card border-border">
            <div className="space-y-4 text-card-foreground">
              <h3 className="text-2xl font-semibold mb-4">Professional Biography</h3>
              <p className="text-muted-foreground leading-relaxed">
                AI/ML enthusiast pursuing a Postgraduate Diploma in Data Analytics at Capaciti. I specialize in machine
                learning, artificial intelligence, and intelligent system development, with proven experience building
                predictive models, chatbots, and ML-powered applications.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My technical expertise spans Python, Scikit-learn, TensorFlow, PyTorch, and modern web technologies for
                AI applications. I excel at developing end-to-end machine learning solutions, from model training and
                evaluation to deployment, delivering intelligent systems that solve complex problems and create
                measurable impact.
              </p>

              <div className="pt-4 border-t border-border mt-6">
                <h4 className="text-xl font-semibold mb-3 text-primary">Career Objectives</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Secure a challenging role in AI/ML engineering or data science to drive innovation and business
                      impact
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Build production-ready AI/ML applications that leverage advanced analytics and machine learning
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Continue advancing expertise in deep learning, NLP, and advanced statistical modeling</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

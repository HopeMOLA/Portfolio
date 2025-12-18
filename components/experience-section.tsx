"use client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar } from "lucide-react"
import { motion } from "framer-motion"

const experiences = [
  {
    title: "Internship",
    company: "Capaciti",
    period: "Oct 2025 - Current",
    location: "Remote",
    description:
      "Currently gaining hands-on experience in software development, working on real-world projects and collaborating with experienced professionals.",
    current: true,
  },
  {
    title: "Junior Software Developer",
    company: "Mphoti Consulting",
    period: "Aug 2025 - Sep 2025",
    location: "Remote",
    description:
      "Contributed to the development of software solutions, implemented features, and participated in code reviews.",
    current: false,
  },
  {
    title: "Software Developer Intern",
    company: "Mphoti Consulting",
    period: "Aug 2024 - Aug 2025",
    location: "Remote",
    description:
      "Assisted in building and maintaining web applications, learned industry best practices, and worked with modern development tools and frameworks.",
    current: false,
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Work Experience</h2>
          <p className="text-muted-foreground text-lg">My professional journey in software development</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <motion.div
                  className="absolute left-[26px] top-8 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                  whileHover={{ scale: 1.8, boxShadow: "0 0 20px var(--primary)" }}
                />

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  whileHover={{
                    scale: 1.02,
                    x: 15,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  }}
                >
                  <Card className="p-6 md:p-8 bg-card border-border md:ml-16">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div className="flex items-start gap-3 mb-4 md:mb-0">
                        <motion.div
                          className="bg-primary/10 p-2 rounded-lg"
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Briefcase className="h-5 w-5 text-primary" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-semibold text-card-foreground">{exp.title}</h3>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                      </div>
                      {exp.current && (
                        <motion.div
                          animate={{
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                          }}
                        >
                          <Badge className="bg-accent text-accent-foreground w-fit">Current</Badge>
                        </motion.div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                  </Card>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

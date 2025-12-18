"use client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar } from "lucide-react"
import { motion } from "framer-motion"

const education = [
  {
    degree: "Postgraduate Diploma in Data Analytics",
    institution: "IIE Rosebank College",
    period: "Jul 2025 - Current",
    status: "In Progress",
    current: true,
  },
  {
    degree: "Advanced Diploma: Information Technology in Application Development",
    institution: "IIE Rosebank College",
    period: "Jan 2024 - Dec 2024",
    status: "Completed",
    current: false,
  },
  {
    degree: "Diploma: Information Technology in Software Development",
    institution: "IIE Rosebank College",
    period: "Jan 2024 - Dec 2024",
    status: "Completed",
    current: false,
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Education</h2>
          <p className="text-muted-foreground text-lg">Academic background and continuous learning</p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6" style={{ perspective: "1500px" }}>
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{
                scale: 1.03,
                rotateY: 3,
                x: 10,
              }}
            >
              <Card className="p-6 md:p-8 bg-card border-border">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex items-start gap-3 mb-4 md:mb-0">
                    <motion.div
                      className="bg-primary/10 p-2 rounded-lg"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <GraduationCap className="h-5 w-5 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-semibold text-card-foreground text-balance">{edu.degree}</h3>
                      <p className="text-primary font-medium">{edu.institution}</p>
                    </div>
                  </div>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Badge
                      variant={edu.current ? "default" : "secondary"}
                      className={edu.current ? "bg-accent text-accent-foreground" : ""}
                    >
                      {edu.status}
                    </Badge>
                  </motion.div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{edu.period}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

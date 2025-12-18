"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { motion } from "framer-motion"

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Ferndale, Randburg",
  },
  {
    icon: Mail,
    label: "Email",
    value: "molahope022@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "066 299 4759",
  },
]

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    url: "https://github.com/HopeMOLA",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    url: "https://linkedin.com/in/hope-mola-aba2ba284",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Get In Touch</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free
            to reach out!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    rotateY: 5,
                  }}
                >
                  <Card className="p-6 text-center bg-card border-border h-full">
                    <motion.div
                      className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                      whileHover={{
                        rotate: 360,
                        scale: 1.2,
                        backgroundColor: "var(--primary)",
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <motion.div
                        animate={{
                          color: "var(--primary)",
                        }}
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                    </motion.div>
                    <h3 className="font-semibold mb-2 text-card-foreground">{info.label}</h3>
                    <p className="text-sm text-muted-foreground">{info.value}</p>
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
            <Card className="p-8 md:p-12 text-center bg-card border-border">
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">Connect With Me</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Let's collaborate on exciting AI/ML projects! I'm passionate about machine learning, artificial
                intelligence, and building intelligent solutions that solve real-world problems.
              </p>

              <div className="flex justify-center gap-4 mb-8">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <motion.div
                      key={link.label}
                      whileHover={{
                        scale: 1.1,
                        y: -5,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button variant="outline" size="lg" asChild>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          <Icon className="mr-2 h-5 w-5" />
                          {link.label}
                        </a>
                      </Button>
                    </motion.div>
                  )
                })}
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-muted-foreground">© 2025 Hope Mola. Built with Next.js and Tailwind CSS</p>
        </motion.div>
      </div>
    </section>
  )
}

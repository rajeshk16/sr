"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Palette, Code, Target, Lightbulb, Star } from "lucide-react"

const skillCategories = [
  {
    title: "UI/UX Design",
    icon: Palette,
    skills: [
      { name: "Figma", level: 95 },
      { name: "Adobe XD", level: 90 },
      { name: "Sketch", level: 85 },
      { name: "Wireframing", level: 92 },
      { name: "Prototyping", level: 88 },
    ],
  },
  {
    title: "Development",
    icon: Code,
    skills: [
      { name: "HTML/CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "Flutter", level: 75 },
      { name: "Firebase", level: 70 },
      { name: "Salesforce", level: 65 },
    ],
  },
  {
    title: "Product Management",
    icon: Target,
    skills: [
      { name: "Agile Methodology", level: 88 },
      { name: "Roadmap Planning", level: 85 },
      { name: "Feature Prioritization", level: 90 },
      { name: "Stakeholder Management", level: 87 },
      { name: "User Research", level: 92 },
    ],
  },
  {
    title: "Design & Marketing",
    icon: Lightbulb,
    skills: [
      { name: "Graphic Design", level: 90 },
      { name: "Branding", level: 85 },
      { name: "Digital Marketing", level: 80 },
      { name: "SEO", level: 75 },
      { name: "Social Media Marketing", level: 82 },
    ],
  },
]

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set())
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate skills with staggered delay
          skillCategories.forEach((category, categoryIndex) => {
            category.skills.forEach((skill, skillIndex) => {
              setTimeout(
                () => {
                  setAnimatedSkills((prev) => new Set([...prev, `${categoryIndex}-${skillIndex}`]))
                },
                categoryIndex * 200 + skillIndex * 100,
              )
            })
          })
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full animate-float blur-xl" />
        <div
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-secondary/5 rounded-full animate-float blur-xl"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              My{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit spanning design, development, and product management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <Card
                key={category.title}
                className={`glass-card transition-all duration-500 hover:scale-105 ${
                  hoveredCard === categoryIndex ? "animate-pulse-glow" : ""
                }`}
                onMouseEnter={() => setHoveredCard(categoryIndex)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <CardHeader className="text-center pb-6">
                  <div className="relative mb-4">
                    <category.icon
                      className="text-primary mx-auto animate-float"
                      size={40}
                      style={{ animationDelay: `${categoryIndex * 0.5}s` }}
                    />
                    <div className="absolute -top-1 -right-1">
                      <Star size={16} className="text-accent animate-pulse" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-semibold">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <div className="relative">
                        <Progress
                          value={animatedSkills.has(`${categoryIndex}-${skillIndex}`) ? skill.level : 0}
                          className="h-3 bg-muted/30"
                        />
                        {animatedSkills.has(`${categoryIndex}-${skillIndex}`) && (
                          <div
                            className="absolute top-0 left-0 h-3 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              boxShadow: "0 0 10px rgba(0, 212, 255, 0.5)",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="text-3xl font-bold text-primary mb-2">2+</div>
              <div className="text-sm text-muted-foreground">Years Learning</div>
            </div>
            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="text-3xl font-bold text-secondary mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="text-3xl font-bold text-accent mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Technologies</div>
            </div>
            <div className="text-center glass-card p-6 rounded-2xl">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Dedication</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

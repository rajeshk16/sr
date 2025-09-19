"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Award, BookOpen, Calendar } from "lucide-react"

const experiences = [
  {
    type: "internship",
    title: "Salesforce Developer Intern",
    company: "SmartInternz",
    period: "May 2022 - Aug 2022",
    description: "Assisted in building and managing custom Salesforce objects to streamline business processes.",
    achievements: [
      "Supported automation of workflows and approval processes",
      "Reduced manual effort through process automation",
      "Contributed to designing scalable process automation",
      "Collaborated with multiple departments for system efficiency",
    ],
    icon: Building,
  },
]

const achievements = [
  {
    title: "Smart India Hackathon 2022 Finalist",
    organization: "All India Council for Technical Education (AICTE)",
    description:
      "Demonstrated strong problem-solving, innovation, and technical expertise at a national-level competition.",
    icon: Award,
  },
]

const certifications = [
  {
    title: "Product Design, Prototyping & Testing",
    duration: "1 Month",
    date: "September 2022",
    description:
      "Focused certification on product design, prototyping, and testing processes with hands-on experience.",
  },
  {
    title: "UI/UX Design",
    platform: "Udemy",
    duration: "1 Week",
    date: "January 2022",
    description: "Intensive course on UI/UX design principles and best practices.",
  },
  {
    title: "The Complete Figma Course",
    platform: "Udemy",
    duration: "1 Week",
    date: "May 2022",
    description: "Designing Mobile & Web Applications (UI/UX) with practical skills in wireframing and prototyping.",
  },
  {
    title: "Marketing Innovative Product & Services",
    duration: "1 Month",
    date: "December 2021",
    description: "Strategies for marketing innovative products and services with product positioning skills.",
  },
  {
    title: "Digital Marketing Masterclass",
    duration: "1 Month",
    date: "November - December 2021",
    description: "Hands-on course including live project in digital marketing with SEO and campaign management.",
  },
]

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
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
    <section id="experience" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-balance">
            Experience & <span className="text-primary">Achievements</span>
          </h2>

          <div className="space-y-12">
            {/* Professional Experience */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                <Building className="text-primary" size={28} />
                Professional Experience
              </h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{exp.title}</CardTitle>
                          <p className="text-primary font-medium">{exp.company}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Calendar size={16} className="text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{exp.period}</span>
                          </div>
                        </div>
                        <exp.icon className="text-primary" size={32} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-2 text-sm">
                            <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                <Award className="text-secondary" size={28} />
                Achievements
              </h3>
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <achievement.icon className="text-secondary" size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{achievement.title}</h4>
                          <p className="text-secondary font-medium mb-2">{achievement.organization}</p>
                          <p className="text-muted-foreground text-pretty">{achievement.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                <BookOpen className="text-accent" size={28} />
                Certifications & Training
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {certifications.map((cert, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-balance">{cert.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {cert.duration}
                        </Badge>
                      </div>
                      {cert.platform && <p className="text-primary font-medium text-sm mb-1">{cert.platform}</p>}
                      <p className="text-muted-foreground text-xs mb-3">{cert.date}</p>
                      <p className="text-sm text-muted-foreground text-pretty">{cert.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

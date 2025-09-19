"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Shield, Smartphone, Globe, FileText } from "lucide-react"

const projects = [
  {
    title: "Wildlife Security & Surveillance System",
    description:
      "IoT-enabled surveillance system integrating image processing and machine learning for wildlife monitoring and security enhancement.",
    icon: Shield,
    technologies: ["IoT", "Machine Learning", "Computer Vision", "Image Processing"],
    year: "2020-2023",
    type: "Academic Project",
    features: [
      "Real-time wildlife activity monitoring",
      "Automated detection and response",
      "Computer vision integration",
      "Enhanced security capabilities",
    ],
  },
  {
    title: "Form Automation System for Enterprises",
    description:
      "Mobile application using Flutter and Firebase for enterprise form automation with intuitive UI/UX design.",
    icon: Smartphone,
    technologies: ["Flutter", "Firebase", "UI/UX Design", "Mobile Development"],
    year: "2021-2022",
    type: "Academic Project",
    features: [
      "Streamlined data entry process",
      "Real-time form submission",
      "Cloud storage and retrieval",
      "Enterprise efficiency optimization",
    ],
  },
  {
    title: "Biomedical Waste Identification System",
    description: "IoT-enabled system for identifying biomedical waste using advanced image processing techniques.",
    icon: Eye,
    technologies: ["IoT", "Image Processing", "Computer Vision", "Automation"],
    year: "2021-2022",
    type: "Academic Project",
    features: [
      "Automated waste classification",
      "Real-time detection accuracy",
      "Safety and efficiency improvement",
      "Computer vision implementation",
    ],
  },
  {
    title: "Government Exam Registration System",
    description:
      "Web-based registration system with user-friendly interface and dynamic content for government examinations.",
    icon: Globe,
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
    year: "2020-2021",
    type: "Academic Project",
    features: [
      "Efficient exam registration",
      "Form validation system",
      "Dynamic content management",
      "User-friendly interface",
    ],
  },
  {
    title: "Digital Student Record System",
    description:
      "Comprehensive system for managing student, teaching, and non-teaching staff records with improved accessibility.",
    icon: FileText,
    technologies: ["Product Design", "Project Management", "Database Management"],
    year: "2021-2023",
    type: "Practical Experience",
    features: [
      "Integrated record management",
      "Improved data accessibility",
      "Staff and student coordination",
      "Institutional workflow optimization",
    ],
  },
]

export function ProjectsSection() {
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
    <section id="projects" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <project.icon className="text-primary" size={24} />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {project.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.year}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-pretty">{project.description}</p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Eye size={16} className="mr-2" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

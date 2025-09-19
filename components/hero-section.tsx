"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="particles absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full animate-morphing blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
            top: "10%",
            right: "10%",
          }}
        />
        <div
          className="absolute w-80 h-80 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full animate-morphing blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`,
            bottom: "10%",
            left: "10%",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute w-64 h-64 bg-gradient-to-r from-secondary/15 to-accent/15 rounded-full animate-morphing blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
            top: "50%",
            left: "50%",
            animationDelay: "4s",
          }}
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary/80 mb-4 glass px-4 py-2 rounded-full">
              <Sparkles size={16} className="animate-pulse" />
              Available for new opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-primary animate-text-glow bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Shriram
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground mb-8 text-balance font-light">
            UI/UX Designer & Product Management Specialist
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-4xl mx-auto text-pretty leading-relaxed">
            Crafting user-centered experiences through innovative design and strategic product management. Passionate
            about creating intuitive digital solutions that bridge user needs with business objectives.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <button className="modern-button text-lg px-8 py-4" onClick={() => scrollToSection("projects")}>
              View My Work
            </button>
            <Button
              variant="outline"
              size="lg"
              className="glass-card border-primary/30 hover:border-primary/60 text-lg px-8 py-4 bg-transparent"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8">
            <a
              href="mailto:shriramnarayan9@gmail.com"
              className="glass-card p-4 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://linkedin.com/in/shriram-n-2687431b3"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-4 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#"
              className="glass-card p-4 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => scrollToSection("about")}
            className="glass-card p-3 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 animate-bounce hover:animate-pulse"
            aria-label="Scroll down"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}

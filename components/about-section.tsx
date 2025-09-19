"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, GraduationCap, Linkedin } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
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
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-balance">
            About <span className="text-primary animate-gradient-text">Me</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="relative group mx-auto lg:mx-0 w-fit">
                <div className="w-80 h-80 relative">
                  {/* Animated border */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl animate-spin-slow opacity-75 blur-sm"></div>
                  <div className="absolute inset-2 bg-background rounded-3xl"></div>

                  {/* Profile image */}
                  <div className="absolute inset-4 rounded-2xl overflow-hidden">
                    <Image
                      src="/images/profile.png"
                      alt="Shriram Narayana Samy - UI/UX Designer"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-4 rounded-2xl bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full animate-bounce"></div>
              </div>

              <Card className="bg-card/30 backdrop-blur-xl border border-white/10 shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <MapPin className="text-primary" size={20} />
                      </div>
                      <span className="group-hover:text-primary transition-colors">Brighton, United Kingdom</span>
                    </div>
                    <div className="flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Phone className="text-primary" size={20} />
                      </div>
                      <span className="group-hover:text-primary transition-colors">+44 7901 632002</span>
                    </div>
                    <div className="flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Mail className="text-primary" size={20} />
                      </div>
                      <span className="group-hover:text-primary transition-colors">shriramnarayan9@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Linkedin className="text-primary" size={20} />
                      </div>
                      <a
                        href="https://linkedin.com/in/shriram-n-2687431b3"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group-hover:text-primary transition-colors hover:underline"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Dynamic <span className="text-primary font-semibold">UI/UX Designer</span> and{" "}
                  <span className="text-secondary font-semibold">Product Management Specialist</span> with a robust
                  background in graphic design, digital innovation, and user-centered product development. Currently
                  advancing knowledge through an MSc in Management of Information Technology at the University of
                  Sussex.
                </p>

                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Proficient in <span className="text-primary font-medium">Figma, Adobe XD</span>, and various creative
                  design tools, with hands-on experience delivering impactful digital solutions for academic and
                  enterprise-level projects. Passionate about leveraging expertise to create intuitive and engaging
                  products that meet user needs and business objectives.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <Card className="bg-card/30 backdrop-blur-xl border border-white/10 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 group">
                  <CardContent className="p-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <GraduationCap className="text-primary" size={32} />
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                        Current Education
                      </h3>
                      <p className="text-sm text-muted-foreground">MSc Management of IT</p>
                      <p className="text-sm text-muted-foreground">University of Sussex</p>
                      <p className="text-sm text-primary font-medium mt-2 px-3 py-1 bg-primary/10 rounded-full inline-block">
                        68% Grade
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/30 backdrop-blur-xl border border-white/10 hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 group">
                  <CardContent className="p-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div className="p-3 rounded-full bg-secondary/10 w-fit mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                        <GraduationCap className="text-secondary" size={32} />
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-secondary transition-colors">
                        Bachelor's Degree
                      </h3>
                      <p className="text-sm text-muted-foreground">BTech Information Technology</p>
                      <p className="text-sm text-muted-foreground">Sri Ramakrishna Engineering College</p>
                      <p className="text-sm text-secondary font-medium mt-2 px-3 py-1 bg-secondary/10 rounded-full inline-block">
                        7.7 CGPA
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

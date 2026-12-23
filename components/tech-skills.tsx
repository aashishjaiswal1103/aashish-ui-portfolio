"use client"

import { useEffect, useRef, useState } from "react"

const groups = {
  "UI Design": [
    "Visual Hierarchy",
    "Typography",
    "Colour Theory",
    "Responsive Design",
    "Design Systems",
    "Component Design"
  ],
  "UX Design": [
    "User Research",
    "User Personas",
    "Information Architecture",
    "User Journey Mapping",
    "Wireframing",
    "Usability Testing"
  ],
  "Product Design": [
    "Problem Definition",
    "Product Thinking",
    "Interaction Design",
    "Rapid Prototyping",
    "Design Handoff"
  ],
  "Tools": [
    "Figma",
    "Figma Auto Layout",
    "Interactive Prototyping",
    "AI-Assisted Design"
  ]
}

export function TechSkills() {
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
    <section id="skills" ref={sectionRef} className="bg-about-bg py-12 px-4 sm:py-16 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center font-bold text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl sm:mb-12 md:mb-16">
          Design Skills
        </h2>

        {Object.entries(groups).map(([name, skills]) => (
        <div key={name} className="mt-9">
          <h3 className="mb-4 text-center font-semibold text-xl">{name}</h3>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className={`group relative cursor-default rounded-full border-2 border-accent-green/20 bg-card px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 transition-all duration-500 hover:scale-105 hover:border-accent-green hover:bg-accent-green/10 hover:shadow-lg ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 0.05}s`,
                }}
              >
                <span className="text-sm sm:text-base md:text-lg font-medium text-foreground transition-colors group-hover:text-accent-green">
                  {skill}
                </span>

              </div>
            ))}
          </div>
        </div>
        ))}
      </div>
    </section>
  )
}

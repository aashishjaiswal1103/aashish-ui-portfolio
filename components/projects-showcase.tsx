"use client"

import { useState, useRef, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Project } from "@/lib/projects"

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const direction = useRef(1)

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container || isPaused || selectedProject || matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const scroll = () => {
      const end = container.scrollWidth - container.clientWidth
      if (end <= 0) return
      if (container.scrollLeft >= end - 1) direction.current = -1
      else if (container.scrollLeft <= 1) direction.current = 1
      container.scrollLeft += direction.current * 2
    }

    const intervalId = setInterval(scroll, 20)
    return () => clearInterval(intervalId)
  }, [isPaused, selectedProject])

  return (
    <section id="projects" className="py-12 px-4 sm:py-16 md:py-20 lg:px-8 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center font-bold text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Selected Work
        </h2>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto py-5 scrollbar-hide"
          onTouchStart={() => setIsPaused(true)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projects.map(project => (
            <FolderCard total={projects.length} key={project.id} project={project} onClick={() => project.url ? window.open(project.url, "_blank", "noopener,noreferrer") : setSelectedProject(project)} />
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-h-[90dvh] overflow-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
            <DialogDescription>{selectedProject?.category}</DialogDescription>
          </DialogHeader>
          {selectedProject && <Cover total={projects.length} project={selectedProject} />}
          <p className="leading-relaxed">{selectedProject?.description}</p>
          {selectedProject?.images.slice(1).map((src, index) => (
            <img key={src} src={src} alt={selectedProject.title + " screenshot " + (index + 2)} loading="lazy" className="w-full" />
          ))}
        </DialogContent>
      </Dialog>
    </section>
  )
}

const coverStyles = [
  "bg-neutral-100 text-black font-black tracking-tighter",
  "bg-neutral-900 text-white font-light tracking-wide",
  "bg-stone-200 text-black font-serif italic",
  "bg-neutral-100 text-black font-light tracking-tight",
  "bg-black text-white font-mono tracking-tighter",
]

function Cover({ project, total }: { project: Project; total: number }) {
  if (project.images[0]) return (
    <img src={project.images[0]} alt={project.title} loading="lazy"
      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
  )
  return (
    <span aria-hidden="true" className={"relative flex h-full min-h-48 items-center justify-center text-center " + coverStyles[(project.id - 1) % coverStyles.length]}>
      <span className="absolute left-5 right-5 top-5 flex items-center justify-between border-b border-current/25 pb-2 font-mono text-xs font-normal tracking-normal not-italic">
        <span>AJ</span> <span>{String(project.id).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </span>
      <span className={"mt-8 px-4 text-balance leading-none transition-transform duration-500 group-hover:scale-105 " + (project.title.length > 17 ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl")}>
        {project.title}
      </span>
    </span>
  )
}

function FolderCard({ project, total, onClick }: { project: Project; total: number; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="group relative flex w-64 shrink-0 cursor-pointer flex-col text-left sm:w-72 md:w-80">
      <span className="absolute -top-2 left-4 h-6 w-16 rounded-t-3xl bg-foreground sm:-top-3 sm:left-6 sm:h-8 sm:w-24" />
      <span className="relative flex w-full flex-1 flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-transform duration-500 hover:-translate-y-1">
        <span className="block h-48 overflow-hidden sm:h-56 md:h-64">
          <Cover total={total} project={project} />
        </span>
        <span className="bg-foreground px-4 py-3 text-background sm:px-6 sm:py-4">
          <span className="block text-lg font-bold sm:text-xl">{project.title}</span>
          <span className="mt-1 block text-xs opacity-80 sm:text-sm">{project.category}</span>
        </span>
        <span className="flex flex-wrap gap-2 px-4 py-4 sm:px-6">
          {project.tags.map(tag => <span key={tag} className="rounded-full border px-2 py-1 text-xs">{tag}</span>)}
        </span>
        <span className="mt-auto px-4 pb-5 text-sm font-medium transition-transform group-hover:translate-x-1 sm:px-6">
          View Project ↗
        </span>
      </span>
    </button>
  )
}

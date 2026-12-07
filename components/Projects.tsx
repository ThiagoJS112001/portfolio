'use client'

import { useState } from 'react'
import { projects, type Project } from './project-data'
import dynamic from 'next/dynamic'

const ProjectModal = dynamic(() => import('./ProjectModal'))

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const closeModal = () => {
    setSelectedProject(null)
  }

  return (
    <section id="projects" className="py-24 lg:py-32 bg-bg-secondary relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title mb-10 lg:mb-14">
          Projetos em{' '}
          <span className="italic text-primary">destaque.</span>
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            if (!project.featuredImage) {
              return (
                <article key={project.id} id={project.id} className="card-dark flex scroll-mt-24 flex-col items-start p-6">
                  <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">{project.category}</p>
                  <h3 className="mb-3 font-display text-3xl leading-tight">{project.title}</h3>
                  <p className="mb-6 leading-relaxed text-text-secondary">{project.description}</p>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Ver detalhes de ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    className="mt-auto min-h-[44px] font-medium text-primary hover:underline"
                  >
                    Ver detalhes <span aria-hidden="true">→</span>
                  </button>
                </article>
              )
            }
            return (
              <article
                key={project.id}
                id={project.id}
                className="col-span-full mb-5 grid scroll-mt-24 gap-8 lg:mb-8 lg:gap-12"
              >
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary lg:col-span-full">{project.category}</p>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-text-primary mb-4 leading-tight lg:row-span-3">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="mb-6 flex flex-wrap gap-2" aria-label="Tecnologias">
                    {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-text-secondary">{technology}</li>)}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-haspopup="dialog"
                    aria-label={`Ver detalhes de ${project.title}`}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors group"
                  >
                    Explorar projeto e telas
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
                <div className="min-w-0 aspect-[2/1] overflow-hidden rounded-2xl border border-border bg-bg-tertiary sm:aspect-[3/1]">
                  <img
                    src={project.featuredImage}
                    alt="Painel Kaizen com indicadores e consulta de ideias de melhoria"
                    loading="lazy"
                    decoding="async"
                    width={2497}
                    height={1168}
                    className="h-full w-full min-w-[44rem] object-cover object-left-top"
                  />
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          onClose={closeModal}
          project={selectedProject}
        />
      )}
    </section>
  )
}

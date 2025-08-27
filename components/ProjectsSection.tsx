import Link from 'next/link'
import { getProjects } from '@/lib/cosmic'
import { Project } from '@/types'
import { ExternalLink, Github, Calendar } from 'lucide-react'

export default async function ProjectsSection() {
  const projectsData = await getProjects()
  const projects = projectsData as Project[]
  
  // Sort projects by featured status and completion date
  const sortedProjects = projects.sort((a, b) => {
    // Featured projects first
    if (a.metadata?.featured && !b.metadata?.featured) return -1
    if (!a.metadata?.featured && b.metadata?.featured) return 1
    
    // Then by completion date (newest first)
    const dateA = new Date(a.metadata?.completion_date || '').getTime()
    const dateB = new Date(b.metadata?.completion_date || '').getTime()
    return dateB - dateA
  })

  if (projects.length === 0) {
    return (
      <section id="projects" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Featured Projects</h2>
            <p className="text-secondary-600">Loading projects...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            A selection of projects that showcase my skills and experience
            in building modern web applications.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sortedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const featuredImage = project.metadata?.images?.[0]
  const technologies = project.metadata?.technologies?.split(',').map(tech => tech.trim()) || []
  
  return (
    <div className="card overflow-hidden animate-slideIn">
      {project.metadata?.featured && (
        <div className="bg-primary-600 text-white text-sm font-medium px-4 py-2">
          Featured Project
        </div>
      )}
      
      {featuredImage && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={project.metadata?.name || project.title}
            width={400}
            height={225}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
          {project.metadata?.name || project.title}
        </h3>
        
        <p className="text-secondary-600 mb-4 line-clamp-3">
          {project.metadata?.description}
        </p>
        
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium">
                +{technologies.length - 3} more
              </span>
            )}
          </div>
        )}
        
        {project.metadata?.completion_date && (
          <div className="flex items-center text-sm text-secondary-600 mb-4">
            <Calendar size={16} className="mr-2" />
            {new Date(project.metadata.completion_date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long'
            })}
          </div>
        )}
        
        <div className="flex items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="btn-primary text-sm px-4 py-2"
          >
            View Details
          </Link>
          
          {project.metadata?.live_url && (
            <a
              href={project.metadata.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-primary-600 hover:text-primary-700 transition-colors duration-300"
              aria-label="View live project"
            >
              <ExternalLink size={16} />
            </a>
          )}
          
          {project.metadata?.github_url && (
            <a
              href={project.metadata.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-secondary-600 hover:text-secondary-700 transition-colors duration-300"
              aria-label="View source code"
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
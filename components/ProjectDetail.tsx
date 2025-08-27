import Link from 'next/link'
import { Project } from '@/types'
import { ArrowLeft, ExternalLink, Github, Calendar, Code } from 'lucide-react'

interface ProjectDetailProps {
  project: Project
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const technologies = project.metadata?.technologies?.split(',').map(tech => tech.trim()) || []
  const images = project.metadata?.images || []
  
  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="container-max section-padding">
        {/* Back button */}
        <Link
          href="/#projects"
          className="inline-flex items-center text-secondary-600 hover:text-primary-600 transition-colors duration-300 mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Projects
        </Link>
        
        {/* Project header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900">
              {project.metadata?.name || project.title}
            </h1>
            {project.metadata?.featured && (
              <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </span>
            )}
          </div>
          
          <p className="text-xl text-secondary-600 leading-relaxed mb-6">
            {project.metadata?.description}
          </p>
          
          {/* Project meta */}
          <div className="flex flex-wrap items-center gap-6 mb-8">
            {project.metadata?.completion_date && (
              <div className="flex items-center text-secondary-600">
                <Calendar size={18} className="mr-2" />
                <span>
                  Completed {new Date(project.metadata.completion_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long'
                  })}
                </span>
              </div>
            )}
            
            {technologies.length > 0 && (
              <div className="flex items-center text-secondary-600">
                <Code size={18} className="mr-2" />
                <span>{technologies.length} Technologies</span>
              </div>
            )}
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-wrap gap-4">
            {project.metadata?.live_url && (
              <a
                href={project.metadata.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center"
              >
                <ExternalLink size={18} className="mr-2" />
                View Live Project
              </a>
            )}
            
            {project.metadata?.github_url && (
              <a
                href={project.metadata.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center"
              >
                <Github size={18} className="mr-2" />
                View Source Code
              </a>
            )}
          </div>
        </div>
        
        {/* Project images */}
        {images.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-secondary-900 mb-8">Project Gallery</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {images.map((image, index) => (
                <div key={index} className="card overflow-hidden">
                  <img
                    src={`${image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={`${project.metadata?.name || project.title} screenshot ${index + 1}`}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Technologies used */}
        {technologies.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-secondary-900 mb-8">Technologies Used</h2>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-primary-100 text-primary-800 px-4 py-2 rounded-lg font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Call to action */}
        <div className="text-center bg-secondary-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-secondary-900 mb-4">
            Interested in working together?
          </h2>
          <p className="text-secondary-600 mb-6">
            Let's discuss how I can help bring your project to life.
          </p>
          <Link href="/#testimonials" className="btn-primary">
            See What Clients Say
          </Link>
        </div>
      </div>
    </div>
  )
}
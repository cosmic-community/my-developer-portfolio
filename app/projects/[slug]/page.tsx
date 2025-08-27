// app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getProjectBySlug } from '@/lib/cosmic'
import { Project } from '@/types'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectDetail from '@/components/ProjectDetail'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  
  const project = await getProjectBySlug(slug) as Project | null
  
  if (!project) {
    notFound()
  }
  
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ProjectDetail project={project} />
      <Footer />
    </main>
  )
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = await getProjectBySlug(slug) as Project | null
  
  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    }
  }
  
  return {
    title: `${project.metadata?.name || project.title} | Developer Portfolio`,
    description: project.metadata?.description || 'Project details and information.',
    openGraph: {
      title: project.metadata?.name || project.title,
      description: project.metadata?.description,
      images: project.metadata?.images?.[0] ? [
        {
          url: `${project.metadata.images[0].imgix_url}?w=1200&h=630&fit=crop&auto=format,compress`,
          width: 1200,
          height: 630,
          alt: project.metadata?.name || project.title,
        }
      ] : [],
    },
  }
}
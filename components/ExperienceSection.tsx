import { getWorkExperience } from '@/lib/cosmic'
import { WorkExperience } from '@/types'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

export default async function ExperienceSection() {
  const experienceData = await getWorkExperience()
  const experiences = experienceData as WorkExperience[]

  if (experiences.length === 0) {
    return (
      <section id="experience" className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Work Experience</h2>
            <p className="text-secondary-600">Loading experience...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="experience" className="section-padding bg-secondary-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary-900 mb-4">Work Experience</h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            My professional journey and the experiences that have shaped
            my development skills and expertise.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <ExperienceCard 
                key={experience.id} 
                experience={experience} 
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ 
  experience, 
  isLast 
}: { 
  experience: WorkExperience
  isLast: boolean 
}) {
  const startDate = experience.metadata?.start_date 
    ? new Date(experience.metadata.start_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short'
      })
    : 'Unknown'
  
  const endDate = experience.metadata?.current 
    ? 'Present'
    : experience.metadata?.end_date
      ? new Date(experience.metadata.end_date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short'
        })
      : 'Unknown'
  
  const technologies = experience.metadata?.technologies?.split(',').map(tech => tech.trim()) || []
  
  return (
    <div className="relative flex items-start animate-slideIn">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-4 top-12 w-px h-full bg-secondary-300"></div>
      )}
      
      {/* Timeline dot */}
      <div className="flex-shrink-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mr-6 mt-1">
        <div className="w-3 h-3 bg-white rounded-full"></div>
      </div>
      
      {/* Content */}
      <div className="flex-grow card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-1">
              {experience.metadata?.title}
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-lg text-primary-600 font-medium">
                {experience.metadata?.company}
              </h4>
              {experience.metadata?.company_url && (
                <a
                  href={experience.metadata.company_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-500 hover:text-primary-600 transition-colors duration-300"
                  aria-label="Visit company website"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
          
          <div className="flex flex-col sm:items-end text-sm text-secondary-600">
            <div className="flex items-center mb-1">
              <Calendar size={16} className="mr-2" />
              {startDate} - {endDate}
            </div>
            {experience.metadata?.employment_type && (
              <div className="flex items-center">
                <MapPin size={16} className="mr-2" />
                {experience.metadata.employment_type.value}
              </div>
            )}
          </div>
        </div>
        
        {experience.metadata?.responsibilities && (
          <p className="text-secondary-700 mb-4 leading-relaxed">
            {experience.metadata.responsibilities}
          </p>
        )}
        
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
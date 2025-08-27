import { getSkills } from '@/lib/cosmic'
import { Skill, SkillCategory } from '@/types'

export default async function SkillsSection() {
  const skillsData = await getSkills()
  const skills = skillsData as Skill[]
  
  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.metadata?.category?.key || 'tools'
    if (!acc[category]) acc[category] = []
    acc[category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  const categoryOrder: SkillCategory[] = ['frontend', 'backend', 'database', 'tools', 'design']
  const categoryLabels = {
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    tools: 'Tools & Technologies',
    design: 'Design'
  }

  if (skills.length === 0) {
    return (
      <section id="skills" className="section-padding bg-secondary-50">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Skills & Expertise</h2>
            <p className="text-secondary-600">Loading skills...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="section-padding bg-secondary-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary-900 mb-4">Skills & Expertise</h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
            across different areas of development.
          </p>
        </div>
        
        <div className="grid gap-8 md:gap-12">
          {categoryOrder
            .filter(categoryKey => {
              const skills = skillsByCategory[categoryKey]
              return skills && skills.length > 0
            })
            .map((categoryKey) => {
              const skills = skillsByCategory[categoryKey]
              
              // Safety check - this should never happen due to filter above
              if (!skills || skills.length === 0) {
                return null
              }
              
              return (
                <div key={categoryKey} className="animate-slideIn">
                  <h3 className="text-2xl font-semibold text-secondary-800 mb-6 flex items-center">
                    <span className={`skill-badge skill-badge-${categoryKey} mr-4`}>
                      {categoryLabels[categoryKey]}
                    </span>
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {skills.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ skill }: { skill: Skill }) {
  const proficiencyKey = skill.metadata?.proficiency?.key || 'intermediate'
  const proficiencyValue = skill.metadata?.proficiency?.value || 'Intermediate'
  const yearsExperience = skill.metadata?.years_experience
  
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-secondary-900">
          {skill.metadata?.name || skill.title}
        </h4>
        <span className="text-sm text-secondary-600 font-medium">
          {proficiencyValue}
        </span>
      </div>
      
      <div className="proficiency-bar mb-4">
        <div className={`proficiency-fill proficiency-${proficiencyKey}`}></div>
      </div>
      
      {yearsExperience && (
        <p className="text-sm text-secondary-600">
          {yearsExperience} {yearsExperience === 1 ? 'year' : 'years'} of experience
        </p>
      )}
    </div>
  )
}
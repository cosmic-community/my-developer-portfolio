import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-max section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-secondary-900 mb-6 animate-fadeIn">
            Professional{' '}
            <span className="text-gradient">Developer</span>
          </h1>
          <p className="text-xl md:text-2xl text-secondary-600 mb-8 leading-relaxed animate-slideIn">
            Crafting exceptional web experiences with modern technologies.
            Specializing in full-stack development, responsive design, and user-centered solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slideIn">
            <a
              href="#projects"
              className="btn-primary"
            >
              View My Work
            </a>
            <a
              href="#skills"
              className="btn-secondary"
            >
              See My Skills
            </a>
          </div>
          <div className="animate-bounce-gentle">
            <a
              href="#skills"
              className="inline-flex items-center text-secondary-600 hover:text-primary-600 transition-colors duration-300"
              aria-label="Scroll to skills section"
            >
              <ChevronDown size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
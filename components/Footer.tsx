export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary-900 text-white section-padding py-12">
      <div className="container-max">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gradient mb-4">Portfolio</h3>
            <p className="text-secondary-300 leading-relaxed">
              Professional web developer specializing in modern technologies
              and user-centered solutions. Let's build something amazing together.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#skills" className="text-secondary-300 hover:text-white transition-colors duration-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-secondary-300 hover:text-white transition-colors duration-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="text-secondary-300 hover:text-white transition-colors duration-300">
                  Experience
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-secondary-300 hover:text-white transition-colors duration-300">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Technologies</h4>
            <ul className="space-y-2">
              <li className="text-secondary-300">React & Next.js</li>
              <li className="text-secondary-300">TypeScript</li>
              <li className="text-secondary-300">Node.js</li>
              <li className="text-secondary-300">Modern CSS</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-secondary-700 flex flex-col md:flex-row items-center justify-between">
          <p className="text-secondary-400 mb-4 md:mb-0">
            © {currentYear} Professional Portfolio. Built with Cosmic CMS.
          </p>
          <div className="flex items-center space-x-6">
            <a
              href="https://cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-white transition-colors duration-300"
            >
              Powered by Cosmic
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getTestimonials } from '@/lib/cosmic'
import { Testimonial } from '@/types'
import { ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react'

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const testimonialsData = await getTestimonials()
        setTestimonials(testimonialsData as Testimonial[])
      } catch (error) {
        console.error('Error fetching testimonials:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  if (isLoading) {
    return (
      <section id="testimonials" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Client Testimonials</h2>
            <p className="text-secondary-600">Loading testimonials...</p>
          </div>
        </div>
      </section>
    )
  }

  if (testimonials.length === 0) {
    return (
      <section id="testimonials" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Client Testimonials</h2>
            <p className="text-secondary-600">No testimonials available at the moment.</p>
          </div>
        </div>
      </section>
    )
  }

  const currentTestimonial = testimonials[currentIndex]

  // Add safety check for currentTestimonial
  if (!currentTestimonial) {
    return (
      <section id="testimonials" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">Client Testimonials</h2>
            <p className="text-secondary-600">No testimonial selected.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary-900 mb-4">Client Testimonials</h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            What my clients say about working with me and the projects we've built together.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {testimonials.length > 1 && (
            <div className="flex items-center justify-center mb-8">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-secondary-100 hover:bg-secondary-200 transition-colors duration-300 mr-4"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} className="text-secondary-600" />
              </button>
              
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                      index === currentIndex ? 'bg-primary-600' : 'bg-secondary-300'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-secondary-100 hover:bg-secondary-200 transition-colors duration-300 ml-4"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} className="text-secondary-600" />
              </button>
            </div>
          )}
          
          <TestimonialCard testimonial={currentTestimonial} />
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => {
      const filled = index < rating ? 'text-yellow-400' : 'text-secondary-300'
      return (
        <Star
          key={index}
          size={20}
          className={`${filled} fill-current`}
        />
      )
    })
  }

  const rating = parseInt(testimonial.metadata?.rating?.key || '5')
  
  return (
    <div className="card p-8 text-center animate-fadeIn">
      <div className="flex justify-center mb-6">
        {renderStars(rating)}
      </div>
      
      <blockquote className="text-xl text-secondary-700 leading-relaxed mb-8 italic">
        "{testimonial.metadata?.testimonial}"
      </blockquote>
      
      <div className="flex items-center justify-center">
        {testimonial.metadata?.photo && (
          <img
            src={`${testimonial.metadata.photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress&face=center&facepad=3`}
            alt={testimonial.metadata?.name || 'Client'}
            width={60}
            height={60}
            className="w-15 h-15 rounded-full object-cover mr-4"
          />
        )}
        
        <div className="text-left">
          <div className="font-semibold text-secondary-900 mb-1">
            {testimonial.metadata?.name}
          </div>
          <div className="text-secondary-600 mb-1">
            {testimonial.metadata?.title}
            {testimonial.metadata?.company && (
              <span> at {testimonial.metadata.company}</span>
            )}
          </div>
          {testimonial.metadata?.project && (
            <div className="flex items-center text-sm">
              <span className="text-secondary-600 mr-2">Project:</span>
              <Link
                href={`/projects/${testimonial.metadata.project.slug}`}
                className="text-primary-600 hover:text-primary-700 transition-colors duration-300 flex items-center"
              >
                {testimonial.metadata.project.metadata?.name || testimonial.metadata.project.title}
                <ExternalLink size={14} className="ml-1" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
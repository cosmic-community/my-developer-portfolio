# Professional Developer Portfolio

![App Preview](https://imgix.cosmicjs.com/3d028f30-8322-11f0-ae77-a10f7aa054c0-photo-1556742049-0cfed4f6a45d-1756284349398.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive portfolio website built with Next.js 15 and Tailwind CSS, powered by Cosmic CMS. This application showcases your professional work, skills, experience, and client testimonials with a clean, professional design.

## Features

- 🚀 **Modern Tech Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- 📱 **Fully Responsive**: Optimized for all devices and screen sizes
- ⚡ **Dynamic Content**: Powered by Cosmic CMS for easy content management
- 🎨 **Professional Design**: Clean, modern layout with smooth animations
- 📊 **Skills Matrix**: Categorized skills with proficiency levels
- 💼 **Project Showcase**: Featured projects with detailed views and links
- 👔 **Work Timeline**: Professional experience with company details
- 💬 **Client Testimonials**: Testimonials with star ratings and project links
- 🔍 **SEO Optimized**: Proper meta tags and semantic HTML structure
- ♿ **Accessible**: Built with accessibility best practices

<!-- CLONE_PROJECT_BUTTON -->

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a web developer portfolio with projects, skills, work experience, and testimonials"

### Code Generation Prompt

> "Build a Next.js website that uses my existing objects in this bucket"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic CMS
- **Icons**: Lucide React
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Cosmic credentials to `.env.local`:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

5. Run the development server:
   ```bash
   bun dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetch Projects
```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const projects = response.objects as Project[]
```

### Fetch Skills by Category
```typescript
const response = await cosmic.objects
  .find({ type: 'skills' })
  .props(['id', 'title', 'metadata'])

const skills = response.objects as Skill[]
const skillsByCategory = skills.reduce((acc, skill) => {
  const category = skill.metadata?.category?.key || 'other'
  if (!acc[category]) acc[category] = []
  acc[category].push(skill)
  return acc
}, {} as Record<string, Skill[]>)
```

## Cosmic CMS Integration

This application is designed to work with the following Cosmic object types:

### Projects
- **name**: Project title
- **description**: Project description
- **technologies**: Technologies used
- **live_url**: Live project URL
- **github_url**: GitHub repository URL
- **images**: Project screenshots
- **featured**: Featured project flag
- **completion_date**: Project completion date

### Skills
- **name**: Skill name
- **category**: Skill category (Frontend, Backend, Database, Tools, Design)
- **proficiency**: Proficiency level (Beginner, Intermediate, Advanced, Expert)
- **years_experience**: Years of experience

### Work Experience
- **title**: Job title
- **company**: Company name
- **company_url**: Company website
- **employment_type**: Employment type (Full-time, Part-time, Contract, Freelance)
- **start_date**: Start date
- **end_date**: End date
- **current**: Currently working flag
- **responsibilities**: Job responsibilities
- **technologies**: Technologies used

### Testimonials
- **name**: Client name
- **title**: Client job title
- **company**: Client company
- **testimonial**: Testimonial text
- **photo**: Client photo
- **rating**: Star rating (1-5)
- **project**: Related project

## Deployment Options

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically

### Netlify
1. Connect your GitHub repository to Netlify
2. Add environment variables in Netlify dashboard
3. Set build command: `bun run build`
4. Set publish directory: `.next`

### Other Platforms
This app can be deployed to any platform that supports Node.js applications.

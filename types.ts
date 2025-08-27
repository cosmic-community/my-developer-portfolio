// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Project interface
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    name?: string;
    description?: string;
    technologies?: string;
    live_url?: string;
    github_url?: string;
    images?: Array<{
      url: string;
      imgix_url: string;
    }>;
    featured?: boolean;
    completion_date?: string;
  };
}

// Skill interface
export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    name?: string;
    category?: {
      key: SkillCategory;
      value: string;
    };
    proficiency?: {
      key: ProficiencyLevel;
      value: string;
    };
    years_experience?: number;
  };
}

// Work Experience interface
export interface WorkExperience extends CosmicObject {
  type: 'work-experience';
  metadata: {
    title?: string;
    company?: string;
    company_url?: string;
    employment_type?: {
      key: EmploymentType;
      value: string;
    };
    start_date?: string;
    end_date?: string;
    current?: boolean;
    responsibilities?: string;
    technologies?: string;
  };
}

// Testimonial interface
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name?: string;
    title?: string;
    company?: string;
    testimonial?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    rating?: {
      key: string;
      value: string;
    };
    project?: Project;
  };
}

// Type literals for select-dropdown values
export type SkillCategory = 'frontend' | 'backend' | 'database' | 'tools' | 'design';
export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'freelance';

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isSkill(obj: CosmicObject): obj is Skill {
  return obj.type === 'skills';
}

export function isWorkExperience(obj: CosmicObject): obj is WorkExperience {
  return obj.type === 'work-experience';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}

// Utility types
export type CreateProjectData = Omit<Project, 'id' | 'created_at' | 'modified_at'>;
export type CreateSkillData = Omit<Skill, 'id' | 'created_at' | 'modified_at'>;
// API service for fetching portfolio data from Strapi
const API_BASE_URL = 'https://informed-virtue-fad2bd3b38.strapiapp.com/api';

export interface AboutMe {
  id: number;
  documentId: string;
  name: string;
  bio: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Contact {
  id: number;
  documentId: string;
  gitHub: string;
  email: string;
  linkedIn: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Skill {
  id: number;
  documentId: string;
  name: string;
  percentageLevel: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Project {
  id: number;
  documentId: string;
  title: string;
  techStack: string[];
  liveDemoLink: string | null;
  description: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Experience {
  id: number;
  documentId: string;
  position: string;
  companyName: string;
  startDate: string;
  endDate: string | null;
  description: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface PortfolioData {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  about_me: AboutMe;
  contact: Contact;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
}

export interface ApiResponse {
  data: PortfolioData;
  meta: any;
}

// Fetch portfolio data from Strapi API
export async function fetchPortfolioData(): Promise<PortfolioData> {
  try {
    const response = await fetch(`${API_BASE_URL}/portfolio?populate=*`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // Add cache control for better performance
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    throw error;
  }
}

// Utility function to format date
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  });
}

// Utility function to format date range
export function formatDateRange(startDate: string, endDate: string | null): string {
  const start = formatDate(startDate);
  const end = endDate ? formatDate(endDate) : 'Present';
  return `${start} - ${end}`;
}

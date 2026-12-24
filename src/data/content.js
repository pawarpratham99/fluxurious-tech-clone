import { PenTool, MonitorSmartphone, Database, Bot, Search, Rocket, Globe, Smartphone, Server } from 'lucide-react'

export const navLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
]

export const teams = ['Startup Founders', 'Creative Agencies', 'App-first Brands', 'Solo Entrepreneurs', 'SaaS Builders', 'MVP-Stage Ventures']

export const offerings = [
  { title: 'Websites', icon: Globe },
  { title: 'Mobile Apps', icon: Smartphone },
  { title: 'Backend Systems', icon: Server },
]

export const projects = [
  { title: 'Bayside Sports', tags: ['Web Development', 'Sports', 'E-commerce'], text: 'Modern sports equipment e-commerce platform with advanced features and seamless user experience' },
  // Editable placeholders
  ...[2, 3, 4, 5].map(n => ({ title: `Project ${n} (placeholder)`, tags: ['Edit tag'], text: 'Edit this description in src/data/content.js' })),
]

export const stack = [
  [PenTool, 'UI/UX Design', 'Stunning interfaces and seamless user experiences.'],
  [MonitorSmartphone, 'Frontend', 'Responsive web apps with modern frameworks.'],
  [Database, 'Backend + Database', 'Robust server solutions and database architecture.'],
  [Bot, 'Chatbot', 'Intelligent AI for customer engagement.'],
  [Search, 'SEO/GEO', 'Search engine optimization and local discovery.'],
  [Rocket, 'Full Stack + Deployment', 'Complete development with seamless deployment.'],
]

export const roadmap = [
  { week: 'WEEK 1', title: 'STRATEGY & ARCHITECTURE', sub: 'Discovery, UX Mapping & System Design', body: 'We begin with an in-depth strategy sprint to align on business objectives, architect user journeys, and lock in milestone scopes. Wireframes and system specifications are developed in parallel, establishing a rock-solid technical foundation.' },
  { week: 'WEEK 2', title: 'UI & CORE ENGINE', sub: 'High-Fidelity Design & Backend Infrastructure', body: 'Crafting premium, interactive UI layouts with fluid design systems while our engineers build backend APIs and data models. Every pixel and endpoint is vetted for performance, scalability, and responsiveness.' },
  // Editable placeholders
  { week: 'WEEK 3', title: 'PLACEHOLDER TITLE', sub: 'Edit subtitle', body: 'Edit the Week 3 description.', draft: true },
  { week: 'WEEK 4', title: 'PLACEHOLDER TITLE', sub: 'Edit subtitle', body: 'Edit the Week 4 description.', draft: true },
]

export const testimonials = [
  ['IY', 'Ishant Yadav', 'Founder of TechStartup', "Since integrating this solution into our workflow, we've experienced a significant improvement in efficiency and collaboration."],
  ['LD', 'Luziana DMello', 'CEO of Digital Solutions', 'The speed and precision with which they executed our project was remarkable. Their innovative approach and technical expertise helped us launch ahead of schedule.'],
  ['SB', 'Shardul Bhande', 'Product Manager at Innovation Co', 'From concept to launch, Fluxurious demonstrated exceptional professionalism. Their agile methodology and clear communication made the development process smooth and efficient.'],
]
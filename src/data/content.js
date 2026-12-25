import { PenTool, MonitorSmartphone, Database, Bot, Search, Rocket, Globe, Smartphone, Server } from 'lucide-react'

export const navLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
]

export const teams = ['Startup Founders', 'Creative Agencies', 'App-first Brands', 'Solo Entrepreneurs', 'SaaS Builders', 'MVP-Stage Ventures']

export const offerings = [
  { title: 'Websites', icon: Globe, image: '/images/websites.png' },
  { title: 'Mobile Apps', icon: Smartphone, image: '/images/mobile-apps.png' },
  { title: 'Backend Systems', icon: Server, image: '/images/backend.png' },
]

export const projects = [
  { title: 'Bayside Sports', tags: ['Web Development', 'Sports', 'E-commerce'], text: 'Modern sports equipment e-commerce platform with advanced features and seamless user experience',image:'/images/baysides-sports.png' },
  { title: `Gym Website`, tags: ['Web Development','Fitness','Membership'], text: 'Comprehensive gym website with membership management and class booking system',image:'/images/gym.png' },
  { title: `NetWealth India `, tags: ['Web Development', 'Finance', 'Investment'], text: 'Financial investment platform for wealth management and wealth planning',image:'/images/NetwealthIndia.png' },
  { title: `Aarohan `, tags: ['Web Design,Education,UI/UX'], text: 'Education Platform with modern design and intuitive user interface',image:'/images/aarohan.png' },
  { title: `Student Dashboard `, tags: ['Web Design ,Education,Dashboard'], text: 'Comprehensive student Dashboard with modern design and analytics' ,image:'/images/student-dashboard.png'}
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
  { week: 'WEEK 3', title: 'FULL INTEGRATION', sub: 'Feature Assembly, Interactive Flows & APIs', body: 'Transforming high-fidelity mockups into dynamic, fast-loading interfaces connected to live services.Continuous integration cycles with rigorous cross-browser and mobile device verification.'},
  { week: 'WEEK 4', title: 'POLISH & DEPLOYMENT', sub: 'Testing, Optimization & Production Launch', body: 'End-to-end QA, Lighthouse speed optimization, SEO configuration, and security checks.Zero-downtime deployment to production, client handover, and post-launch performance monitoring.'},
]

export const testimonials = [
  ['IY', 'Ishant Yadav', 'Founder of TechStartup', "Since integrating this solution into our workflow, we've experienced a significant improvement in efficiency and collaboration."],
  ['LD', 'Luziana DMello', 'CEO of Digital Solutions', 'The speed and precision with which they executed our project was remarkable. Their innovative approach and technical expertise helped us launch ahead of schedule.'],
  ['SB', 'Shardul Bhande', 'Product Manager at Innovation Co', 'From concept to launch, Fluxurious demonstrated exceptional professionalism. Their agile methodology and clear communication made the development process smooth and efficient.'],
]
import { Palette, Code2, Database, Smartphone, Server, Globe, MessageCircle, Search, Clock, Cpu, Shield, Sparkles, Layers, Zap, DollarSign, ShieldCheck } from 'lucide-react'

export const highlights = [
  [Clock, 'Rapid Delivery', 'Turnaround in 3 to 7 days'],
  [Cpu, 'Clean Architecture', 'Modular, scalable code'],
  [Shield, '100% IP Ownership', 'Full code & design handover'],
  [Sparkles, 'Clear Communication', 'Direct developer access'],
]

export const steps = [
  [Layers, 'Discovery & Scope', 'We align on your product vision, define must-have features, and create a locked 7-day or sprint delivery roadmap.'],
  [Palette, 'Architecture & UI Design', 'Crafting responsive layouts, interactive components, and database schemas with crystal-clear visual hierarchy.'],
  [Code2, 'Agile Development', 'Writing high-performance, modular code backed by automated testing and continuous preview staging links.'],
  [Zap, 'QA & Optimization', 'Rigorous cross-device testing, lighthouse speed tuning, SSL security, and payment/database stress testing.'],
  [Shield, 'Launch & Handover', 'Deploying to production, configuring custom domains, and handing over 100% IP code ownership with complete docs.'],
]

// Placeholder: edit per service if each has its own workflow
export const workflow = steps.map(s => s[1])

const make = (title, category, badge, days, icon, desc, tech, points, output) =>
  ({ title, category, badge, days, icon, desc, tech: tech.split('|'), points: points.split('|'), output })

export const services = [
  make('UI/UX Design', 'Design', 'DESIGN FIRST', '3–5 Days', Palette, 'High-converting design systems & interactive prototypes.',
    'Figma|Protopie|Design Tokens|Tailwind',
    'User Research & Wireframing|Figma Component Design System|Interactive High-Fidelity Prototypes|Mobile-First Responsive Layouts|Developer-Ready Handoff',
    'Figma Source Files + Interactive Prototype + Style Guide'),
  make('Frontend Development', 'Development', 'POPULAR', '5–7 Days', Code2, 'Blazing fast, animated, and pixel-perfect web experiences.',
    'React|Next.js|TypeScript|Tailwind|Framer Motion',
    'Modern Single Page & Multi-Page Apps|Smooth 60fps Micro-interactions & Animations|Mobile-First & 100% Cross-Browser Support|Core Web Vitals & 95+ PageSpeed Optimization|REST & GraphQL API Integration',
    'Clean Modular Source Code + Live Deployment + Docs'),
  make('Backend & Database Systems', 'Development', 'CORE TECH', '5–7 Days', Database, 'Scalable APIs, resilient database architecture, and security.',
    'Node.js|Python|PostgreSQL|Redis|Docker',
    'RESTful & GraphQL API Architecture|Relational & NoSQL Schema Design|JWT Auth, OAuth & Role-Based Access Control|Caching, Rate Limiting & Query Optimization|Automated Database Backups & Migration Pipelines',
    'Tested Backend API + OpenAPI/Swagger Docs + DB Schema'),
  make('Mobile App Development', 'Development', 'HIGH IMPACT', '7–14 Days', Smartphone, 'Cross-platform iOS and Android apps with native feel.',
    'React Native|Flutter|Expo|Firebase|Native APIs',
    'Universal iOS & Android Single Codebase|Push Notifications & Offline Data Caching|Hardware Access (Camera, Biometrics, GPS)|Smooth 60fps Native Gestures & Transitions|App Store & Play Store Ready Builds',
    'Production APK/IPA Builds + Source Repository + Setup Guide'),
  make('Full Stack & Cloud Deployment', 'Development', 'FULL SUITE', '7–10 Days', Server, 'End-to-end turnkey platforms built from scratch to launch.',
    'React/Next.js|Node.js|PostgreSQL|AWS/Vercel|CI/CD',
    'Complete Unified Web Application Architecture|Automated CI/CD Deployment Pipelines|Custom Domain, SSL & Cloudflare CDN Setup|Cloud Hosting (AWS, Vercel, Supabase)|Full Monitoring, Analytics & Error Logging',
    'Turnkey Live Application + Full Admin Privileges & Docs'),
  make('E-Commerce & Payment Engines', 'Business', 'REVENUE FOCUSED', '5–7 Days', Globe, 'High-converting online stores with bulletproof checkout.',
    'Stripe|Razorpay|Next.js|Shopify/Custom|Tailwind',
    'Seamless Checkout & Multi-Currency Gateways|Catalog, Inventory & Variant Management|Customer Order Tracking & Email Receipts|Discount Coupons & Upsell Recommendation Logic|Mobile-Optimized 1-Click Purchase Experience',
    'Ready-to-Sell Online Store + Gateway Integration + Training'),
  make('AI Agents & Smart Chatbots', 'AI', 'NEXT-GEN', '3–5 Days', MessageCircle, 'Intelligent automated customer engagement and workflows.',
    'OpenAI / Gemini|LangChain|Vector DB|WhatsApp API',
    'Custom Context-Aware Knowledge Base Q&A|WhatsApp & Website Embeddable Widgets|24/7 Automated Lead Capture & Qualification|CRM & Google Sheets Instant Sync|Smart Human Agent Fallback Routing',
    'Embedded Chatbot / WhatsApp Bot + Admin Control Dashboard'),
  make('SEO & Organic Growth', 'Marketing', 'GROWTH ENGINE', '3–5 Days', Search, 'Rank higher on Google with technical SEO and structured data.',
    'Schema.org|Google Search Console|Ahrefs|Next SEO',
    'Technical SEO Audit & Speed Fixes|Rich Snippets & JSON-LD Structured Data|Keyword Research & High-Intent Page Targeting|Google Search Console & Analytics Setup|Local GEO Ranking & Google Business Optimization',
    'Audit Report + On-Page Implementation + Actionable Roadmap'),
]

const P = 'Process & Speed', T = 'Tech & Ownership', S = 'Pricing & Support'
// Answers 2–8 are drafts: check them against your real terms
export const faqs = [
  [P, Clock, 'How fast can you build and launch my project?', 'We specialize in rapid, structured 4-Week Delivery Sprints from kickoff to live production deployment. Week 1 is dedicated to Strategy & UX Architecture, Week 2 to High-Fidelity UI & Core Backend, Week 3 to Full Integration & APIs, and Week 4 to QA, Lighthouse Optimization, and Production Launch. For focused deliverables like an MVP prototype or landing page, turnaround is typically 3 to 7 days.', ['Structured 4-Week Sprints', '3–7 Day Fast-Track MVPs', 'Weekly Staging Demos']],
  [P, Layers, 'What is your communication and sprint management workflow?', 'We work in structured sprints with weekly staging demos, and you have direct access to developers.'],
  [T, Code2, 'What technologies and frameworks does Fluxurious Tech use?', 'We use tools such as React, Next.js, Node.js, Python, PostgreSQL, React Native and Flutter, chosen to suit your project.'],
  [T, ShieldCheck, 'Do I retain 100% ownership of the source code and assets?', 'Yes. You receive 100% IP ownership with a full code and design handover.'],
  [T, Layers, 'Can you integrate with our existing software, APIs, and databases?', 'We build REST and GraphQL integrations. Share your current setup so we can confirm compatibility.'],
  [S, DollarSign, 'How does your pricing work, and are there hidden costs?', 'Pricing depends on project scope. Share your requirements and ask for a written quote covering all costs, including third-party services.'],
  [S, ShieldCheck, 'What happens after launch? Do you provide warranty and support?', 'You receive the code and documentation at handover. Contact us about warranty and ongoing support options.'],
  [P, Sparkles, 'How do we get started with Fluxurious Tech?', 'Send us your project details through the contact form or book a discovery call.'],
]
// Portfolio works data in English.
// 4 main sections -> Click to open fullscreen details.

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
  footerLabel?: string
  highlight?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const WORKS_EN: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Awards',
  visitLabel: 'Visit site',
  detailPlaceholder: 'Your work description',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link button',
  countLabel: (n) => `${n} works`,
  sections: [
    {
      id: 'ad',
      no: '01',
      title: 'BharatVerse',
      tagline: 'Restore the Lost Memories · SIH 2026',
      items: [
        { name: 'Memory Map & Heritage Hub', meta: 'Interactive', slug: 'memory-map' },
        { name: "Time Rift & Aru's Companions", meta: 'Storytelling', slug: 'time-rift' },
        { name: "Explorer's Passport & Journal", meta: 'Gamification', slug: 'explorers-passport' },
        { name: 'Other modules & team builds', meta: 'Exploration', slug: 'other-modules' },
      ],
      highlight: 'Selected for SIH 2026 · National-Level Hackathon Project',
    },
    {
      id: 'maker',
      no: '02',
      title: 'Nyaya Nagri',
      tagline: 'A Gamified Platform for Child Rights Awareness · SIH 2026 (Institute Level — Parul University)',
      items: [
        {
          name: 'Game-first learning: mini-games, quizzes, and interactive story scenarios',
          meta: 'Interactive',
          slug: 'nyaya-game-learning',
        },
        {
          name: 'Themed rights zones: personal safety, education, child labour, digital safety, and family support',
          meta: 'Exploration',
          slug: 'nyaya-themed-zones',
        },
        {
          name: 'Nyaya AI: child-safe digital guide with English & Hindi text and voice support',
          meta: 'AI & Accessibility',
          slug: 'nyaya-ai-guide',
        },
        {
          name: 'Safety & legally grounded design: anonymous progress, trauma-sensitive language, and frameworks like POCSO, RTE, and Juvenile Justice',
          meta: 'Impact & Safety',
          slug: 'nyaya-safety-design',
        },
      ],
      footer: 'Tech: Unity 3D · C# · Dialog Systems · AI Integration · Mobile-First UI',
    },
    {
      id: 'product',
      no: '03',
      title: 'Habitus',
      tagline: 'AI-Powered Posture Training for iOS · The IndeHub Hackathon 2026',
      items: [
        {
          name: 'Real-Time Pose Detection (14 joints @ 30 FPS)',
          meta: 'Computer Vision',
          slug: 'habitus-pose-detection',
        },
        {
          name: 'Privacy-First On-Device AI (No cloud/video)',
          meta: 'Privacy & AI',
          slug: 'habitus-privacy-ai',
        },
        {
          name: 'AR Wellness Challenges (Neck Snake, Wraith, Stone)',
          meta: 'Gamification',
          slug: 'habitus-ar-challenges',
        },
        {
          name: 'GrowthPoints, Streaks & SwiftData Insights',
          meta: 'HealthTech',
          slug: 'habitus-growth-system',
        },
      ],
      footerLabel: 'STACK & TRACK',
      footer: 'SwiftUI · Vision · AVFoundation · Swift Canvas · SwiftData · The Wellness Loop',
    },
    {
      id: 'projects',
      no: '04',
      title: 'Systems & Builds',
      tagline: 'Full-Stack · Geospatial · AI Intelligence · Mobility',
      items: [
        {
          name: '1. PU-Transit-Info',
          meta: 'Transit & Mobility',
          slug: 'pu-transit-info',
        },
        {
          name: '2. HexRunner',
          meta: 'H3 Grid & WebGL',
          slug: 'hexrunner',
        },
        {
          name: '3. LittleCam',
          meta: 'AI Decision Support',
          slug: 'littlecam',
        },
        {
          name: '4. ExamGuard (testgaurd)',
          meta: 'Vision AI & Gemini',
          slug: 'examguard',
        },
      ],
      footerLabel: 'CORE STACK',
      footer: 'Realtime DB · PostGIS & H3 · Computer Vision & ML · On-Device Proctored AI',
    },
  ],
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: WORKS_EN,
  en: WORKS_EN,
}

// Section cover images. Located in public/works/covers/
export const SECTION_COVERS: Record<string, { src: string; width: number; height: number }> = {
  ad: { src: `${import.meta.env.BASE_URL}works/covers/ad.jpg`, width: 800, height: 444 },
  maker: { src: `${import.meta.env.BASE_URL}works/covers/maker.jpg`, width: 1024, height: 682 },
  product: { src: `${import.meta.env.BASE_URL}works/covers/product.jpg`, width: 1024, height: 576 },
}

// Count number of works in a section
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}

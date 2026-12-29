import { motion } from 'framer-motion'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/justtclickyy?jplx=MWp3ZGR3NjlvM2dwaw==',
  },
]

// Resume data in English
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period?: string
  place: string
  role?: string
  logo?: { src: string; alt: string; href?: string }
  link?: string
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME_DATA: { title: string; entries: ResumeEntry[] } = {
  title: 'Resume',
  entries: [
    {
      period: '2025 – 2029',
      place: 'Parul University',
      role: 'B.Tech in Computer Science & Engineering',
    },
    {
      period: '2025',
      place: 'PentaTech Limited',
      role: 'Co-founder',
      logo: { src: `${import.meta.env.BASE_URL}images/hotsar.jpg`, alt: 'Pentatech' },
      points: [
        'Co-founder · team of 5',
        "Clients: St. Karen's School, BS Engineering Limited, etc.",
        'Work: development / creative direction / UI/UX design / team management',
      ],
    },
    {
      place: 'GitHub • @adityarajgupta154',
      role: 'Builder & Open-Source Hustler',
      logo: {
        src: `${import.meta.env.BASE_URL}images/github.png`,
        alt: 'GitHub',
        href: 'https://github.com/adityarajgupta154',
      },
      link: 'https://github.com/adityarajgupta154',
      points: [
        'Code: shipping builds, breaking limits, zero excuses',
        'Stack: full-stack web / mobile apps / AI / 3D & creative tech',
        'Vibe: turning late-night ideas into live deployments',
      ],
    },
    {
      place: 'Digital Presence',
      groups: [
        {
          heading: 'Aditya Gupta',
          logoImg: `${import.meta.env.BASE_URL}images/linkedin.jpg`,
          link: 'https://www.linkedin.com/in/aditya-gupta-70b495376/',
          sub: 'tech, frames & raw builds',
          items: ['Connect for collabs, hackathons, or cinematic frames'],
          links: SOCIAL_LINKS,
        },
      ],
    },
  ],
}

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: RESUME_DATA,
  zh: RESUME_DATA,
}

// Timeline entries map sequentially to focus points in GLB (camera stop points).
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          group.link ? (
            <a
              className="tl-group-logo"
              href={group.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={group.heading || 'LinkedIn'}
              title={group.heading || 'LinkedIn'}
            >
              <img src={group.logoImg} alt={group.heading || ''} width={256} height={256} loading="lazy" />
            </a>
          ) : (
            <span className="tl-group-logo">
              <img src={group.logoImg} alt={group.heading || ''} width={256} height={256} loading="lazy" />
            </span>
          )
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body wraps text content: timeline dot stays outside as axis marker. */}
      <div className="tl-body">
        {entry.period && (
          <motion.div className="tl-period" variants={itemV}>
            {entry.period}
          </motion.div>
        )}
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            (entry.logo.href || entry.link) ? (
              <a
                className="tl-logo-chip"
                href={entry.logo.href || entry.link}
                target="_blank"
                rel="noopener noreferrer"
                title={entry.logo.alt}
              >
                <img src={entry.logo.src} alt={entry.logo.alt} width={256} height={256} loading="lazy" />
              </a>
            ) : (
              <span className="tl-logo-chip">
                <img src={entry.logo.src} alt={entry.logo.alt} width={256} height={256} loading="lazy" />
              </span>
            )
          )}
          <h3 className="tl-place">
            {entry.link ? (
              <a
                href={entry.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                {entry.place}
              </a>
            ) : (
              entry.place
            )}
          </h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}

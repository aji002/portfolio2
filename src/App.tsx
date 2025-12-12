import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaWhatsapp,
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaLightbulb,
  FaBriefcase,
  FaProjectDiagram,
  FaGraduationCap,
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaCheckCircle,
} from 'react-icons/fa'
import './styles.css'

const ease = [0.22, 1, 0.36, 1] as const

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease },
  }),
}

const skills = [
  {
    title: 'Frontend',
    icon: FaCode,
    items: ['React.js', 'Redux', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: FaServer,
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    icon: FaDatabase,
    items: ['MongoDB', 'SQLite'],
  },
  {
    title: 'Tools',
    icon: FaTools,
    items: ['Git & GitHub', 'Postman', 'VS Code'],
  },
  {
    title: 'Core Concepts',
    icon: FaLightbulb,
    items: ['RESTful APIs', 'Authentication', 'Responsive Web Design'],
  },
]

const experiences = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Luminor Technolab',
    period: 'Jan 2025 – Aug 2025',
    bullets: [
      'Developed responsive web applications with MongoDB, Express.js, React.js, and Node.js.',
      'Designed and implemented RESTful APIs for data exchange and performance optimization.',
      'Collaborated with UI/UX designers to enhance usability and accessibility.',
      'Applied asynchronous JavaScript (ES6+) to improve data fetching and user experience.',
      'Used Git and GitHub for version control and collaborative development.',
      'Strengthened problem-solving, debugging, and teamwork skills through real projects.',
    ],
  },
]

const projects = [
  {
    name: 'BizBooker – Online Appointment Booking',
    period: 'Academic Project',
    stack: 'MongoDB, Express.js, React.js, Node.js, Tailwind CSS, JWT, Context API',
    bullets: [
      'Built a full-stack appointment booking platform for local businesses (salons, tutors, clinics).',
      'Implemented authentication, admin panel, and role-based access using JWT and React context.',
      'Designed search and filtering for faster discovery and better user experience.',
      'Developed a dynamic dashboard for managing listings, bookings, and categories.',
      'Created reusable UI components with Tailwind CSS and integrated micro-interactions for polish.',
      'Integrated API communication with Axios and secured Express.js endpoints.',
    ],
  },
]

const education = [
  { title: 'Bachelor of Computer Applications (BCA)', place: 'Bangalore University', note: 'Final year in progress' },
  { title: 'Higher Secondary Education', place: 'GHSS (Kerala)', note: 'Year of Completion: 2021' },
]

const highlights = [
  'Passionate about learning new technologies and frameworks.',
  'Problem-solving, analytical thinking, and debugging in dynamic teams.',
  'Building modern UI/UX with meaningful interactions.',
  'Open to full-time and impactful full-stack projects.',
]

const contacts = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ajijiji', variant: 'primary', icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/aji002', variant: 'ghost', icon: FaGithub },
  { label: 'Email', href: 'mailto:ajija58@gmail.com', variant: 'ghost', icon: FaEnvelope },
  { label: 'WhatsApp', href: 'https://wa.me/919747538764?text=Hi%20Ajil%2C%20I%27d%20like%20to%20connect', variant: 'whatsapp', icon: FaWhatsapp },
]

const Section = ({
  title,
  subtitle,
  id,
  icon: Icon,
  children,
}: {
  title: string
  subtitle?: string
  id?: string
  icon?: React.ComponentType<{ className?: string }>
  children: ReactNode
}) => (
  <section id={id} className="section">
    <div className="section__header">
      {Icon && <Icon className="section__icon" />}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
    {children}
  </section>
)

const Pill = ({ text }: { text: string }) => (
  <motion.span className="pill" variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
    {text}
  </motion.span>
)

const ExperienceCard = ({ data, index }: { data: (typeof experiences)[number]; index: number }) => (
  <motion.div
    className="card"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-20%' }}
    variants={fadeIn}
    custom={index}
  >
    <div className="card__header">
      <div>
        <p className="eyebrow">{data.period}</p>
        <h3>{data.role}</h3>
        <p className="muted">{data.company}</p>
      </div>
      <div className="badge">MERN</div>
    </div>
    <ul className="list">
      {data.bullets.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </motion.div>
)

const ProjectCard = ({ data, index }: { data: (typeof projects)[number]; index: number }) => (
  <motion.div
    className="card card--gradient"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-20%' }}
    variants={fadeIn}
    custom={index}
  >
    <div className="card__header">
      <div>
        <p className="eyebrow">{data.period}</p>
        <h3>{data.name}</h3>
        <p className="muted">{data.stack}</p>
      </div>
      <div className="badge badge--outline">Project</div>
    </div>
    <ul className="list">
      {data.bullets.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </motion.div>
)

function App() {
  return (
    <div className="page">
      <div className="bg-glow bg-glow--one" />
      <div className="bg-glow bg-glow--two" />

      <header className="hero">
        <motion.div className="hero__avatar" initial="hidden" animate="visible" variants={fadeIn}>
          <div className="avatar">
            <FaUser className="avatar__icon" />
          </div>
        </motion.div>
        <motion.p className="eyebrow" initial="hidden" animate="visible" variants={fadeIn}>
          Ajil Jiji • Software Developer (MERN Stack)
        </motion.p>
        <motion.h1 className="hero__title" initial="hidden" animate="visible" variants={fadeIn} custom={0.1}>
          Full-Stack Developer crafting scalable web applications from frontend to backend.
        </motion.h1>
        <motion.p className="hero__subtitle" initial="hidden" animate="visible" variants={fadeIn} custom={0.2}>
          Detail-oriented MERN developer crafting full-stack applications, RESTful APIs, and rich interfaces. Based in
          Kannur, Kerala, India — open to impactful opportunities and collaborations.
        </motion.p>

        <motion.div className="hero__meta" initial="hidden" animate="visible" variants={fadeIn} custom={0.25}>
          <div className="chip">
            <FaMapMarkerAlt className="chip__icon" />
            Kannur, Kerala, India
          </div>
          <div className="chip">
            <FaPhone className="chip__icon" />
            +91 9747538764
          </div>
          <div className="chip">
            <FaEnvelope className="chip__icon" />
            ajija58@gmail.com
          </div>
        </motion.div>

        <motion.div className="cta-row" initial="hidden" animate="visible" variants={fadeIn} custom={0.3}>
          {contacts.map((c) => {
            const Icon = c.icon
            return (
              <a
                key={c.label}
                className={`button ${
                  c.variant === 'primary' ? 'button--primary' : c.variant === 'whatsapp' ? 'button--whatsapp' : 'button--ghost'
                }`}
                href={c.href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon className="button__icon" />
                {c.label}
              </a>
            )
          })}
        </motion.div>
      </header>

      <main>
        <Section title="Professional Summary" subtitle="Hands-on MERN stack experience and a passion for user-focused software." icon={FaUser}>
          <motion.div className="summary" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            Detail-oriented MERN Stack Developer with hands-on experience in full-stack web development. Skilled in
            building scalable applications, designing robust APIs, and enhancing user experience. Currently working as a
            MERN Stack Developer Intern while seeking a full-time software role to contribute to impactful projects.
          </motion.div>
        </Section>

        <Section title="Technical Skills" icon={FaCode}>
          <div className="grid grid--skills">
            {skills.map((group, i) => {
              const Icon = group.icon
              return (
                <motion.div
                  key={group.title}
                  className="card"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-10%' }}
                  variants={fadeIn}
                  custom={i}
                >
                  <div className="card__header">
                    <Icon className="card__icon" />
                    <h3>{group.title}</h3>
                  </div>
                  <div className="pill-row">
                    {group.items.map((item) => (
                      <Pill key={item} text={item} />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </Section>

        <Section title="Experience" id="experience" icon={FaBriefcase}>
          <div className="stack">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.role} data={exp} index={i} />
            ))}
          </div>
        </Section>

        <Section title="Projects" icon={FaProjectDiagram}>
          <div className="stack">
            {projects.map((project, i) => (
              <ProjectCard key={project.name} data={project} index={i} />
            ))}
          </div>
        </Section>

        <Section title="Education" icon={FaGraduationCap}>
          <div className="grid grid--education">
            {education.map((item, i) => (
              <motion.div
                key={item.title}
                className="card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-10%' }}
                variants={fadeIn}
                custom={i}
              >
                <div className="card__header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaGraduationCap className="card__icon" />
                    <h3>{item.title}</h3>
                  </div>
                </div>
                <p className="eyebrow">{item.place}</p>
                <p className="muted">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section title="Highlights" icon={FaLightbulb}>
          <motion.ul className="list list--grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            {highlights.map((h, i) => (
              <li key={h} style={{ animationDelay: `${i * 80}ms` }}>
                <FaCheckCircle className="list__icon" />
                {h}
              </li>
            ))}
          </motion.ul>
        </Section>
      </main>

      <footer className="footer">
        <p>Let&apos;s build something meaningful together.</p>
        <div className="cta-row">
          <a className="button button--ghost" href="mailto:ajija58@gmail.com">
            <FaEnvelope className="button__icon" />
            Say hello
          </a>
          <a
            className="button button--whatsapp"
            href="https://wa.me/919747538764?text=Hi%20Ajil%2C%20I%27d%20like%20to%20connect"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp className="button__icon" />
            WhatsApp chat
          </a>
          <a className="button button--primary" href="https://github.com/aji002" target="_blank" rel="noreferrer">
            <FaGithub className="button__icon" />
            View GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App


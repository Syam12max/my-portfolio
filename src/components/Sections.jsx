import { useReveal } from '../hooks.js'
import { profile, about, facts, skills, projects, education } from '../data.js'

/** Wrapper that fades its content in when scrolled into view. */
function Section({ id, title, sub, alt, children }) {
  const ref = useReveal()
  return (
    <section id={id} className={alt ? 'alt' : ''}>
      <div className="container reveal" ref={ref}>
        <h2 className="section-title">{title}</h2>
        <p className="section-sub">{sub}</p>
        {children}
      </div>
    </section>
  )
}

export function Hero() {
  const ref = useReveal()
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="container hero-grid reveal" ref={ref}>
        <div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="intro">{profile.intro}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={profile.resume} download>⬇ Download Resume</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
          </div>
          <p className="hero-meta">📍 {profile.location}</p>
        </div>

        <div className="photo-wrap">
          <img
            className="photo"
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width="330" height="330"
            onError={(e) => {
              // Shows initials if the photo file is ever missing
              e.currentTarget.onerror = null
              e.currentTarget.src =
                'data:image/svg+xml;utf8,' +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 330"><rect width="330" height="330" fill="#1a2260"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Arial,sans-serif" font-size="110" font-weight="700" fill="#ffb43b">TS</text></svg>'
                )
            }}
          />
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <Section id="about" title="About Me" sub="A quick introduction." alt>
      <div className="about-grid">
        <div>{about.map((p, i) => <p key={i}>{p}</p>)}</div>
        <ul className="facts" aria-label="Quick facts">
          {facts.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
        </ul>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" sub="Technologies I work with, grouped by area.">
      <div className="skills-grid">
        {skills.map((g) => (
          <article className="skill-card" key={g.title}>
            <h3>{g.title}</h3>
            <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" sub="Things I've built. Source code is on GitHub." alt>
      <div className="projects-grid">
        {projects.map((p) => (
          <article className="project" key={p.title}>
            <p className="tag">{p.tag}</p>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub →</a>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education" sub="My academic background.">
      <div className="timeline">
        {education.map((e) => (
          <div className="tl-item" key={e.year}>
            <p className="year">{e.year}</p>
            <h3>{e.title}</h3>
            <p>{e.place}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Contact() {
  const cards = [
    ['✉️', 'Email', profile.email, `mailto:${profile.email}`, false],
    ['📞', 'Phone', profile.phone, profile.phoneLink, false],
    ['🐙', 'GitHub', 'github.com/Syam12max', profile.github, true],
    ['💼', 'LinkedIn', profile.name, profile.linkedin, true],
  ]
  return (
    <Section id="contact" title="Contact" sub="I'm open to entry-level opportunities. Feel free to reach out." alt>
      <div className="contact-grid">
        {cards.map(([icon, label, text, href, external]) => (
          <a key={label} className="contact-card" href={href}
             {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="ico" aria-hidden="true">{icon}</span>
            <span><small>{label}</small><strong>{text}</strong></span>
          </a>
        ))}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="container">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
    </footer>
  )
}

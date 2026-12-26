import { useState, useEffect } from 'react'
import { me, skills, projects, experience, education, certifications } from './data.js'

const Ext = ({ href, children, className }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children} ↗</a>
)

const Section = ({ id, num, label, title, children }) => (
  <section id={id}>
    <p className="label">{num} / {label}</p>
    <h2>{title}</h2>
    {children}
  </section>
)

export default function App() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  return (
    <div className="page" id="home">
      <nav>
        <a className="logo" href="#home">AH.</a>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</button>
        <div className={open ? 'links open' : 'links'} onClick={() => setOpen(false)}>
          {['about', 'skills', 'experience', 'projects', 'contact'].map((s) => (
            <a key={s} href={`#${s}`}>{s[0].toUpperCase() + s.slice(1)}</a>
          ))}
        </div>
        <button onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☀' : '☾'}</button>
      </nav>

      <header>
        <div>
          <p className="label">OPEN TO OPPORTUNITIES</p>
          <p>Hello, I'm</p>
          <h1>{me.name}.</h1>
          <p className="role">Aspiring Software Developer <span className="cursor">_</span></p>
          <p>Computer Engineering student who enjoys building useful web applications and turning ideas into practical software.</p>
          <p className="row">
            <a className="button" href="#projects">Explore my work ↗</a>
            <a className="button ghost" href="./resume.pdf" download>Download CV ↓</a>
          </p>
          <p className="row">
            <Ext href={me.github}>GitHub</Ext>
            <Ext href={me.linkedin}>LinkedIn</Ext>
            <a href={`mailto:${me.email}`}>Email ↗</a>
          </p>
        </div>
        <img src="./profile.jpg" alt={me.name} />
      </header>

      <Section id="about" num="01" label="INTRODUCTION" title="About me.">
        <p>I'm pursuing a Bachelor of Engineering in Computer Engineering at Amrutvahini College of Engineering, Sangamner. {me.about}</p>
        <div className="grid">
          {[['8.81', 'SGPA'], ['2027', 'Expected graduation'], ['Java', 'Core language']].map(([v, l]) => (
            <div className="card" key={l}><strong>{v}</strong><br />{l}</div>
          ))}
        </div>
      </Section>

      <Section id="skills" num="02" label="TOOLKIT" title="Skills & technologies.">
        <div className="grid">
          {Object.entries(skills).map(([k, v], i) => (
            <div className="card" key={k}><h3>{String(i + 1).padStart(2, '0')}. {k}</h3><p>{v}</p></div>
          ))}
        </div>
      </Section>

      <Section id="experience" num="03" label="JOURNEY" title="Experience & education.">
        {[...experience, ...education].map((e) => (
          <article className="timeline" key={e.title}>
            <p className="label">{e.time}</p>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </article>
        ))}
        <p><strong>Certifications:</strong> {certifications}</p>
      </Section>

      <Section id="projects" num="04" label="SELECTED WORK" title="Things I've built.">
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="label">{p.tech}</p>
              <p className="row">
                {p.live && <Ext href={p.live}>Live site</Ext>}
                {p.code && <Ext href={p.code}>Source code</Ext>}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="contact" num="05" label="SAY HELLO" title="Let's build something.">
        <p>Interested in collaborating or discussing an opportunity? I'd love to hear from you.</p>
        <a className="button" href={`mailto:${me.email}`}>Get in touch ↗</a>
      </Section>

      <footer>© Aditya Hingane. <a href="#home">Back to top ↑</a></footer>
    </div>
  )
}

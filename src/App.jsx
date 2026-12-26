import { me, skills, projects, experience, education, certifications } from './data.js'

const Link = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>
)

const Section = ({ id, title, children }) => (
  <section id={id}>
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
)

const Timeline = ({ items }) =>
  items.map((i) => (
    <article key={i.title}>
      <h3>{i.title}</h3>
      <p className="muted">{i.time}</p>
      <p>{i.text}</p>
    </article>
  ))

export default function App() {
  return (
    <>
      <nav>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>

      <header>
        <div>
          <h1>{me.name}</h1>
          <p className="role">{me.role}</p>
          <p>{me.about}</p>
          <a className="button" href="./resume.pdf" download>Download resume</a>
        </div>
        <img src="./profile.jpg" alt={me.name} />
      </header>

      <main>
        <Section id="projects" title="Projects">
          {projects.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="muted">{p.tech}</p>
              <p className="links">
                {p.live && <Link href={p.live}>Live site</Link>}
                {p.code && <Link href={p.code}>Source code</Link>}
              </p>
            </article>
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <dl>
            {Object.entries(skills).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience">
          <Timeline items={experience} />
        </Section>

        <Section id="education" title="Education">
          <Timeline items={education} />
          <p><strong>Certifications:</strong> {certifications}</p>
        </Section>

        <Section id="contact" title="Contact">
          <p><a href={`mailto:${me.email}`}>{me.email}</a></p>
          <p className="links">
            <Link href={me.github}>GitHub</Link>
            <Link href={me.linkedin}>LinkedIn</Link>
          </p>
        </Section>
      </main>
    </>
  )
}

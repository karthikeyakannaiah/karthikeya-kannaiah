import portrait from './assets/karthik.jpeg'

const github = 'https://github.com/karthikeyakannaiah'
const linkedin = 'https://www.linkedin.com/in/karthikeya-kannaiah-052176194/'
const email = 'karthikeya009k@gmail.com'

const projects = [
  { name: 'The GRID Project', repo: 'The-GRID-Project', category: 'Web application', description: 'A web app with deployment configuration for Netlify.' },
  { name: 'Praetor ID', repo: 'praetor-id', category: 'Angular', description: 'A frontend project built with Angular 21.' },
  { name: 'Multithreaded File Processing Server', repo: 'MultiThreadedFileProcessingServer', category: 'Gradle', description: 'A server project exploring concurrent file processing.' },
]

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a className="monogram" href="#main" aria-label="Karthikeya Kannaiah home">KK</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="name">
          <div>
            <p className="label">Software development</p>
            <h1 id="name">Karthikeya<br /><span>Kannaiah.</span></h1>
            <p className="intro">I build for the web and explore how software works across the interface and the server.</p>
            <div className="actions">
              <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button" href={github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="portrait"><img src={portrait} alt="Karthikeya Kannaiah" /></div>
        </section>

        <section id="work" className="section">
          <div className="section-heading">
            <h2>Recent work</h2>
            <a href={github + '?tab=repositories'}>All repositories <span aria-hidden="true">↗</span></a>
          </div>
          <div className="projects">
            {projects.map(({ name, repo, category, description }) => (
              <article key={repo}>
                <a className="project" href={github + '/' + repo}>
                  <div className="project-top"><span className="label">{category}</span><span aria-hidden="true">↗</span></div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about">
          <div>
            <h2>About me</h2>
            <p>I’m a computer science graduate interested in frontend development, backend systems, and machine learning. My public work spans React and Angular apps, along with experiments in Java and concurrency.</p>
          </div>
          <div className="education">
            <h3>Education</h3>
            <p>Jain University<br />B.Tech in Computer Science · 2019–2023</p>
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Get in touch</h2>
          <div className="actions">
            <a className="button primary" href={'mailto:' + email}>Email me <span aria-hidden="true">↗</span></a>
            <a className="button" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="wrap">© {new Date().getFullYear()} Karthikeya Kannaiah</footer>
    </>
  )
}

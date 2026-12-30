export default function Home() {
  return (
    <main className="site">
      <header className="intro">
        <p className="eyebrow">Portfolio</p>
        <h1>Siddharth Kohli</h1>
        <p className="bio">I am an energy engineering student at UC Berkeley, working across software, climate technology, and wildfire prevention.</p>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="https://www.linkedin.com/in/siddharth-kohli">LinkedIn <span aria-hidden="true">↗</span></a>
        <span>skohli@berkeley.edu</span></nav>
      </header>
      <figure className="cover">
        <img src="/portfolio-cover.jpeg" width="2046" height="1536" alt="Siddharth presenting on stage beside a slide about water pollution" />
        <figcaption>Presenting Flowstate · From a post by Nathan Sedlander</figcaption>
      </figure>
      <section id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title">Projects</h2>
        </div>
        <article className="project">
          <div className="project-image"><img src="/images/nonprofit-hero.png" width="1404" height="781" loading="lazy" alt="Screenshot of Firebreaker" /></div>
          <div className="project-copy">
            <p className="project-number">01</p>
            <h3>Firebreaker</h3>
            <p>As founder of Firebreaker, I built fire-management software combining crowdsourced data with public-safety efforts for wildfire prevention and open-space management. I worked with city and state officials to explore its integration into land-management practices.</p>
          </div>
        </article>
        <article className="project">
          <div className="project-image"><img src="/flowstate-terra-filter.png" width="1565" height="1440" loading="lazy" alt="Flowstate pitch slide showing the Terra Filter mockup" /></div>
          <div className="project-copy">
            <p className="project-number">02</p>
            <h3>Flowstate</h3>
            <p>As co-founder, I helped develop modular wastewater technology targeting nitrogen pollution. The Terra Filter concept combines engineered filtration with the benefits of natural systems. Flowstate won the SCET Expo.</p>
            <p><a href="https://youtu.be/bsOTGLSYIO8?t=6078">View our pitch at the Collider Cup <span aria-hidden="true">↗</span></a></p>
          </div>
        </article>
        <article className="project"><div className="project-image"><img src="/energy-markets.png" width="1078" height="466" loading="lazy" alt="Energy markets dashboard charts" /></div><div className="project-copy"><p className="project-number">03</p><h3>Energy Markets Data Scraper</h3><p>I built a Python-based multi-agent research tool that turns SEC filings, market indicators, and company financials into investment insights.</p></div></article>
      </section>
      <footer><p>Siddharth Kohli</p><a href="https://www.linkedin.com/in/siddharth-kohli">LinkedIn <span aria-hidden="true">↗</span></a></footer>
    </main>
  );
}

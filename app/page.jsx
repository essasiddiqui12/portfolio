import { profile } from "../data/profile";

const work = [
  {
    type: "Academic project",
    title: "Online Auction Platform",
    description: "A web app where people can list items and bid in real time.",
    contribution: "I built most of the app in about ten days, from the React interface to the bidding flow and role-based access.",
    stack: ["React", "Redux", "Node.js", "MongoDB"],
    visual: "auction",
  },
  {
    type: "Freelance project",
    title: "Group Lottery App",
    description: "A full-stack app for forming groups, collecting payments and sending updates.",
    contribution: "I built the backend, integrated Square payments and notifications, and deployed the app with Docker.",
    stack: ["Node.js", "Express", "MySQL", "Docker"],
    visual: "workflow",
  },
];

function ProjectVisual({ type }) {
  return type === "auction" ? (
    <div className="project-visual auction" aria-hidden="true">
      <div className="visual-window">
        <div className="visual-top"><span>AUCTION ROOM</span><span>● LIVE</span></div>
        <div className="visual-body">
          <span>Current bid</span><strong>₹2,450</strong>
          <div className="bid-bars"><i /><i /><i /><i /><i /></div>
        </div>
      </div>
    </div>
  ) : (
    <div className="project-visual workflow" aria-hidden="true">
      <div className="visual-window">
        <div className="visual-top"><span>GROUP WORKFLOW</span><span>03 STEPS</span></div>
        <div className="visual-body workflow-steps">
          <span><b>01</b> Join a group</span><span><b>02</b> Pay with Square</span><span><b>03</b> Get notified</span>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const email = `mailto:${profile.email}`;
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a href="#top" className="identity"><span className="initials" aria-hidden="true">ES</span><span>Essa Siddiqui</span></a>
        <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      </header>
      <main id="main" className="wrap">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <p className="eyebrow"><span className="dot" /> MOHD ESSA SIDDIQUI <span className="hero-divider">/</span> MUMBAI, INDIA</p>
          <h1 id="hero-title">Frontend developer.<br /><span>Full-stack builder.</span></h1>
          <p className="intro">I build React interfaces and the Node.js APIs behind them. My work ranges from a real-time auction platform to a freelance app with payments and notifications.</p>
          <div className="actions"><a className="button primary" href="#projects">View selected work <span aria-hidden="true">↓</span></a><a className="button secondary" href={profile.github}>GitHub <span aria-hidden="true">→</span></a></div>
        </section>
        <section className="section" id="projects" aria-labelledby="work-title">
          <p className="eyebrow">01 / PORTFOLIO</p><h2 id="work-title">Selected work</h2>
          <div className="project-grid">
            {work.map((project) => (
              <article key={project.title} className="project">
                <ProjectVisual type={project.visual} />
                <div className="project-copy">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p><strong>My role:</strong> {project.contribution}</p>
                  <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section about-grid" id="about" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">02 / BACKGROUND</p><h2 id="about-title">About me</h2>
            <p>I’m a B.Sc. IT graduate based in Mumbai. At Uzence Design Studio, I built reusable React and TypeScript components and documented them in Storybook.</p>
            <p>What I enjoy most is taking a feature from a rough idea to something people can actually use, from the interface down to the database.</p>
          </div>
          <div className="toolkit">
            <h3>Toolkit</h3>
            <dl><dt>Frontend</dt><dd>React, TypeScript, Tailwind CSS</dd><dt>Backend</dt><dd>Node.js, Express, REST APIs</dd><dt>Data &amp; deployment</dt><dd>MongoDB, MySQL, Docker, Git</dd></dl>
          </div>
        </section>
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow">03 / CONTACT</p><h2 id="contact-title">Let’s talk.</h2><p>Have a project or a role in mind? I’d like to hear about it.</p></div>
          <a className="button primary" href={email}>Email me <span aria-hidden="true">→</span></a>
        </section>
      </main>
      <footer className="wrap site-footer"><span>Mohd Essa Siddiqui · Mumbai</span><a href={profile.github}>GitHub <span aria-hidden="true">→</span></a></footer>
    </>
  );
}

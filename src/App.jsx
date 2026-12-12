import { useState, useEffect } from "react";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./styles/index.css";
import {
  stats, expertise, timeline, projects, research, publications,
  education, certifications, training, affiliations, community, contacts,
} from "./data/constants";

const NAV = [
  ["About", "about"], ["Expertise", "expertise"], ["Experience", "experience"],
  ["Research", "research"], ["Publications", "publications"], ["Credentials", "credentials"], ["Contact", "contact"],
];

const ABOUT = [
  "Dr James Kintu is an experienced leader based in Kampala, Uganda, with over 20 years of transformative experience in public service, governance, international development, and academia. He holds a PhD in Global Governance and Human Security from the University of Massachusetts Boston (conferred May 2026), and his career is dedicated to promoting Uganda's nation-building through inclusive, evidence-based solutions, focusing on climate change governance and gender-inclusive food security.",
  "He has held influential roles across the Ugandan government, UN-funded programs, World Bank and AfDB consultancies, and academic positions — leading multi-million-dollar reforms in health equity, youth empowerment, and sustainable development. In 2026, he received the Ubuntu Recognition Award and the Ubuntu African Scholars Student Research Award from UMass Boston's Africa Scholars Forum.",
  "Rooted in Amartya Sen's Capability Approach, his work combines global best practices with local realities to foster stakeholder collaboration and measurable outcomes. He co-founded Bukanga United for Development Action to mentor remote students in Luuka — especially girls — and has served as Youth Secretary and Fathers' Union Chair in Mukono's Kiwanga parishes.",
  "Since 2026 he has led Heron Consults Company Limited as Director and Lead Consultant, providing governance, public policy, institutional reform and development consultancy, while remaining open to contract-based roles in public administration, development and academia.",
];

const PROFILE = [
  ["Nationality", "Ugandan"], ["Based in", "Kampala, Uganda"], ["Institution", "Uganda Management Institute"],
  ["University", "UMass Boston (PhD, 2026)"], ["Email", "jamesbkintu@gmail.com"], ["Languages", "English, Luganda"],
];

const pad = (n) => String(n).padStart(2, "0");

function Head({ n, label, title, intro }) {
  return (
    <header className="sec-head">
      <p className="sec-label"><span>{pad(n)}</span> — {label}</p>
      <h2>{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={flip} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{[0,45,90,135,180,225,270,315].map((a) => <line key={a} x1="12" y1="2.5" x2="12" y2="4.8" transform={`rotate(${a} 12 12)`} />)}</g></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`nav${solid ? " solid" : ""}`}>
      <a href="#home" className="brand">Dr James <em>Kintu</em></a>
      <div className="nav-actions">
        <ul className={open ? "open" : ""}>
          {NAV.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{l}</a></li>
          ))}
        </ul>
        <ThemeToggle />
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <svg className="ripples" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        {[120, 220, 330, 450, 580, 720, 870].map((r, i) => (
          <ellipse key={r} cx="1080" cy="430" rx={r} ry={r * 0.26} fill="none" stroke="currentColor" opacity={0.22 - i * 0.025} />
        ))}
      </svg>
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">Governance · Development · Academia</p>
          <h1>Dr James <em>Kintu</em></h1>
          <p className="hero-role">Director &amp; Lead Consultant, <a href="https://heron-consults.vercel.app" target="_blank" rel="noreferrer">Heron Consults</a></p>
          <p className="hero-lead">
            20+ years in Uganda's public service, international development and academia. PhD in Global Governance &amp; Human
            Security (UMass Boston, 2026), with research on climate-food governance in the Busoga region.
          </p>
          <div className="cta">
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn ghost" href="#experience">View experience</a>
          </div>
        </div>
        <div className="hero-photo">
          <img src="/images/profile.jpg" alt="Dr James Kintu" />
        </div>
      </div>
      <div className="wrap stats">
        {stats.map((s) => (
          <div key={s.num} className="stat"><strong>{s.num}</strong><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="band white">
      <div className="wrap">
        <Head n={1} label="About" title="Capability-led leadership for a better Uganda" />
        <div className="about-grid">
          <div className="prose">
            {ABOUT.map((p, i) => (
              <div key={i}>
                {i === 1 && (
                  <blockquote>"Empowering individuals and communities with the skills, freedom, and agency to create and lead lives they value most."</blockquote>
                )}
                <p>{p}</p>
              </div>
            ))}
          </div>
          <aside className="side">
            <div className="card profile-card">
              <h3>Personal profile</h3>
              <dl>{PROFILE.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
            </div>
            <div className="card">
              <h3>Professional affiliations</h3>
              <ul className="aff">{affiliations.map((a) => (<li key={a.name}><b>{a.name}</b><span>{a.role}</span></li>))}</ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="band paper">
      <div className="wrap">
        <Head n={2} label="Expertise" title="Where knowledge meets impact"
          intro="Two decades of hands-on governance, development and academia, distilled into six domains, each grounded in evidence and practice." />
        <div className="grid three">
          {expertise.map((e, i) => (
            <article key={e.title} className="card exp">
              <span className="num">{pad(i + 1)}</span>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Career() {
  return (
    <section id="experience" className="band white">
      <div className="wrap">
        <Head n={3} label="Career" title="A life in service"
          intro="From district-level administration to the Prime Minister's office, World Bank consultancies and academia: over two decades of public impact." />
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.role + t.period}>
              <p className="when">{t.period}</p>
              <h3>{t.role}</h3>
              <p className="org">{t.org}</p>
              <p className="desc">{t.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="band mist">
      <div className="wrap">
        <Head n={4} label="Key projects" title="Programmes & impact" />
        <div className="grid three">
          {projects.map((p) => (
            <article key={p.title} className="card prog">
              <p className="tag">{p.tag}</p>
              <h3>{p.title}</h3>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" className="band white">
      <div className="wrap">
        <Head n={5} label="Research" title="Tackling systemic inequities"
          intro="Grounded in Amartya Sen's Capability Approach, this research aims to empower communities through inclusive, sustainable strategies in East Africa." />
        <div className="grid two">
          {research.map((r) => (
            <article key={r.title} className="card res">
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </article>
          ))}
        </div>
        <figure className="thesis">
          <p className="thesis-label">Doctoral research</p>
          <blockquote>"Governing Climate Change for Sustainable Food Security in the Busoga Region of Uganda"</blockquote>
          <p className="thesis-link"><a href="https://scholarworks.umb.edu/doctoral_dissertations/1210" target="_blank" rel="noreferrer">Read the dissertation on ScholarWorks →</a></p>
          <figcaption>University of Massachusetts Boston · PhD conferred May 2026 · Fueled by tackling the paradox of food insecurity in a region with fertile soils and a supportive environment.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section id="publications" className="band paper">
      <div className="wrap">
        <Head n={6} label="Publications" title="Contributing to the discourse"
          intro="From books on leadership to doctoral climate research and 10+ policy briefs adopted by government and donors across East Africa." />
        <div className="grid three">
          {publications.map((p) => (
            <article key={p.title} className="card pub">
              <p className="pub-meta"><span className="year">{p.year}</span><span className="type">{p.type}</span></p>
              <h3>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.title}</a> : p.title}</h3>
              <p className="pub-src">{p.publisher}</p>
              {p.link && <a className="pub-read" href={p.link} target="_blank" rel="noreferrer">Read →</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="credentials" className="band white">
      <div className="wrap">
        <Head n={7} label="Education & credentials" title="Academic foundation" />
        <div className="grid three">
          {education.map((e) => (
            <article key={e.degree} className="card edu">
              <p className="when">{e.year}</p>
              <h3>{e.degree}</h3>
              <p className="inst">{e.inst}</p>
              {e.note && <p className="note">{e.note}</p>}
            </article>
          ))}
        </div>
        <div className="card certs">
          <div>
            <h3>Certifications</h3>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.title}><span>{c.year}</span>{c.title}{c.org ? ` — ${c.org}` : ""}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Additional training</h3>
            <ul className="train-list">{training.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="band mist">
      <div className="wrap">
        <Head n={8} label="Community & values" title="Beyond the boardroom"
          intro="True development happens when people are empowered to lead lives they value. These commitments reflect that philosophy in action." />
        <div className="grid two">
          {community.map((c) => (
            <article key={c.title} className="card com">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function linkFor(c) {
  if (c.href) return c.href;
  if (c.type === "Email") return `mailto:${c.val}`;
  if (c.type === "LinkedIn") return `https://${c.sub}`;
  return undefined;
}

function Contact() {
  return (
    <section id="contact" className="band white">
      <div className="wrap">
        <Head n={9} label="Contact" title="Let's connect"
          intro="For consultancy assignments, reach out through Heron Consults. For academic collaboration, speaking engagements or research partnerships, contact him directly." />
        <div className="contact-grid">
          <div className="contact-list">
            {contacts.map((c) => {
              const href = linkFor(c);
              const Tag = href ? "a" : "div";
              return (
                <Tag key={c.type} className="contact-item" {...(href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {})}>
                  <span className="ci-type">{c.type}</span>
                  <span className="ci-val">{c.val}</span>
                  {c.sub && <span className="ci-sub">{c.sub}</span>}
                </Tag>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} <b>Dr James Kintu</b> · Governance · Development · Academia · Kampala, Uganda</p>
        <p className="credit">Website by <a href="https://marktyson.vercel.app" target="_blank" rel="noreferrer">Mark Tyson</a></p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Career />
        <Programmes />
        <Research />
        <Publications />
        <Credentials />
        <Community />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

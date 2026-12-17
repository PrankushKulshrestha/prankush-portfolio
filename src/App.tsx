import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, Asterisk, Award, BrainCircuit, Database,
  GraduationCap, Layers3, Linkedin, Mail, Menu, Moon, Network, ScanLine, Sun, X,
} from 'lucide-react';
import SkillExplorer from './components/SkillExplorer';
import ProjectModal from './components/ProjectModal';
import { achievements, leadership, profile, projects, type Project } from './data/portfolio';
import './styles.css';

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
];

function SectionTitle({ index, kicker, title, accent }: { index: string; kicker: string; title: string; accent?: string }) {
  return (
    <div className="section-title">
      <div className="section-title-meta"><span className="section-index">{index}</span><span>{kicker}</span></div>
      <h2>{title}{accent && <em>{accent}</em>}</h2>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <motion.button
      className={`project-card accent-${project.accent} ${project.featured ? 'featured' : ''}`}
      onClick={() => onOpen(project)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.995 }}
      aria-label={`Open case study: ${project.title}`}
    >
      <div className="project-card-top">
        <span className="project-number">/{project.number}</span>
        <span className="project-type">{project.type}</span>
        <span className="project-open"><ArrowUpRight size={17} /></span>
      </div>
      <div className="project-art" aria-hidden="true">
        {project.id === 'crm-helpdesk' ? (
          <div className="crm-art">
            <div className="crm-art-sidebar"><i /><i /><i /><i /><i /></div>
            <div className="crm-art-body">
              <div className="crm-art-header"><b>SUPPORT / OVERVIEW</b><span>LIVE UPDATES</span></div>
              <div className="crm-art-metrics"><i /><i /><i /></div>
              <div className="crm-art-chart"><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><svg viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M0 62 C30 52 36 66 68 43 S110 56 136 30 S178 40 200 17 S256 32 300 4" /></svg></div>
              <div className="crm-art-table"><i /><i /><i /></div>
            </div>
          </div>
        ) : project.id === 'emotion-ai' ? (
          <div className="neural-art"><div className="neural-orbit orbit-a"/><div className="neural-orbit orbit-b"/><div className="neural-core"><BrainCircuit size={34} /></div><span className="node node-a"/><span className="node node-b"/><span className="node node-c"/><span className="node node-d"/><span className="neural-label label-a">AUDIO</span><span className="neural-label label-b">VIDEO</span><span className="neural-label label-c">EEG</span></div>
        ) : project.id === 'document-intelligence' ? (
          <div className="document-art"><div className="doc-sheet"><div className="doc-stamp">OCR / PEWC v2</div><i className="doc-line long"/><i className="doc-line"/><i className="doc-line medium"/><div className="doc-handwriting">Recognise<br/>the fragment.</div><i className="doc-line short"/><div className="doc-boxes"><i/><i/><i/><i/></div></div><div className="doc-scan"/></div>
        ) : (
          <div className="fennec-art"><div className="fennec-ring ring-one"/><div className="fennec-ring ring-two"/><div className="fennec-center"><Asterisk size={29}/></div><span className="fennec-label fen-label-one">EXPLORE</span><span className="fennec-label fen-label-two">ADAPT</span><span className="fennec-label fen-label-three">OPTIMIZE</span></div>
        )}
      </div>
      <div className="project-card-copy">
        <div className="project-card-title-row"><h3>{project.title}</h3><span className="project-period">{project.period}</span></div>
        <p>{project.summary}</p>
        <div className="project-card-bottom">
          <div className="project-mini-tags">{project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}{project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}</div>
          <span className="view-case">CASE STUDY <ArrowUpRight size={13}/></span>
        </div>
      </div>
    </motion.button>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const savedTheme = window.localStorage.getItem('portfolio-theme');
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
    } catch {
      return 'dark';
    }
  });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f3ef' : '#11161d');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The theme still works for this session when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const fadeUp = reduceMotion
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <div className="site-shell">
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Prankush — home">
          <span className="brand-symbol">P<span>.</span></span>
          <span className="brand-name">PRANKUSH<br/><small>KULSHRESTHA</small></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <a href={item.href} key={item.href} onClick={() => setMobileMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <div className="header-right">
          <span className="header-status"><i/> SOFTWARE ENGINEERING · AI RESEARCH</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            <span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>
          <a className="header-contact" href="#contact">CONTACT <ArrowUpRight size={14}/></a>
          <button className="menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation">{mobileMenuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" />
          <div className="hero-content page-width">
            <motion.div className="hero-copy" {...fadeUp}>
              <div className="hero-kicker"><span className="pulse-dot"/> COMPUTER SCIENCE & ENGINEERING (AI) <b>·</b> NSUT</div>
              <h1>BUILDING<br/>SYSTEMS THAT<br/><span className="headline-outline">THINK<span className="lime-dot">.</span></span></h1>
              <p className="hero-description">{profile.intro} <strong>{profile.summary}</strong></p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Selected technical work <ArrowUpRight size={16}/></a>
                <a className="button button-ghost" href="#research">Research & evaluation <ArrowDownRight size={16}/></a>
              </div>
              <div className="hero-bottom-meta"><span><ScanLine size={14}/> {profile.location.toUpperCase()}</span><span><span className="meta-divider"/> {profile.graduation.toUpperCase()}</span><span><span className="meta-divider"/> CGPA {profile.cgpa}</span></div>
            </motion.div>

            <motion.aside className="hero-visual profile-panel" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} aria-label="Selected engineering experience">
              <div className="visual-topline"><span>PROFILE / SELECTED EXPERIENCE</span><span>PK—001</span></div>
              <div className="profile-metrics">
                <div><strong>200+</strong><span>source files</span></div>
                <div><strong>50+</strong><span>REST API endpoints</span></div>
                <div><strong>10</strong><span>MongoDB collections</span></div>
                <div><strong>19</strong><span>Google Cloud skill badges</span></div>
              </div>
              <div className="profile-focus">
                <span className="eyebrow">AREAS OF WORK</span>
                <div><Layers3 size={16}/><span>Full-stack applications & backend integrations</span></div>
                <div><BrainCircuit size={16}/><span>Multimodal AI systems & model evaluation</span></div>
                <div><Database size={16}/><span>Asynchronous data and email pipelines</span></div>
                <div><Network size={16}/><span>Optimization & benchmark analysis</span></div>
              </div>
              <div className="visual-bottomline"><span>ENGINEERING · RESEARCH · EVALUATION</span><span className="visual-coordinates">DELHI / INDIA</span></div>
            </motion.aside>
          </div>
          <div className="hero-footer page-width"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i/></div><span className="hero-footer-right">SELECTED WORK · TECHNICAL SKILLS · BACKGROUND</span></div>
        </section>

        <section className="intro-strip">
          <div className="page-width intro-strip-inner">
            <span className="strip-label">ENGINEERING FOCUS</span>
            <p>Translating unstructured data into <em>structured workflows</em>, integrating APIs, debugging AI pipelines and evaluating model performance.</p>
            <span className="strip-mark"><Asterisk size={25}/></span>
          </div>
        </section>

        <section className="work-section section-pad page-width" id="work">
          <SectionTitle index="01" kicker="SELECTED TECHNICAL PROJECTS" title="Work &" accent=" contributions." />
          <div className="section-intro-row">
            <p>Four projects from the résumé, spanning full-stack application architecture, document restoration, multimodal learning and optimization.</p>
            <span className="section-side-note">SELECT A PROJECT<br/>TO VIEW ITS CASE STUDY <ArrowDownRight size={17}/></span>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setActiveProject}/>) }
          </div>
          <div className="work-footnote"><span className="tiny-dot"/> FOUR SELECTED PROJECTS <span className="footnote-rule"/> DETAIL FROM THE RÉSUMÉ</div>
        </section>

        <section className="research-section section-pad" id="research">
          <div className="page-width">
            <SectionTitle index="02" kicker="RESEARCH & EXPERIMENTAL EVALUATION" title="Measured" accent=" outcomes." />
            <div className="section-intro-row research-section-intro">
              <p>The research work is presented through its methods, evaluation setup and reported results. Each metric below is tied to the specific experiment described in the résumé.</p>
              <span className="section-side-note">METHODS · EVALUATION<br/>RESULTS IN CONTEXT</span>
            </div>
            <div className="research-overview-grid">
              <motion.article className="research-detail-card research-document" {...fadeUp}>
                <div className="research-card-top"><span>01 / DOCUMENT RESTORATION</span><ScanLine size={18}/></div>
                <h3>PEWC v2</h3>
                <p>Fragment-aware word prediction and confidence-aware OCR correction developed after reproducing and debugging the DocRevive OCR and diffusion-restoration pipeline.</p>
                <div className="research-result-list">
                  <div><strong>33.9% <ArrowUpRight size={13}/> 50.8%</strong><span>Mean exact match across ten visibility conditions</span></div>
                  <div><strong>86.5%</strong><span>Accuracy on a synthetic OCR-noise benchmark</span></div>
                  <div><strong>78.5% <ArrowUpRight size={13}/> 93.8%</strong><span>Page-level word accuracy on Through Dust</span></div>
                </div>
                <div className="research-tags"><span>RoBERTa scoring</span><span>Visible-character constraints</span><span>Pseudo-log-likelihood reranking</span></div>
              </motion.article>

              <motion.article className="research-detail-card research-multimodal" {...fadeUp}>
                <div className="research-card-top"><span>02 / MULTIMODAL LEARNING</span><BrainCircuit size={18}/></div>
                <h3>Emotion recognition</h3>
                <p>Gated audio-visual fusion and a co-developed EEG, audio and video framework using modality-specific encoders and experts.</p>
                <div className="research-dual-results">
                  <div><strong>92.59%</strong><span>RAVDESS audio-visual accuracy</span></div>
                  <div><strong>96.98%</strong><span>Tri-modal accuracy</span></div>
                </div>
                <div className="research-f1"><strong>0.9695</strong><span>Mean participant macro-F1 across 42 participants</span></div>
                <div className="research-tags"><span>WavLM</span><span>ConvNeXt V2</span><span>Rank-8 LoRA</span><span>CLIP / DINOv2</span><span>Multi-stream EEG</span></div>
              </motion.article>

              <motion.article className="research-detail-card research-optimization" {...fadeUp}>
                <div className="research-card-top"><span>03 / METAHEURISTIC OPTIMIZATION</span><Asterisk size={18}/></div>
                <h3>Fennec Fox Optimization</h3>
                <p>Adaptive strategy selection for a population-based optimization algorithm, evaluated against established optimizers on CEC benchmark problems.</p>
                <div className="optimization-flow">
                  <div><span>METHOD</span><b>Adaptive strategy selection</b></div>
                  <div><span>BENCHMARK</span><b>CEC test problems</b></div>
                  <div><span>EVALUATION</span><b>Convergence · solution quality · stability</b></div>
                </div>
              </motion.article>
            </div>
            <p className="research-disclaimer">Reported values are specific to the datasets, benchmarks and evaluation protocols named above; they should not be interpreted as universal performance guarantees.</p>
          </div>
        </section>

        <section className="skills-section section-pad page-width" id="skills">
          <SectionTitle index="03" kicker="TECHNICAL SKILLS / RÉSUMÉ INVENTORY" title="Technical" accent=" toolkit." />
          <div className="section-intro-row skills-intro">
            <p>Every technology and engineering area in the résumé is represented below. Select a category or search within it to inspect individual skills.</p>
            <span className="section-side-note">6 SKILL GROUPS<br/>45 LISTED SKILLS & TOOLS</span>
          </div>
          <SkillExplorer />
          <div className="stack-manifest">
            <span>COMPLETE SKILLS INVENTORY</span>
            <div><b>PROGRAMMING</b> Python · C++ · TypeScript · JavaScript · SQL · Data Structures and Algorithms</div>
            <div><b>SOFTWARE ENGINEERING</b> REST APIs · Backend Architecture · Object-Oriented Programming · API Integration · Asynchronous Processing · JWT · RBAC</div>
            <div><b>AI & MACHINE LEARNING</b> PyTorch · Deep Learning · Multimodal Learning · Representation Learning · Neural Networks · Model Evaluation</div>
            <div><b>BACKEND & DATA</b> Node.js · Express.js · FastAPI · Socket.IO · MongoDB · MySQL · IMAP · SMTP · Mailparser · Nodemailer</div>
            <div><b>CLOUD & DEVELOPER TOOLS</b> Google Cloud Platform · Compute Engine · Cloud Run · App Engine · BigQuery · Cloud Storage · Kubernetes · Vercel · Render · Linux · Git · Bruno</div>
            <div><b>FRONTEND</b> React · Next.js · Tailwind CSS · Vite</div>
          </div>
        </section>

        <section className="journey-section section-pad page-width" id="background">
          <SectionTitle index="04" kicker="EDUCATION / ACHIEVEMENTS / LEADERSHIP" title="Background &" accent=" recognition." />
          <div className="journey-grid">
            <div className="education-card">
              <div className="education-card-top"><span className="eyebrow">EDUCATION</span><GraduationCap size={21}/></div>
              <span className="education-year">EXPECTED MAY 2028</span>
              <h3>Netaji Subhas<br/>University of Technology</h3>
              <p>{profile.degree}</p>
              <div className="education-meta"><div><span>CGPA</span><b>{profile.cgpa}</b></div><div><span>STATUS</span><b>Undergraduate</b></div></div>
              <div className="education-school-list"><div><span>CLASS XII / CBSE</span><b>{profile.classXII}</b><small>{profile.schoolXII}</small></div></div>
            </div>
            <div className="background-right">
              <div className="background-block">
                <div className="background-block-heading"><span className="eyebrow">ACHIEVEMENTS</span><Award size={18}/></div>
                {achievements.map((item) => <div className="background-list-item" key={item.title}><span className="background-list-mark"/><div><h4>{item.title}</h4><p>{item.detail}</p></div></div>)}
              </div>
              <div className="background-block leadership-block">
                <div className="background-block-heading"><span className="eyebrow">LEADERSHIP</span><Layers3 size={18}/></div>
                {leadership.map((item) => <div className="background-list-item" key={item.title}><span className="background-list-mark"/><div><h4>{item.title}</h4><p>{item.detail}</p></div></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-grid-bg"/>
          <div className="page-width contact-inner">
            <span className="eyebrow"><Mail size={15}/> CONTACT / PROFESSIONAL LINKS</span>
            <h2>Let’s<br/>connect<span>.</span></h2>
            <p>For conversations around software engineering, backend systems, applied AI, research and technical collaboration.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={16}/> {profile.email} <ArrowUpRight size={15}/></a>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Linkedin size={15}/></a>
              <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
            </div>
            <div className="contact-bottom"><span>BASED IN {profile.location.toUpperCase()}</span><span>CS (AI) · NSUT · EXPECTED MAY 2028</span><a href="#home">BACK TO TOP <ArrowUpRight size={14}/></a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="footer-brand" href="#home">P<span>.</span></a>
          <span>© {new Date().getFullYear()} PRANKUSH KULSHRESTHA</span>
          <span>SOFTWARE ENGINEERING · AI RESEARCH</span>
          <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"> <ArrowUpRight size={16}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={16}/></a></div>
        </div>
      </footer>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)}/>
    </div>
  );
}

export default App;

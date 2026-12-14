import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Menu, X, Copy, Check, Code2, ScanLine, Cloud, File, Folder, ExternalLink, MoveUpRight, Sun, Moon, ShieldCheck, Activity, Bot, Wrench, UserRound } from 'lucide-react';
import StrokeText from './components/StrokeText';
import LatticeLoader from './components/LatticeLoader';
import DeveloperCard from './components/DeveloperCard';
import SkillsSection from './components/SkillsSection';
import AnimatedHeading from './components/AnimatedHeading';
import { internship, profile, projects } from './data';
const HalftoneReveal = lazy(() => import('./components/HalftoneReveal'));
const categories = ['All projects','AI / ML','Full stack','Automation','Data','Games'];
const outward = { target:'_blank', rel:'noopener noreferrer' };
function ProjectVisual({ type }) {
  if (type === 'fraud') return <div className="project-art art-fraud" aria-label="Illustrative real-time fraud detection graphic"><div className="art-toolbar"><span>SECURELYTICS</span><ShieldCheck size={16}/></div><div className="txn-stream"><div className="txn-row"><span>TXN 4821</span><b>$42.10</b><em className="ok">APPROVE</em></div><div className="txn-row flagged"><span>TXN 4822</span><b>$1,980.00</b><em className="block">BLOCK</em></div><div className="txn-row"><span>TXN 4823</span><b>$7.65</b><em className="ok">APPROVE</em></div></div><span className="art-caption"><span className="small-dot"/> SCORED IN ~9 MS</span></div>;
  if (type === 'surface') return <div className="project-art art-surface" aria-label="Illustrative volatility surface forecast graphic"><div className="art-toolbar"><span>NEURAVOL</span><Activity size={16}/></div><div className="vol-grid">{[38,52,64,58,46,40,34,30,44,60,74,66,52,42,24,36,50,62,56,44,36].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><span className="art-caption">NIFTY 50 · IV SURFACE · 1D / 5D / 20D</span></div>;
  if (type === 'agent') return <div className="project-art art-agent" aria-label="Illustrative AI support agent graphic"><div className="art-toolbar"><span>AGENT HARNESS</span><Bot size={16}/></div><div className="chat-stack"><div className="chat-bubble customer"><UserRound size={12}/> Where is order #1042?</div><div className="chat-bubble tool"><Wrench size={11}/> lookup_order · safety check ✓</div><div className="chat-bubble agent"><Bot size={12}/> It ships tomorrow.</div></div><span className="art-caption"><span className="small-dot"/> SHOP CHAT · ADMIN PANEL · 460+ TESTS</span></div>;
  if (type === 'vision') return <div className="project-art art-vision" aria-label="Illustrative currency detection graphic"><div className="art-toolbar"><span>NOTEPROOF</span><ScanLine size={16}/></div><div className="banknote"><span>RESERVE BANK OF INDIA</span><b>₹ 500</b><div className="note-lines"/><span>FIVE HUNDRED RUPEES</span></div><div className="scan-frame"><i/><i/><i/><i/></div><span className="art-caption"><span className="small-dot"/> CURRENCY DETECTION</span></div>;
  if (type === 'files') return <div className="project-art art-files" aria-label="Illustrative file sharing graphic"><div className="art-toolbar"><span>fileflux<span className="orange">.</span></span><ArrowUpRight size={16}/></div><div className="file-sheet sheet-back"/><div className="file-sheet"><File size={34}/><b>big-ideas.zip</b><span>READY TO SHARE</span><div className="mini-track"/></div><div className="file-label"><Check size={13}/> Your files. On your terms.</div></div>;
  return <div className="project-art art-cloud" aria-label="Illustrative cloud storage graphic"><div className="art-toolbar"><span>NIMBUS</span><Cloud size={17}/></div><div className="cloud-orbit"><div className="orbit-line"/><Cloud size={90} strokeWidth={1}/><span className="orbit-node node-one"><Folder size={20}/></span><span className="orbit-node node-two"><File size={20}/></span><span className="orbit-node node-three"><Code2 size={20}/></span></div><span className="art-caption">A NEW SPACE FOR YOUR FILES</span></div>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={ref} className="project-dialog" aria-label={`${project.name} project details`} onCancel={onClose} onClick={e => { if(e.target === ref.current) onClose(); }}>
    <button className="icon-button dialog-close" onClick={onClose} aria-label="Close project details"><X/></button>
    <span className="eyebrow">{project.category} / PROJECT NOTES</span><h2>{project.name}</h2><p className="dialog-intro">{project.description}</p>
    <ul className="project-details">{project.details.map(x => <li key={x}>{x}</li>)}</ul>
    <div className="tags">{project.stack.map(x => <span key={x}>{x}</span>)}</div>
    <div className="dialog-links">{project.github && <a className="button primary" href={project.github} {...outward}>View source <Github size={18}/></a>}{project.demo && <a className="button secondary" href={project.demo} {...outward}>Live demo <ExternalLink size={18}/></a>}</div>
    {!project.github && <p className="source-note">Public source link is not available yet.</p>}<p className="source-note">Project information: {project.source}</p>
  </dialog>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All projects');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f3f5fa' : '#151515'); try { localStorage.setItem('theme', theme); } catch {} }, [theme]);
  const light = theme === 'light';
  const ink = light ? '#0b1530' : '#f0ebdf';
  const accentInk = light ? '#2346e8' : '#ff6a3d';
  useEffect(() => { let alive = true; document.fonts.ready.then(() => { if(alive) setReady(true); }); return () => { alive=false; }; }, []);
  useEffect(() => {
    if(!ready) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), {threshold:0.08});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [ready,filter,expanded]);
  async function copyEmail() { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false),2200); } catch { window.location.href = `mailto:${profile.email}`; } }
  const visible = projects.filter(p => filter === 'All projects' || p.category === filter);
  const listed = expanded ? visible : visible.slice(0,6);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    {!ready && <div className="loading-screen"><span className="wordmark">dp<span>.</span></span><LatticeLoader label="Loading portfolio" status="working" pattern="orbit" color={light ? '#0b1530' : '#f4f1ea'}/></div>}
    <header className="site-header"><a className="wordmark" href="#home" aria-label="Darshan Palkar home">dp<span>.</span></a>
      <nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation"><a href="#work" onClick={()=>setMenu(false)}>Work <span>01</span></a><a href="#about" onClick={()=>setMenu(false)}>About <span>02</span></a><a href="#skills" onClick={()=>setMenu(false)}>Skills <span>03</span></a><a href="#experience" onClick={()=>setMenu(false)}>Journey <span>04</span></a><a href="#contact" className="nav-contact" onClick={()=>setMenu(false)}>Let’s talk <ArrowUpRight size={16}/></a></nav>
      <div className="header-actions"><button className="icon-button theme-toggle" onClick={()=>setTheme(light?'dark':'light')} aria-label={light?'Switch to dark theme':'Switch to light theme'} title={light?'Dark theme':'Light theme'}>{light?<Moon size={19}/>:<Sun size={19}/>}</button>
      <button className="icon-button menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </header>
    <main id="main"><section id="home" className="hero section-shell">
      <div className="hero-copy"><div className="availability"><span className="status-dot"/> OPEN TO INTERNSHIPS & OPPORTUNITIES</div>
        <p className="hello">Hey there, I’m Darshan</p>
        <h1 aria-label="Software Developer">{ready ? <><StrokeText className="hero-stroke hero-software" text="Software" trigger="hover" key={`s-${theme}`} strokeColor={ink} fillColor={ink} fontSize={128} fontWeight={600} letterSpacing={-7} drawDuration={1.25} fillDelay={0.12} stagger={0.04}/><StrokeText className="hero-stroke" text="Developer" trigger="hover" key={`d-${theme}`} strokeColor={accentInk} fillColor={accentInk} fontSize={128} fontWeight={600} letterSpacing={-7} drawDuration={1.25} fillDelay={0.12} stagger={0.04}/></> : <><span className="headline-line">Software</span><span className="headline-line">Developer</span></>}</h1>

        <p className="hero-description">I turn complex problems into thoughtful digital experiences. Building across <strong>AI, backend systems,</strong> and <strong>automation.</strong></p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowUpRight size={19}/></a><a className="resume-link" href={profile.resume} download>Download résumé <Download size={17}/></a></div>
        <div className="hero-social"><span>FIND ME ON</span><a href={profile.github} {...outward} aria-label="Darshan on GitHub"><Github size={18}/></a><a href={profile.linkedin} {...outward} aria-label="Darshan on LinkedIn"><Linkedin size={18}/></a><div className="social-line"/><span>BASED IN MAHARASHTRA, INDIA</span></div>
      </div>
      {profile.heroVisual !== 'halftone' ? <DeveloperCard theme={theme}/> : <div className="portrait-composition"><div className="portrait-top"><span>THE PERSON BEHIND THE CODE</span><MoveUpRight size={19}/></div><div className="portrait-frame" style={{backgroundImage:`url("${profile.portrait || '/portrait-placeholder.svg'}")`}} role="img" aria-label={profile.portrait?'Portrait of Darshan Palkar':'Darshan Palkar monogram, awaiting personal photo'}><Suspense fallback={<div className="portrait-loading"><LatticeLoader label="Loading visual" color="#f4f1ea"/></div>}><HalftoneReveal src={profile.portrait || '/portrait-placeholder.svg'} mode="mono" shape="dot" cellSize={6} angle={45} inkColor="#f4f1ea" paperColor="#151515" revealRadius={160} dotScale={1} contrast={1.1} brightness={0} invert={false} roughness={0} misregistration={0} fit="contain" accentColor="#ff6a3d" softness={0.6} linger={1.2} reverse={false} wander={false} clickBurst intro/></Suspense><span className="portrait-tag">{profile.portrait?'HOVER / TAP TO REVEAL':'PERSONAL PHOTO COMING SOON'}</span></div><div className="portrait-bottom"><span>AI / ML · FULL STACK · AUTOMATION</span><span className="crosshair" aria-hidden="true">+</span></div></div>}
      <div className="hero-bottom"><span>CURIOUS BY NATURE. BUILDER BY CHOICE.</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={15}/></a></div>
    </section>
    <div className="expertise-strip"><span>ARTIFICIAL INTELLIGENCE</span><i aria-hidden="true">·</i><span>FULL-STACK DEVELOPMENT</span><i aria-hidden="true">·</i><span>WORKFLOW AUTOMATION</span><i aria-hidden="true">·</i><span>DATA & INSIGHTS</span></div>
    <section id="work" className="work section-shell section-padding"><div className="section-heading reveal"><div><p className="eyebrow"><span>01 /</span> SELECTED WORK</p><AnimatedHeading text="Ideas into" accent="impact."/></div><p>A selection of things I’ve built.<br/>From first principles to working products.</p></div>
      <div className="featured-grid">{projects.slice(0,3).map((p,i)=><article className="featured-card reveal" key={p.id}><button className="project-visual-button" aria-label={`Explore ${p.name}`} onClick={()=>setSelected(p)}><ProjectVisual type={p.visual}/><span className="project-hover"><ArrowUpRight size={23}/></span></button><div className="project-meta"><span>0{i+1} / {p.category.toUpperCase()}</span><button className="project-title-button" onClick={()=>setSelected(p)}><h3>{p.name}</h3><ArrowUpRight size={23}/></button><p>{p.description}</p><div className="tags">{p.stack.slice(0,3).map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div>
      <div className="work-index"><div className="index-header"><h3>The project collection<span>{projects.length.toString().padStart(2,'0')}</span></h3><a className="text-link" href={profile.github} {...outward}>Visit GitHub <Github size={17}/></a></div><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={filter===c} className={filter===c?'active':''} onClick={()=>{setFilter(c);setExpanded(false);}}>{c}</button>)}</div><div className="project-list">{listed.map(p=><button className="project-row" key={p.id} onClick={()=>setSelected(p)}><span className="row-category">{p.category}</span><span className="row-info"><b>{p.name}</b><span>{p.subtitle}</span></span><span className="row-stack">{p.stack.slice(0,2).join(' / ') || 'Source on GitHub'}</span><ArrowUpRight size={21}/></button>)}</div>{visible.length>6 && <button className="collection-toggle" onClick={()=>setExpanded(!expanded)}>{expanded?'Show fewer projects':`Explore all ${visible.length} projects`}<ArrowDown size={16} className={expanded?'rotate':''}/></button>}</div>
    </section>
    <section id="about" className="about section-shell section-padding"><div className="about-intro reveal"><div><p className="eyebrow"><span>02 /</span> A LITTLE ABOUT ME</p><AnimatedHeading text="Always curious." accent="Always building." multiline/></div><div className="about-copy"><p>I’m an Information Technology undergraduate at Vidyalankar Institute of Technology, Mumbai, working at the intersection of intelligent systems and practical software.</p><p>I enjoy the whole process: understanding a problem, shaping an approach, and building something people can actually use. Outside the code, I lead finance and sponsorship at GDG on Campus VIT.</p><a className="text-link" href={profile.resume} download>Get the full story <Download size={17}/></a></div></div><div className="facts reveal"><div><b>2028<span>↗</span></b><span>EXPECTED B.TECH GRADUATION</span></div><div><b>15+<span>↗</span></b><span>END-TO-END PROJECTS</span></div><div><b>100+<span>↗</span></b><span>MEMBER GDG COMMUNITY</span></div></div>
    </section>
    <SkillsSection theme={theme}/>
    <section id="experience" className="journey section-shell section-padding"><div className="section-heading reveal"><div><p className="eyebrow"><span>04 /</span> THE JOURNEY SO FAR</p><AnimatedHeading text="Beyond the" accent="keyboard."/></div><p>Learning, leading, and showing up.</p></div><div className="journey-layout"><div className="timeline"><article className="timeline-item reveal"><span className="timeline-date">{internship.date}</span><h3>{internship.title}</h3><h4>{internship.org}</h4><p>{internship.text}</p></article><article className="timeline-item reveal"><span className="timeline-date">2025 — PRESENT</span><h3>Finance & Sponsorship Lead</h3><h4>Google Developer Groups on Campus · VIT</h4><p>Owning sponsorship outreach, financial planning, and event operations. Working with technical teams and partners to make developer community events happen.</p></article><article className="timeline-item reveal"><span className="timeline-date">COMMUNITY & SERVICE</span><h3>Social Service Intern</h3><h4>Wag-a-Bond Charitable Trust</h4><p>Supporting animal welfare outreach, adoption drives, fundraising, and volunteer campaigns.</p></article><article className="timeline-item reveal"><span className="timeline-date">EXPECTED 2028</span><h3>B.Tech · Information Technology</h3><h4>Vidyalankar Institute of Technology, Mumbai</h4><p>HSC: 75% · Orchid Global School, 2024<br/>SSC: 88.60% · K.E.S. English Medium School, 2022</p></article></div><aside className="recognition reveal"><span className="eyebrow">CONTINUOUSLY LEARNING</span><h3>A few milestones.</h3><div className="milestone"><b>Smart India Hackathon 2025</b><p>Cleared institute-level screening and advanced through evaluation.</p></div><div className="milestone"><b>VIT Under25 Summit</b><p>Team Lead for a 70-member committee, overseeing sponsorships and event operations.</p></div><div className="milestone"><b>Aavishkar 2025</b><p>Participated in the research and innovation competition.</p></div><span className="eyebrow cert-label">CERTIFICATIONS</span><ul className="certifications"><li>Oracle Java Foundations</li><li>Programming in Java · NPTEL, IIT Kharagpur</li><li>Python for Data Science · IBM</li><li>NISM · Securities Market</li><li>Social Service Internship · Wag-a-Bond</li></ul></aside></div></section>
    <section id="contact" className="contact section-shell section-padding"><p className="eyebrow"><span>05 /</span> WHAT’S NEXT?</p><div className="contact-main"><AnimatedHeading text="Let’s build" accent="something great." multiline/><a className="contact-arrow" href={`mailto:${profile.email}`} aria-label="Email Darshan Palkar"><ArrowUpRight size={66} strokeWidth={1.3}/></a></div><div className="contact-bottom"><div><p>Have an opportunity, an idea, or just a hello?<br/>I’d love to hear from you.</p><div className="email-line"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="icon-button" onClick={copyEmail} aria-label={copied?'Email copied':'Copy email address'}>{copied?<Check size={19}/>:<Copy size={19}/>}</button></div><span className="copy-status" role="status">{copied?'Email copied to clipboard':''}</span></div><div className="contact-links"><a href={profile.github} {...outward}>GitHub <ArrowUpRight size={19}/></a><a href={profile.linkedin} {...outward}>LinkedIn <ArrowUpRight size={19}/></a><a href={profile.resume} download>Résumé <Download size={18}/></a></div></div></section>
    </main><footer className="footer section-shell"><a className="wordmark" href="#home" aria-label="Back to top">dp<span>.</span></a><span>© {new Date().getFullYear()} Darshan Palkar</span><span>BUILT WITH CURIOSITY & INTENTION</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15}/></a></footer>
    {selected && <ProjectDialog project={selected} onClose={()=>setSelected(null)}/>}
  </>;
}

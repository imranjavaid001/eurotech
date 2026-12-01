import Image from "next/image";
import {
  ArrowDownRight, ArrowRight, BarChart3, Bot, Cpu, CalendarDays, Check,
  CheckCircle2, ChevronDown, ClipboardCheck, Code2, FileText, Globe2, Handshake,
  Linkedin, Mail, MapPin, Menu, Play, ShieldCheck, Sparkles, UsersRound, Phone,
} from "lucide-react";

const solutions = [
  { icon: Cpu, number: "01", title: "AI-Powered Technology Solutions", description: "Make intelligence work for your business.", items: ["AI integration", "Generative AI", "Intelligent automation", "AI transformation"] },
  { icon: Code2, number: "02", title: "Software Engineering & Digital Transformation", description: "Build what’s next, with confidence.", items: ["Modern applications", "APIs & microservices", "Cloud solutions", "System integration"] },
  { icon: ShieldCheck, number: "03", title: "AI-Powered Quality Engineering", description: "Quality built into every step.", items: ["Test automation", "Playwright & Robot Framework", "CI/CD integration", "Quality at scale"] },
  { icon: UsersRound, number: "04", title: "Global Technology Resources", description: "The right people, wherever you are.", items: ["Specialist consultants", "Dedicated teams", "Flexible engagement", "Global delivery"] },
];

const industries = [
  { title: "Fintech & Financial Services", image: "/images/finance.jpg", label: "01 / FINANCIAL SERVICES" },
  { title: "Energy & Utilities", image: "/images/energy.jpg", label: "02 / ENERGY" },
  { title: "E-commerce & Retail", image: "/images/retail.jpg", label: "03 / COMMERCE" },
  { title: "Banking & Enterprise Applications", image: "/images/banking.jpg", label: "04 / ENTERPRISE" },
];

const steps = [
  { icon: FileText, title: "Requirements", detail: "Ingestion" },
  { icon: Bot, title: "AI Analysis", detail: "" },
  { icon: ClipboardCheck, title: "Test Cases", detail: "Generation" },
  { icon: UsersRound, title: "Review &", detail: "Approval" },
  { icon: Play, title: "Automated", detail: "Execution" },
  { icon: BarChart3, title: "Reporting &", detail: "Insights" },
];

const toolkits = [
  { name: "AI & Agentic Development", tools: ["Claude", "GitHub Copilot", "Cursor", "MCP", "LangGraph", "LangSmith"] },
  { name: "QA & Test Automation", tools: ["Playwright", "Robot Framework", "Appium", "BrowserStack", "qTest", "Postman"] },
  { name: "DevOps & Cloud", tools: ["Azure DevOps", "GitHub Actions", "Docker", "Kubernetes"] },
  { name: "Engineering", tools: ["Python", "TypeScript"] },
  { name: "Security Testing", tools: ["OWASP ZAP", "Burp Suite"] },
  { name: "Observability", tools: ["OpenTelemetry"] },
];
const COPYRIGHT_YEAR = "2026";

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`section-label${light ? " light" : ""}`}><span />{children}</div>;
}
function ArrowButton({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return <a className={`button${outline ? " button-outline" : ""}`} href={href}>{children}<ArrowRight size={16} aria-hidden="true" /></a>;
}
function ArrowUpRightIcon() { return <ArrowRight size={18} className="arrow-diagonal" aria-hidden="true" />; }

export default function Home() {
  return (
    <main>
      <div className="hero-shell" id="top">
        <header className="site-header container">
          <a className="brand brand-dark" href="#top" aria-label="Eurotech Solutions home"><Image src="/images/logo-dark.png" alt="Eurotech Solutions" width={2000} height={667} priority /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#solutions">Solutions <ChevronDown size={13} /></a><a href="#industries">Industries <ChevronDown size={13} /></a>
            <a href="#expertise">Resources <ChevronDown size={13} /></a><a href="#about">About</a><a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href="#consultation">Let&apos;s talk <ArrowRight size={15} /></a>
          <details className="mobile-menu"><summary aria-label="Open navigation"><Menu size={25} /></summary><nav aria-label="Mobile navigation">
            <a href="#solutions">Solutions</a><a href="#industries">Industries</a><a href="#expertise">Resources</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#consultation">Book a call</a>
          </nav></details>
        </header>
        <section className="hero container">
          <div className="hero-copy"><div className="hero-eyebrow"><span className="pulse-dot" /> TECHNOLOGY WITH PURPOSE <span className="eyebrow-line" /> BUILT FOR WHAT&apos;S NEXT</div>
            <h1>Build smarter.<br />Automate everything.<br /><span>Deliver with confidence.</span></h1>
            <p>We empower organisations through AI-powered technology, intelligent automation and world-class quality engineering.</p>
            <div className="hero-actions"><ArrowButton href="#consultation">Book a free discovery call</ArrowButton><ArrowButton href="#solutions" outline>Explore our solutions</ArrowButton></div>
          </div>
          <div className="hero-note"><span /><p>We engineer intelligent technology.<br />We automate quality.<br /><strong>We deliver global expertise.</strong></p></div>
          <div className="hero-index"><span>01</span> / 04 <div /><span>SCROLL TO EXPLORE</span> <ArrowDownRight size={15} /></div>
        </section>
      </div>
      <div className="trust-strip"><div className="container trust-inner">
        <div><Cpu /><span>AI-Powered<br /><strong>Solutions</strong></span></div><div><ShieldCheck /><span>Enterprise<br /><strong>QA Automation</strong></span></div>
        <div><Globe2 /><span>Global<br /><strong>Experts</strong></span></div><div><Handshake /><span>Digital<br /><strong>Transformation</strong></span></div>
      </div></div>
      <section className="section solutions-section" id="solutions"><div className="container">
        <div className="section-heading heading-split"><div><SectionLabel>OUR SOLUTIONS</SectionLabel><h2>Technology that moves<br />your business <em>forward.</em></h2></div><div className="heading-side"><p>From AI-driven solutions to enterprise software engineering, we help you innovate, automate and scale.</p><a className="text-link" href="#contact">Discover what we do <ArrowRight size={16} /></a></div></div>
        <div className="solutions-grid">{solutions.map(({ icon: Icon, number, title, description, items }) => <article className="solution-card" key={number}><div className="card-top"><div className="solution-icon"><Icon size={28} strokeWidth={1.7} /></div><span>{number} / 04</span></div><h3>{title}</h3><p>{description}</p><ul>{items.map(item => <li key={item}><Check size={13} />{item}</li>)}</ul><a href="#contact" aria-label={`Enquire about ${title}`} className="card-arrow"><ArrowUpRightIcon /></a></article>)}</div>
      </div></section>
      <section className="section industries-section" id="industries"><div className="container">
        <div className="section-heading heading-split"><div><SectionLabel>INDUSTRIES WE EMPOWER</SectionLabel><h2>Deep expertise.<br /><em>Real-world impact.</em></h2></div><div className="heading-side"><p>Every industry has its own challenges. We bring the perspective and expertise to solve yours.</p><a className="text-link" href="#contact">Explore our expertise <ArrowRight size={16} /></a></div></div>
        <div className="industry-grid">{industries.map(industry => <a href="#contact" className="industry-card" key={industry.title}><Image src={industry.image} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw" /><div className="industry-content"><span>{industry.label}</span><div><h3>{industry.title}</h3><span className="industry-arrow"><ArrowUpRightIcon /></span></div></div></a>)}</div>
      </div></section>
      <section className="workflow-section" id="automation"><div className="container">
        <div className="workflow-heading"><div><SectionLabel light>END-TO-END AI QA AUTOMATION</SectionLabel><h2>From requirements to<br />automated quality —<br /><em>one intelligent workflow.</em></h2></div><div><p>Leverage AI and modern tools for fully automated testing and quality assurance, from the first idea to the final insight.</p><ArrowButton href="#contact">Let&apos;s talk automation</ArrowButton></div></div>
        <div className="workflow-steps">{steps.map(({ icon: Icon, title, detail }, index) => <div className="workflow-step" key={title}><div className="step-icon"><Icon size={25} strokeWidth={1.6} /></div><span className="step-number">0{index + 1}</span><h3>{title}<br />{detail}</h3>{index < steps.length - 1 && <ArrowRight className="step-arrow" size={18} />}</div>)}</div>
        <div className="technologies">
          <div className="technologies-title"><Sparkles size={16} /><strong>OUR TOOLKIT</strong></div>
          <div className="toolkit-groups">
            {toolkits.map((toolkit) => (
              <div className="toolkit-group" key={toolkit.name}>
                <h3>{toolkit.name}</h3>
                <div>{toolkit.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div></section>
      <section className="section expertise-section" id="expertise"><div className="container expertise-grid">
        <div className="expertise-copy"><SectionLabel>GLOBAL EXPERTISE</SectionLabel><h2>The right expertise.<br />The right team.<br /><em>Anywhere in the world.</em></h2><p>Access experienced technology professionals and specialist consultants who feel like an extension of your team.</p><ArrowButton href="#contact">Explore global resources</ArrowButton></div>
        <div className="team-image"><Image src="/images/team.jpg" alt="Technology professionals collaborating around a laptop" fill sizes="(max-width: 900px) 100vw, 45vw" /><div className="image-caption"><Globe2 size={20} /> GLOBAL THINKING. LOCAL IMPACT.</div></div>
        <div className="why-card" id="about"><SectionLabel>WHY EUROTECH?</SectionLabel><h3>Built around<br />your ambition.</h3><p>We bring the right minds and the right technology together.</p><ul>{["AI-first thinking", "Quality-driven delivery", "Domain expertise", "Flexible global resources"].map(item => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul><div className="why-signoff"><span>✦</span> Delivering software<br />You can trust.</div></div>
      </div></section>
      <section className="consultation-section" id="consultation"><div className="container consultation-grid">
        <div className="consult-intro"><SectionLabel light>LET&apos;S WORK TOGETHER</SectionLabel><h2>Let&apos;s discuss your<br /><em>next big idea.</em></h2><p>Great things start with a conversation.</p></div>
        <div className="consult-option"><CalendarDays size={23} /><div><span>START THE CONVERSATION</span><h3>Free discovery call</h3><p>30 minutes to explore your requirements and discuss potential solutions.</p><a href="mailto:info@eurotechsolutions.co?subject=Free%20discovery%20call">Book a free call <ArrowRight size={15} /></a></div></div>
        <div className="consult-option"><Sparkles size={23} /><div><span>GO A LITTLE DEEPER</span><h3>Technology consultation</h3><p>60 minutes of in-depth consultation on AI, QA or technology strategy. €195 excl. VAT.</p><a href="mailto:info@eurotechsolutions.co?subject=Technology%20consultation">Enquire about a consultation <ArrowRight size={15} /></a></div></div>
      </div></section>
      <footer id="contact"><div className="container footer-main">
        <div className="footer-brand"><a className="brand brand-light" href="#top"><Image src="/images/logo-light.png" alt="Eurotech Solutions" width={2000} height={667} /></a><p>Delivering software<br />you can trust.</p><a className="social-link" href="https://www.linkedin.com/company/eurotechsolutions/" target="_blank" rel="noreferrer" aria-label="Eurotech Solutions on LinkedIn"><Linkedin size={18} /></a></div>
        <div className="footer-contact"><SectionLabel>CONTACT US</SectionLabel><h3>Let&apos;s make something<br />great together.</h3><a href="mailto:info@eurotechsolutions.co"><Mail size={17} /> info@eurotechsolutions.co</a><a href="tel:+32475403425"><Phone size={17} /> +32 475 40 34 25</a><span><MapPin size={17} /> Cantersteen 47, 1000 Brussels, Belgium</span></div>
        <div className="footer-message"><SectionLabel>HAVE A PROJECT IN MIND?</SectionLabel><h3>We&apos;d love to hear<br />about it.</h3><p>Tell us what you&apos;re working on and let&apos;s find the right way forward.</p><ArrowButton href="mailto:info@eurotechsolutions.co?subject=Let%27s%20work%20together">Send us a message</ArrowButton></div>
      </div><div className="footer-bottom"><div className="container"><span>© {COPYRIGHT_YEAR} Eurotech Solutions. All rights reserved.</span><nav aria-label="Footer navigation"><a href="#solutions">Solutions</a><a href="#industries">Industries</a><a href="#expertise">Global resources</a><a href="#contact">Contact</a></nav><a href="#top">Back to top ↑</a></div></div></footer>
    </main>
  );
}

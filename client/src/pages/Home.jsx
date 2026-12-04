import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleHelp, FileCheck2, FileText, ListChecks, Moon, ShieldCheck, Sparkles, Sun, WandSparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ResumeHeroPreview from "../components/home/ResumeHeroPreview";
import TemplateGallery from "../components/home/TemplateGallery";
import FAQSection from "../components/home/FAQSection";

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
}

const process = [
  { title: "Tell us your story", body: "Start with the experience you already have. Add the details that make it yours.", icon: FileText },
  { title: "Make it sound like you", body: "Use practical prompts to sharpen your writing without losing your voice.", icon: WandSparkles },
  { title: "Send it with confidence", body: "Check the final layout, save a version, and export a polished PDF.", icon: FileCheck2 },
];

const features = [
  { title: "Writing, with a little help.", body: "Turn rough notes into clear, specific descriptions. You stay in control of every word.", icon: Sparkles, className: "feature-writing" },
  { title: "Readable by people and software.", body: "A thoughtful layout and familiar sections help your experience come through clearly.", icon: ShieldCheck, className: "feature-readable" },
  { title: "Your work, in one place.", body: "Keep several versions ready for the roles you want to grow into.", icon: ListChecks, className: "feature-versions" },
];

export default function Home() {
  const user = useSelector((state) => state.auth.user);
  const buildHref = user ? "/builder" : "/signup";

  return (
    <main className="site-shell">
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
          <div className="nav-links"><a href="#how-it-works">How it works</a><Link to="/templates">Templates</Link><a href="#faq">FAQ</a></div>
          <div className="nav-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme"><Sun className="theme-sun" size={17} /><Moon className="theme-moon" size={17} /></button>
            {user ? <Link className="nav-login" to="/app">My resumes <ArrowUpRight size={15} /></Link> : <Link className="nav-login" to="/login">Sign in</Link>}
            <Link className="button button-dark button-small" to={buildHref}>Build a resume <ArrowUpRight size={15} /></Link>
          </div>
        </nav>
      </header>

      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-line" /> A clearer next step</div>
          <h1 id="hero-heading">Your next chapter<br />starts <span>on paper.</span></h1>
          <p className="hero-description">Make a resume that sounds like you, looks like you mean it, and gets you closer to work you love.</p>
          <div className="hero-actions">
            <Link className="button button-blue" to={buildHref}>Build my resume <ArrowRight size={17} /></Link>
            <Link className="text-link hero-secondary" to="/templates">Explore templates <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-assurance flex items-center gap-3"><span className="assurance-check"><Check size={13} /></span><span>Free to start <span className="assurance-separator">·</span> no card needed <span className="assurance-separator">·</span> yours to keep</span></div>
        </div>
        <div className="hero-art"><ResumeHeroPreview /></div>
        <a href="#how-it-works" className="scroll-cue" aria-label="Scroll to learn how it works"><ArrowDown size={15} /><span>Scroll to explore</span></a>
      </section>

      <section className="trust-strip" aria-label="SnapResume benefits">
        <span><FileCheck2 size={16} /> ATS-ready layouts</span><i /><span><CircleHelp size={16} /> Helpful, not complicated</span><i /><span><ShieldCheck size={16} /> Your work stays yours</span>
      </section>

      <section className="process-section" id="how-it-works" aria-labelledby="process-heading">
        <div className="process-heading">
          <span className="eyebrow">A SIMPLE PROCESS</span>
          <h2 id="process-heading">Good work deserves<br />a good way to show it.</h2>
          <p>Skip the blank-page panic. Build something you&apos;re proud to send.</p>
        </div>
        <div className="process-list">
          {process.map(({ title, body, icon }, index) => {
            const Icon = icon;
            return (
              <article className="process-item" key={title}>
                <div className="process-index">0{index + 1}</div>
                <div className="process-icon"><Icon size={21} strokeWidth={1.7} /></div>
                <div><h3>{title}</h3><p>{body}</p></div>
              </article>
            );
          })}
        </div>
      </section>

      <TemplateGallery />

      <section className="feature-section" aria-labelledby="feature-heading">
        <div className="feature-heading">
          <span className="eyebrow">SMALL DETAILS, BIG DIFFERENCE</span>
          <h2 id="feature-heading">Everything you need.<br /><span>Nothing in your way.</span></h2>
        </div>
        <div className="feature-grid">
          {features.map(({ title, body, icon, className }) => {
            const Icon = icon;
            return (
              <article className={`feature-card ${className}`} key={title}>
                <div className="feature-icon"><Icon size={20} /></div>
                <div><h3>{title}</h3><p>{body}</p></div>
              </article>
            );
          })}
        </div>
      </section>

      <FAQSection />

      <section className="closing-section">
        <span className="closing-stamp"><Check size={16} /> Your next move</span>
        <h2>Let&apos;s make it<br /><span>easy to say yes.</span></h2>
        <p>Start with the experience you have. We&apos;ll help you tell the story.</p>
        <Link to={buildHref} className="button button-paper">Build my resume <ArrowRight size={17} /></Link>
        <span className="closing-footnote">Free to start. Ready when you are.</span>
      </section>

      <footer className="site-footer">
        <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
        <span>Built for the work ahead.</span>
        <div><Link to="/templates">Templates</Link><Link to="/login">Sign in</Link><span>© 2026 SnapResume</span></div>
      </footer>
    </main>
  );
}

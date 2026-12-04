import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { TemplateCard, TemplateIntro } from "../components/home/TemplateGallery";
import { resumeTemplates } from "../components/home/templatesData";

const categories = ["All templates", "Traditional", "Contemporary", "Minimal", "Creative"];

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
}

export default function Templates() {
  const [category, setCategory] = useState("All templates");
  const templates = useMemo(() => category === "All templates" ? resumeTemplates : resumeTemplates.filter((template) => template.category === category), [category]);

  return (
    <main className="site-shell templates-page">
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
          <div className="nav-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme"><Sun className="theme-sun" size={17} /><Moon className="theme-moon" size={17} /></button><Link className="button button-dark button-small" to="/builder">Build a resume <ArrowUpRight size={15} /></Link></div>
        </nav>
      </header>
      <section className="templates-page-heading">
        <Link to="/" className="back-link"><ArrowLeft size={15} /> Back home</Link>
        <TemplateIntro />
        <h1>Find your<br /><span>starting point.</span></h1>
        <p>Four considered layouts, one clear goal: help your best work get noticed.</p>
      </section>
      <section className="templates-browser" aria-label="Resume templates">
        <div className="category-filter" role="group" aria-label="Filter templates by style">
          {categories.map((item) => <button key={item} type="button" className={category === item ? "category-chip active" : "category-chip"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
        <p className="templates-count" aria-live="polite">{templates.length} {templates.length === 1 ? "template" : "templates"} to explore</p>
        <div className="template-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {templates.map((template) => <TemplateCard key={template.id} template={template} />)}
        </div>
      </section>
      <section className="templates-bottom-cta">
        <p>Your next chapter deserves a good first page.</p>
        <Link className="button button-dark" to="/builder">Make your resume <ArrowUpRight size={16} /></Link>
      </section>
      <footer className="site-footer"><Link className="brand-mark" to="/"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link><span>Good luck out there.</span><span>© 2026 SnapResume</span></footer>
    </main>
  );
}

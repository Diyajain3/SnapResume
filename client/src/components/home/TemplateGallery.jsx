import { ArrowUpRight, Check, LayoutTemplate, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const resumeTemplates = [
  { id: "classic", name: "The Classic", category: "Traditional", description: "Quietly confident. A familiar format that puts your experience first.", initials: "MC", role: "Product designer", school: "RISD · 2021", accent: "blue" },
  { id: "modern", name: "The Modern", category: "Contemporary", description: "A crisp two-column layout for a career that moves quickly.", initials: "JL", role: "Software engineer", school: "UC Berkeley · 2020", accent: "green" },
  { id: "minimal", name: "The Minimal", category: "Minimal", description: "Less decoration, more room for the work that matters.", initials: "AB", role: "Marketing associate", school: "NYU · 2022", accent: "sand" },
  { id: "minimal-image", name: "The Signature", category: "Creative", description: "A little more personality, with a clean professional finish.", initials: "SK", role: "Brand strategist", school: "Parsons · 2019", accent: "rose" },
];

export function TemplateCard({ template }) {
  return (
    <article className="template-card">
      <div className={`template-art template-art-${template.accent}`}>
        <div className="template-sheet">
          <div className="template-sheet-head">
            <span className="template-avatar">{template.initials}</span>
            <span className="template-name-lines"><i /><i /></span>
          </div>
          <div className="template-contact-lines"><i /><i /><i /></div>
          <div className="template-section-lines"><b /><i /><i /><i /></div>
          <div className="template-section-lines short"><b /><i /><i /></div>
          <span className="template-sheet-label">A4 PREVIEW</span>
        </div>
        <span className="template-number">{String(resumeTemplates.indexOf(template) + 1).padStart(2, "0")}</span>
      </div>
      <div className="template-card-copy">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="template-category">{template.category}</span>
            <h3>{template.name}</h3>
          </div>
          <Link className="template-open" to={`/builder?template=${template.id}`} aria-label={`Use ${template.name} template`}>
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <p>{template.description}</p>
      </div>
    </article>
  );
}

export default function TemplateGallery({ limit = 4, showAllLink = true }) {
  const templates = resumeTemplates.slice(0, limit);
  return (
    <section className="template-section" id="templates" aria-labelledby="templates-heading">
      <div className="section-heading flex items-end justify-between gap-6">
        <div>
          <span className="eyebrow"><LayoutTemplate size={15} /> THE STARTING POINT</span>
          <h2 id="templates-heading">A good first impression<br className="desktop-break" /> starts with a clear page.</h2>
        </div>
        {showAllLink && <Link to="/templates" className="text-link">Explore all templates <ArrowUpRight size={16} /></Link>}
      </div>
      <div className="template-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {templates.map((template) => <TemplateCard key={template.id} template={template} />)}
      </div>
      <div className="template-note flex items-center gap-2"><Check size={16} /> Every template is ATS-friendly, easy to edit, and free to export.</div>
    </section>
  );
}

export function TemplateIntro() {
  return <div className="template-intro-badge"><Sparkles size={14} /> Thoughtfully designed for real hiring teams</div>;
}

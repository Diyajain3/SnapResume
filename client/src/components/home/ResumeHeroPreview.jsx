import { useEffect, useState } from "react";
import { Check, FileText, Sparkles } from "lucide-react";

const drafts = [
  { name: "Maya Chen", role: "Product designer", company: "Northstar Studio", bullets: ["Shaped a research-led design system used across 4 products.", "Improved onboarding completion by 28% through rapid testing."], template: "Modern", initials: "MC" },
  { name: "Jordan Ellis", role: "Software engineer", company: "Fieldwork Labs", bullets: ["Built reliable tools that help small teams work with less friction.", "Cut report generation time from hours to a few minutes."], template: "Classic", initials: "JE" },
  { name: "Avery Brooks", role: "Marketing associate", company: "Goodland Co.", bullets: ["Turned customer stories into campaigns people remembered.", "Grew newsletter readership by 42% in two quarters."], template: "Minimal", initials: "AB" },
];

const flattenDraft = (draft) => [draft.name, draft.role, ...draft.bullets].join("\n");

export default function ResumeHeroPreview() {
  const [draftIndex, setDraftIndex] = useState(0);
  const draft = drafts[draftIndex];
  const totalCharacters = flattenDraft(draft).length;
  const [typing, setTyping] = useState({ draftIndex: 0, characters: 0 });
  const visibleCharacters = typing.draftIndex === draftIndex ? typing.characters : 0;
  const content = flattenDraft(draft).slice(0, visibleCharacters).split("\n");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTyping((current) => {
        if (current.draftIndex !== draftIndex) return { draftIndex, characters: 1 };
        return current.characters >= totalCharacters ? current : { ...current, characters: current.characters + 1 };
      });
    }, 24);
    return () => window.clearInterval(interval);
  }, [draftIndex, totalCharacters]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDraftIndex((current) => (current + 1) % drafts.length);
    }, 9000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="hero-preview-wrap" aria-label="Animated resume preview">
      <div className="preview-caption flex items-center justify-between">
        <span className="flex items-center gap-2"><span className="live-dot" /> Live preview</span>
        <span className="preview-page">A4 · {draft.template}</span>
      </div>
      <article key={draftIndex} className={`resume-paper resume-paper-${draftIndex}`} aria-label={`${draft.template} resume for ${draft.name}`}>
        <div className="paper-meta flex items-center justify-between"><span className="flex items-center gap-2"><FileText size={15} /> SNAP / RESUME</span><span>2026</span></div>
        <div className="paper-header flex items-start gap-4">
          <div className="resume-monogram" aria-hidden="true">{draft.initials}</div>
          <div className="min-w-0"><p className="resume-label">PROFILE</p><h2 className="resume-name">{content[0] || <span className="typing-caret" aria-hidden="true" />}</h2><p className="resume-role">{content[1] || ""}</p></div>
        </div>
        <div className="resume-rule" />
        <div className="resume-detail-grid grid grid-cols-2 gap-x-4 gap-y-2"><span>hello@email.com</span><span>Brooklyn, NY</span><span>maya-chen.design</span><span>linkedin.com/in/mayac</span></div>
        <section className="resume-section">
          <p className="resume-label">EXPERIENCE</p>
          <div className="resume-job flex items-start justify-between gap-3"><div><strong>{draft.company}</strong><span> · {draft.role}</span></div><span className="resume-date">2023 — now</span></div>
          <ul className="resume-bullets">{draft.bullets.map((bullet, index) => <li key={bullet}>{content[index + 2] || ""}</li>)}</ul>
        </section>
        <section className="resume-section resume-bottom flex items-end justify-between gap-4"><div><p className="resume-label">EDUCATION</p><strong>BA, Communication Design</strong><span> · 2023</span></div><div className="resume-check"><Check size={13} /> ATS ready</div></section>
        <div className="paper-footer flex items-center justify-between"><span>Made for what&apos;s next</span><Sparkles size={14} /></div>
      </article>
      <div className="preview-swatch swatch-one" aria-hidden="true" />
      <div className="preview-swatch swatch-two" aria-hidden="true" />
    </div>
  );
}

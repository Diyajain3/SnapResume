import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  ArrowDown, ArrowLeft, ArrowUp, Check, ChevronDown, Download, Eye, EyeOff,
  FileText, GripVertical, Monitor, Share2, Smartphone, Sparkles, X,
} from "lucide-react";
import { dummyResumeData } from "../assets/assets";
import PersonalInfoForm from "../components/PersonalInfoForm";
import ProfessionalSummaryForm from "../components/ProfessionalSummaryForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import api from "../configs/api";

const sections = [
  { id: "personal", label: "Personal", title: "Personal details", description: "Start with the details that help people find you." },
  { id: "summary", label: "Summary", title: "Professional summary", description: "A short introduction to the work you do best." },
  { id: "experience", label: "Experience", title: "Work experience", description: "Focus on the impact you made, not just the tasks you had." },
  { id: "education", label: "Education", title: "Education", description: "Add your education, training, and relevant credentials." },
  { id: "projects", label: "Projects", title: "Selected projects", description: "Show the work that gives your experience a little more color." },
  { id: "skills", label: "Skills", title: "Skills", description: "Choose the skills most relevant to your next move." },
];

const emptyResume = {
  _id: "", title: "Untitled resume", personal_info: { removeBackground: false },
  professional_summary: "", experience: [], education: [], project: [], skills: [],
  template: "classic", accent_color: "#3f5de7", public: false,
};

const getResumeSignature = (resume) => JSON.stringify({
  ...resume,
  personal_info: {
    ...resume.personal_info,
    image: resume.personal_info?.image instanceof File
      ? { name: resume.personal_info.image.name, size: resume.personal_info.image.size, modified: resume.personal_info.image.lastModified }
      : resume.personal_info?.image,
  },
});

export default function ResumeBuilder() {
  const { resumeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(emptyResume);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isPersisted, setIsPersisted] = useState(false);
  const [saveState, setSaveState] = useState("saved");
  const [saveError, setSaveError] = useState("");
  const [activeSectionId, setActiveSectionId] = useState("personal");
  const [sectionOrder, setSectionOrder] = useState(sections.map((section) => section.id));
  const [draggedSection, setDraggedSection] = useState(null);
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = useState(false);
  const [fontScale, setFontScale] = useState("comfortable");
  const savedSignature = useRef("");

  const orderedSections = useMemo(() => sectionOrder.map((id) => sections.find((section) => section.id === id)).filter(Boolean), [sectionOrder]);
  const activeSection = orderedSections.find((section) => section.id === activeSectionId) || orderedSections[0];
  const activeIndex = orderedSections.findIndex((section) => section.id === activeSection.id);

  useEffect(() => {
    let cancelled = false;

    const loadExistingResume = async () => {
      try {
        const { data } = await api.get(`/api/resumes/get/${resumeId}`);
        if (!data.resume) throw new Error("Resume not found.");
        if (cancelled) return;
        const normalized = {
          ...emptyResume,
          ...data.resume,
          personal_info: data.resume.personal_info || { removeBackground: false },
          project: data.resume.projects || data.resume.project || [],
          experience: data.resume.experience || [],
          education: data.resume.education || [],
          skills: data.resume.skills || [],
          template: location.state?.template || data.resume.template || "classic",
        };
        setResumeData(normalized);
        setIsPersisted(true);
        savedSignature.current = getResumeSignature(normalized);
        document.title = `${normalized.title || "Resume"} · SnapResume`;
        setIsReady(true);
      } catch (error) {
        if (cancelled) return;
        const fallback = dummyResumeData.find((resume) => resume._id === resumeId);
        if (fallback) {
          const normalized = {
            ...emptyResume, ...fallback,
            project: fallback.projects || fallback.project || [],
            template: location.state?.template || fallback.template || "classic",
          };
          setResumeData(normalized);
          setIsPersisted(false);
          savedSignature.current = getResumeSignature(normalized);
          setIsReady(true);
        } else {
          toast.error(error.response?.data?.message || error.message || "Could not load this resume.");
          navigate("/app", { replace: true });
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    loadExistingResume();

    return () => {
      cancelled = true;
    };
  }, [location.state, navigate, resumeId]);

  const persistResume = useCallback(async (value, notify = false) => {
    if (!isPersisted) {
      if (notify) toast.error("This sample resume is read-only. Create a new resume to save your changes.");
      return false;
    }

    setSaveState("saving");
    setSaveError("");
    try {
      const {
        _id: _ignoredId,
        userId: _ignoredUserId,
        __v: _ignoredV,
        createdAt: _ignoredCreatedAt,
        updatedAt: _ignoredUpdatedAt,
        project: _ignoredProject,
        ...rest
      } = value;
      const personalInfo = { ...(rest.personal_info || {}) };
      const hasNewImageFile = personalInfo.image instanceof File;
      if (hasNewImageFile) {
        delete personalInfo.image;
      }

      const preparedData = {
        ...rest,
        personal_info: personalInfo,
        projects: value.project || [],
      };
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify(preparedData));
      formData.append("removeBackground", value.personal_info?.removeBackground === true ? "true" : "false");
      if (hasNewImageFile) {
        formData.append("image", value.personal_info.image);
      }
      const { data } = await api.put("/api/resumes/update", formData);
      savedSignature.current = getResumeSignature(value);
      if (hasNewImageFile && data?.resume?.personal_info?.image) {
        const uploadedUrl = data.resume.personal_info.image;
        setResumeData((current) => {
          if (current.personal_info?.image !== value.personal_info.image) return current;
          const next = {
            ...current,
            personal_info: { ...current.personal_info, image: uploadedUrl },
          };
          savedSignature.current = getResumeSignature(next);
          return next;
        });
      }
      setSaveState("saved");
      if (notify) toast.success("Your changes are saved.");
      return true;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Could not save your resume.";
      setSaveState("error");
      setSaveError(message);
      if (notify) toast.error(message);
      return false;
    }
  }, [isPersisted, resumeId]);

  useEffect(() => {
    if (!isReady || !isPersisted) return undefined;
    const signature = getResumeSignature(resumeData);
    if (signature === savedSignature.current) return undefined;
    const timer = window.setTimeout(() => {
      if (getResumeSignature(resumeData) !== savedSignature.current) persistResume(resumeData);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isReady, isPersisted, persistResume, resumeData]);

  useEffect(() => {
    if (!isMobilePreviewOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMobilePreviewOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobilePreviewOpen]);

  const updateResume = (field, value) => setResumeData((current) => ({ ...current, [field]: value }));
  const updatePersonalInfo = (value) => setResumeData((current) => ({ ...current, personal_info: { ...current.personal_info, ...value } }));

  const moveSection = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    setSectionOrder((current) => {
      const next = [...current];
      const fromIndex = next.indexOf(fromId);
      const toIndex = next.indexOf(toId);
      if (fromIndex < 0 || toIndex < 0) return current;
      next.splice(fromIndex, 1);
      next.splice(toIndex, 0, fromId);
      return next;
    });
  };

  const nudgeSection = (direction) => {
    const nextIndex = activeIndex + direction;
    if (nextIndex < 0 || nextIndex >= orderedSections.length) return;
    moveSection(activeSectionId, orderedSections[nextIndex].id);
  };

  const toggleVisibility = async () => {
    const updated = { ...resumeData, public: !resumeData.public };
    setResumeData(updated);
    const saved = await persistResume(updated);
    if (saved) toast.success(updated.public ? "Your resume is now public." : "Your resume is now private.");
  };

  const shareResume = async () => {
    const url = `${window.location.origin}/view/${resumeId}`;
    try {
      if (navigator.share) await navigator.share({ title: resumeData.title || "My resume", url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Public link copied.");
      }
    } catch (error) {
      if (error.name !== "AbortError") toast.error("Could not share this link.");
    }
  };

  const downloadResume = () => window.print();

  const renderActiveForm = () => {
    switch (activeSection.id) {
      case "summary": return <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={(value) => updateResume("professional_summary", value)} setResumeData={setResumeData} />;
      case "experience": return <ExperienceForm data={resumeData.experience} onChange={(value) => updateResume("experience", value)} />;
      case "education": return <EducationForm data={resumeData.education} onChange={(value) => updateResume("education", value)} />;
      case "projects": return <ProjectForm data={resumeData.project} onChange={(value) => updateResume("project", value)} />;
      case "skills": return <SkillsForm data={resumeData.skills} onChange={(value) => updateResume("skills", value)} />;
      default: return <PersonalInfoForm data={resumeData.personal_info} onChange={updatePersonalInfo} />;
    }
  };

  const isLastSection = activeIndex === orderedSections.length - 1;

  const handleNextOrFinish = async () => {
    if (!isLastSection) {
      setActiveSectionId(orderedSections[activeIndex + 1].id);
      return;
    }

    await persistResume(resumeData, true);
    if (window.innerWidth <= 920) {
      setIsMobilePreviewOpen(true);
    }
  };

  if (isLoading) return <main className="builder-loading" aria-live="polite">Opening your resume…</main>;

  return (
    <main className="resume-builder" data-font-scale={fontScale}>
      <header className="builder-topbar no-print">
        <div className="builder-topbar-left">
          <button className="icon-button" type="button" onClick={() => navigate("/app")} aria-label="Back to resumes"><ArrowLeft size={18} /></button>
          <div className="builder-brand"><span className="builder-brand-icon"><FileText size={17} /></span><span>snapresume<span className="brand-period">.</span></span></div>
          <span className="builder-divider" />
          <label className="resume-title-wrap"><span className="sr-only">Resume title</span><input className="resume-title-input" value={resumeData.title || ""} onChange={(event) => updateResume("title", event.target.value)} aria-label="Resume title" /></label>
        </div>
        <div className="builder-topbar-right">
          {saveState === "error" ? (
            <button
              type="button"
              className="save-status save-status-error cursor-pointer border-0 bg-transparent p-0"
              onClick={() => persistResume(resumeData, true)}
              title={saveError || "Click to retry saving"}
              aria-live="polite"
            >
              <X size={13} /> Save failed
            </button>
          ) : (
            <span className={`save-status save-status-${saveState}`} aria-live="polite">
              {saveState === "saving" ? <><span className="save-spinner" /> Saving</> : <><Check size={13} /> All changes saved</>}
            </span>
          )}
          <button className="builder-action secondary" type="button" onClick={shareResume} disabled={!resumeData.public} title={resumeData.public ? "Copy a share link" : "Make your resume public to share it"}><Share2 size={15} /><span>Share</span></button>
          <button className="builder-action secondary" type="button" onClick={toggleVisibility}><span className="visibility-icon">{resumeData.public ? <Eye size={15} /> : <EyeOff size={15} />}</span><span>{resumeData.public ? "Public" : "Private"}</span></button>
          <button className="builder-action primary" type="button" onClick={downloadResume}><Download size={15} /><span>Export PDF</span></button>
        </div>
      </header>

      <div className="builder-workspace">
        <aside className="builder-sidebar no-print" aria-label="Resume editor controls">
          <div className="builder-sidebar-head">
            <span className="eyebrow">YOUR RESUME</span>
            <h1>Make it<br /><em>yours.</em></h1>
            <p>Your progress saves as you go.</p>
          </div>
          <div className="section-order-note"><GripVertical size={13} /> Drag to reorder</div>
          <nav className="section-nav" aria-label="Resume sections">
            {orderedSections.map((section, index) => {
              const isActive = activeSectionId === section.id;
              return (
                <button
                  className={`section-nav-item${isActive ? " active" : ""}`}
                  key={section.id}
                  type="button"
                  draggable
                  onDragStart={(event) => { setDraggedSection(section.id); event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", section.id); }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => { event.preventDefault(); moveSection(draggedSection || event.dataTransfer.getData("text/plain"), section.id); setDraggedSection(null); }}
                  onDragEnd={() => setDraggedSection(null)}
                  onClick={() => setActiveSectionId(section.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`${section.label}, step ${index + 1}. Drag to reorder sections.`}
                >
                  <span className="section-grip"><GripVertical size={14} /></span>
                  <span className="section-nav-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="section-nav-label">{section.label}</span>
                  {isActive && <span className="section-nav-current" aria-hidden="true" />}
                </button>
              );
            })}
          </nav>
          <div className="builder-sidebar-bottom">
            <div className="builder-mini-tip"><Sparkles size={15} /><p><strong>One useful tip</strong><br />Use specific numbers to show the difference your work made.</p></div>
            <div className="builder-progress"><div className="flex items-center justify-between"><span>Sections explored</span><span>{activeIndex + 1} / {orderedSections.length}</span></div><div className="progress-track"><span style={{ width: `${((activeIndex + 1) / orderedSections.length) * 100}%` }} /></div></div>
          </div>
        </aside>

        <section className="builder-form-panel no-print" aria-labelledby="active-section-heading">
          <div className="builder-panel-topline"><div><span className="eyebrow">SECTION {String(activeIndex + 1).padStart(2, "0")} / {String(orderedSections.length).padStart(2, "0")}</span><h2 id="active-section-heading">{activeSection.title}</h2><p>{activeSection.description}</p></div><div className="builder-reorder-controls"><button type="button" onClick={() => nudgeSection(-1)} disabled={activeIndex === 0} aria-label="Move this section earlier"><ArrowUp size={15} /></button><button type="button" onClick={() => nudgeSection(1)} disabled={activeIndex === orderedSections.length - 1} aria-label="Move this section later"><ArrowDown size={15} /></button></div></div>
          <div className="builder-form-scroll"><div className="builder-form-card">{renderActiveForm()}</div></div>
          <div className="builder-form-footer"><div className="builder-form-footer-left"><button type="button" className="builder-text-action" onClick={() => setActiveSectionId(orderedSections[Math.max(activeIndex - 1, 0)].id)} disabled={activeIndex === 0}><ArrowLeft size={15} /> Previous</button><span className="step-counter">{activeIndex + 1} of {orderedSections.length}</span></div><button type="button" className="button button-dark builder-next cursor-pointer" onClick={handleNextOrFinish} disabled={isLastSection && saveState === "saving"}>{isLastSection ? (saveState === "saving" ? "Saving…" : "All set") : "Next section"}{isLastSection ? <Check size={15} /> : <ArrowDown className="next-arrow" size={15} />}</button></div>
        </section>

        <section className="builder-preview-panel" aria-label="Resume preview">
          <div className="builder-preview-toolbar no-print">
            <div className="preview-mode-label"><Monitor size={15} /><span>Live preview</span><span className="live-dot" /></div>
            <div className="builder-preview-controls"><label className="sr-only" htmlFor="preview-scale">Preview text size</label><select id="preview-scale" value={fontScale} onChange={(event) => setFontScale(event.target.value)}><option value="compact">Compact</option><option value="comfortable">Comfortable</option><option value="large">Large text</option></select><span className="builder-tools"><TemplateSelector selectedTemplate={resumeData.template} onChange={(value) => updateResume("template", value)} /><ColorPicker selectedColor={resumeData.accent_color} onChange={(value) => updateResume("accent_color", value)} /></span></div>
          </div>
          <div className="builder-preview-scroll"><div className="builder-preview-document print-area"><ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} /></div></div>
          <div className="preview-footnote no-print"><span><Check size={13} /> Changes update as you type</span><span>A4 · PDF ready</span></div>
        </section>
      </div>

      <button className="mobile-preview-trigger no-print" type="button" onClick={() => setIsMobilePreviewOpen(true)}><Smartphone size={16} /> Preview resume</button>
      {isMobilePreviewOpen && <div className="mobile-preview-backdrop no-print" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsMobilePreviewOpen(false); }}><section className="mobile-preview-sheet" role="dialog" aria-modal="true" aria-labelledby="mobile-preview-title"><header><div><span className="eyebrow">YOUR DOCUMENT</span><h2 id="mobile-preview-title">Resume preview</h2></div><button className="icon-button" type="button" onClick={() => setIsMobilePreviewOpen(false)} aria-label="Close resume preview"><X size={18} /></button></header><div className="mobile-preview-content"><div className="builder-preview-document"><ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} /></div></div></section></div>}
    </main>
  );
}

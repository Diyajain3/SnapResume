import { ArrowRight, FilePlus2, Sparkles } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../configs/api";

export default function BuilderEntry() {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isCreating, setIsCreating] = useState(false);
  const template = searchParams.get("template") || "classic";

  const startBuilding = async () => {
    if (!user) {
      navigate("/signup", { state: { from: `/builder?template=${template}` } });
      return;
    }

    try {
      setIsCreating(true);
      const { data } = await api.post("/api/resumes/create", { title: "Untitled resume" });
      if (!data.resume?._id) throw new Error("The new resume could not be opened.");
      navigate(`/app/builder/${data.resume._id}`, { state: { template } });
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Could not start a new resume.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <main className="site-shell">
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
          <Link to="/templates" className="nav-login">Browse templates</Link>
        </nav>
      </header>
      <section className="builder-entry">
        <div className="builder-entry-card">
          <span className="template-intro-badge"><Sparkles size={14} /> A fresh page is waiting</span>
          <h1>Start with your story.</h1>
          <p>Your resume will be saved to your SnapResume workspace. Add the details you want, choose a layout, and make it yours.</p>
          <button className="button button-blue" type="button" onClick={startBuilding} disabled={isCreating}>
            <FilePlus2 size={17} /> {isCreating ? "Getting things ready…" : "Create my resume"} {!isCreating && <ArrowRight size={16} />}
          </button>
          {!user && <p className="builder-signin-note">You&apos;ll create a free account before your resume is saved.</p>}
        </div>
      </section>
      <footer className="site-footer"><Link className="brand-mark" to="/"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link><span>Good luck out there.</span><Link to="/templates">Choose another template</Link></footer>
    </main>
  );
}

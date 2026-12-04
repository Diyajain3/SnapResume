import { ArrowRight, Check, FileText } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { login } from "../app/features/authSlice";
import api from "../configs/api";

export default function Login() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = location.pathname === "/signup";
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const { data } = await api.post(`/api/users/${isSignup ? "register" : "login"}`, formData);
      dispatch(login(data));
      localStorage.setItem("token", data.token);
      toast.success(data.message || (isSignup ? "Your account is ready." : "Welcome back."));
      navigate(location.state?.from || "/app", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Could not sign you in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="About SnapResume">
        <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
        <div className="auth-story-copy">
          <span className="eyebrow">A clearer next step</span>
          <h1>Your work has a story.<br /><span>Let&apos;s tell it well.</span></h1>
          <p>Build a resume that feels like you — thoughtfully structured, easy to edit, and ready for what comes next.</p>
        </div>
        <div className="auth-proof"><Check size={16} /> Free to start, with room to grow.</div>
      </section>
      <section className="auth-form-wrap" aria-labelledby="auth-heading">
        <div className="auth-card">
          <span className="eyebrow">{isSignup ? "MAKE YOURSELF AT HOME" : "GOOD TO SEE YOU AGAIN"}</span>
          <h2 id="auth-heading">{isSignup ? "Create your account." : "Welcome back."}</h2>
          <p>{isSignup ? "Start building a resume you feel good about." : "Sign in to pick up right where you left off."}</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && <div className="auth-field"><label htmlFor="name">Full name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" value={formData.name} onChange={handleChange} required /></div>}
            <div className="auth-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required /></div>
            <div className="auth-field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} placeholder="Enter your password" value={formData.password} onChange={handleChange} required /></div>
            <button className="button button-dark" type="submit" disabled={isSubmitting}>{isSubmitting ? "Please wait…" : isSignup ? "Create account" : "Sign in"}<ArrowRight size={16} /></button>
          </form>
          <p className="auth-switch">{isSignup ? "Already have an account?" : "New to SnapResume?"}<Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create an account"}</Link></p>
          <Link className="auth-home" to="/"><FileText size={14} /> Back to SnapResume</Link>
        </div>
      </section>
    </main>
  );
}

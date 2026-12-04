import { ArrowUpRight, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../app/features/authSlice";

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutUser = () => {
    dispatch(logout());
    navigate("/", { replace: true });
  };

  return (
    <header className="workspace-header no-print">
      <nav className="workspace-nav" aria-label="Workspace navigation">
        <Link className="brand-mark" to="/" aria-label="SnapResume home"><span className="brand-icon"><span /></span><span>snapresume<span className="brand-period">.</span></span></Link>
        <div className="workspace-nav-actions">
          <span className="workspace-greeting">{user?.name ? `Welcome, ${user.name}` : "Your resume workspace"}</span>
          <Link className="workspace-home-link" to="/">Home <ArrowUpRight size={14} /></Link>
          <button className="workspace-logout" type="button" onClick={logoutUser}><LogOut size={15} /><span>Sign out</span></button>
        </div>
      </nav>
    </header>
  );
}

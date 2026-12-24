
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  House,
  Tags,
  LayoutDashboard,
  PenSquare,
  Settings,
  LogIn,
  UserPlus,
  LogOut,
  PanelLeft,
  Search,
  Grid3X3,
  Monitor
} from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("sidebar-expanded", expanded);

    return () => {
      document.body.classList.remove("sidebar-expanded");
    };
  }, [expanded]);

  const getLinkClass = ({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link";

  const handleLogout = () => {
    logout();
    navigate("/home", { replace: true });
  };

  return (
    <aside className={`sidebar ${expanded ? "expanded-sidebar" : "compact-sidebar"}`}>

      {/* SIDEBAR HEADER */}
      <div className="sidebar-header">

        {expanded && (
          <NavLink to="/home" className="sidebar-brand">
            <span className="brand-symbol">◆</span>
            hashnode
          </NavLink>
        )}

        <button
          className="sidebar-toggle"
          onClick={() => setExpanded(!expanded)}
          title={expanded ? "Collapse sidebar" : "Expand sidebar"}
        >
          <PanelLeft size={22} />
        </button>

      </div>

      {/* SEARCH */}
      {expanded && (
        <div className="sidebar-search">
          <Search size={18} />
          <span>Search</span>
          <small>Ctrl K</small>
        </div>
      )}

      {/* NAVIGATION */}
      <div className="sidebar-navigation">

        <NavLink to="/home" className={getLinkClass} title="Home">
          <House size={21} />
          {expanded && <span>Home</span>}
        </NavLink>

        <NavLink to="/tags" className={getLinkClass} title="Explore Tags">
          <Tags size={21} />
          {expanded && <span>Explore Tags</span>}
        </NavLink>

        {user && (
          <>
            <NavLink to="/dashboard" className={getLinkClass} title="Dashboard">
              <LayoutDashboard size={21} />
              {expanded && <span>Dashboard</span>}
            </NavLink>

            <NavLink to="/editor/new" className={getLinkClass} title="Write Blog">
              <PenSquare size={21} />
              {expanded && <span>Write Blog</span>}
            </NavLink>

            <NavLink to="/settings" className={getLinkClass} title="Settings">
              <Settings size={21} />
              {expanded && <span>Settings</span>}
            </NavLink>
          </>
        )}

      </div>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        {expanded && (
          <div className="sidebar-extra">
            <div><Monitor size={19} /> Theme</div>
            <div><Grid3X3 size={19} /> More</div>
          </div>
        )}

        {user ? (
          <>
            <div className="sidebar-avatar" title={user.name}>
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <button
              className="sidebar-link sidebar-logout"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={21} />
              {expanded && <span>Logout</span>}
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={getLinkClass} title="Login">
              <LogIn size={21} />
              {expanded && <span>Sign in</span>}
            </NavLink>

            {expanded && (
              <NavLink to="/register" className={getLinkClass}>
                <UserPlus size={21} />
                <span>Get Started</span>
              </NavLink>
            )}
          </>
        )}

      </div>

    </aside>
  );
}

export default Navbar;

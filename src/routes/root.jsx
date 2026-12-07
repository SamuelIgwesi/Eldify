import { Outlet, NavLink } from "react-router-dom";
import Header from "../Components/Header";
import {
  Dashboard as DashboardIcon,
  LibraryMusic as LibraryMusicIcon,
  Diversity3 as Diversity3Icon,
  CollectionsBookmark as CollectionsBookmarkIcon,
  Person as PersonIcon,
  Assessment as AssessmentIcon,
} from "@mui/icons-material";

const navItems = [
  { to: "/dashboard", icon: <DashboardIcon />, label: "Dashboard" },
  { to: "/songs", icon: <LibraryMusicIcon />, label: "Songs" },
  { to: "/artists", icon: <Diversity3Icon />, label: "Artists" },
  { to: "/albums", icon: <CollectionsBookmarkIcon />, label: "Albums" },
  { to: "/users", icon: <PersonIcon />, label: "Users" },
  { to: "/reports", icon: <AssessmentIcon />, label: "Reports" },
];

export default function Root() {
  return (
    <div className="app-shell">
      <Header />
      <aside className="desktop-sidebar" aria-label="Main navigation">
        <p className="sidebar-caption">WORKSPACE</p>
        <nav>
          {navItems.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              {icon}<span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer"><span className="status-dot" /> All systems operational</div>
      </aside>
      <main className="main-content"><Outlet /></main>
      <nav className="mobile-nav" aria-label="Main navigation">
        {navItems.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} aria-label={label} className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}>
            {icon}<span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

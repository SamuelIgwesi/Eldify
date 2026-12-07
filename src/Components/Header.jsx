import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import imgLogo from "../assets/logo.png";

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  return (
    <header className="topbar">
      <a className="brand" href="/dashboard" aria-label="Eldify dashboard"><img src={imgLogo} alt="" /><span>Eldify</span></a>
      <label className="global-search">
        <SearchIcon fontSize="small" />
        <input type="search" placeholder="Search anything..." aria-label="Search" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions">
        <button className="icon-button notification-button" aria-label="Notifications"><NotificationsNoneIcon /></button>
        <div className="profile-wrap">
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="profile-button" aria-expanded={isDropdownOpen} type="button">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop" alt="" />
            <span className="profile-copy"><strong>Samuel Igwesi</strong><small>Administrator</small></span>
            <ArrowDropDownIcon className="profile-chevron" />
          </button>
          {isDropdownOpen && <div className="profile-menu"><button type="button">Your profile</button><button type="button">Sign out</button></div>}
        </div>
      </div>
    </header>
  );
}

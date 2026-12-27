
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Trophy,
  Home,
  Play,
  CalendarDays,
  BarChart3,
  MessageCircle,
  Settings,
  Search,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import "./Navbar.css";

const Navbar = ({}) => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user } = useSelector((store) => store.user);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Live Matches", path: "/live-matches", icon: Play },
    { name: "Schedule", path: "/schedule", icon: CalendarDays },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { name: "Statistics", path: "/statistics", icon: BarChart3 },
    { name: "FanChat", path: "/fanchat", icon: MessageCircle },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <header className="main-navbar">

      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/dashboard" className="navbar-logo">
          <div className="navbar-logo-icon">
            <Trophy size={25} />
          </div>

          <div>
            <h2>Krikbuzz<span>Live</span></h2>
            <small>CRICKET WORLD</small>
          </div>
        </NavLink>

        {/* Navigation */}
        <nav className={`navbar-menu ${mobileOpen ? "navbar-menu-open" : ""}`}>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "navbar-link-active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <button
            className="mobile-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>

        {/* Right Actions */}
        <div className="navbar-actions">

          <div className="navbar-search">
            <Search size={17} />
            <input placeholder="Search cricket..." />
          </div>

          <button className="navbar-notification">
            <Bell size={20} />
            <span></span>
          </button>

          {/* Profile */}
          <div className="navbar-profile-wrapper">

            <button
              className="navbar-profile"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="navbar-avatar">
                <User size={20} />
              </div>

              <div className="navbar-user-info">
                <strong>
                  {user?.name || user?.fullName || "Cricket Fan"}
                </strong>
                <small>Member</small>
              </div>

              <ChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="navbar-dropdown">

                <div className="dropdown-user">
                  <div className="navbar-avatar">
                    <User size={20} />
                  </div>
                  <div>
                    <strong>
                      {user?.name || user?.fullName || "Cricket Fan"}
                    </strong>
                    <small>{user?.email || "Member"}</small>
                  </div>
                </div>

                <button onClick={() => {
                  setProfileOpen(false);
                  navigate("/settings");
                }}>
                  <Settings size={17} />
                  Settings
                </button>

                <button
                  className="dropdown-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>
    </header>
  );
};

export default Navbar;

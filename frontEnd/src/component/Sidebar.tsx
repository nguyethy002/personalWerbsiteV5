import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Icon from "./Icon"; // Adjust the path to where your Icon component is located
import "../styles/Sidebar.sass";
import { LogoAnimated as Logo } from "../assets";

// Define the navigation items with correct FontAwesome icon styles
const NAV_ITEMS: { to: string; label: string; short?: string; icon: [string, string] }[] = [
  { to: "/", label: "Home", icon: ["fas", "home"] }, // Solid Home Icon
  { to: "/dashboard", label: "About", icon: ["fas", "info-circle"] }, // Solid Info Circle Icon
  { to: "/project", label: "Project", icon: ["fas", "folder"] }, // Solid Folder Icon
  { to: "/blog", label: "Blog", icon: ["fas", "pen"] }, // Solid Pen Icon
  { to: "/adventure", label: "Adventure", icon: ["fas", "compass"] },
  { to: "/prints", label: "3D Prints", short: "Prints", icon: ["fas", "cube"] },
  { to: "/youtube", label: "YouTube", icon: ["fab", "youtube"] },
];

const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Push the page over while the sidebar is open instead of covering it
  useEffect(() => {
    document.body.classList.toggle("sidebar-open", isSidebarOpen);
  }, [isSidebarOpen]);

  const toggleSidebar = () => {
    setSidebarOpen((prevState) => !prevState);
  };

  return (
    <>
      {/* Sidebar for large screens */}
      <div className="sidebar-container hidden md:flex">
        <div className="header">
          <div className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
          <img src={Logo} alt="Logo" className="sidebar-logo" />
            <nav>
              <ul>
                {NAV_ITEMS.map((item, index) => (
                  <React.Fragment key={item.to}>
                    <li>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) => (isActive ? "selected" : "")}
                      >
                        <Icon
                          icon={item.icon}  // Pass icon tuple
                          className="nav-icon"
                          style={{ marginRight: isSidebarOpen ? "10px" : "0" }}
                        />
                        {isSidebarOpen && <span className="label">{item.label}</span>}
                      </NavLink>
                    </li>
                    {index < NAV_ITEMS.length - 1 && <div className="line"></div>}
                  </React.Fragment>
                ))}
              </ul>
            </nav>
            <div className="sidebar-buttons">
              <button className="sidebar-toggle" onClick={toggleSidebar}>
                {isSidebarOpen ? "Close" : "Open"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom nav for small screens */}
      <nav className="bottom-nav flex md:hidden">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `bottom-nav-link${isActive ? " selected" : ""}`
            }
          >
            <Icon icon={item.icon} className="bottom-nav-icon" />
            <span className="bottom-nav-label">{item.short ?? item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Header;

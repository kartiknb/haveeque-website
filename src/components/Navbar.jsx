import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const darkModeEnabled = savedTheme === "dark";
    setIsDark(darkModeEnabled);
    document.documentElement.setAttribute("data-theme", darkModeEnabled ? "dark" : "light");
  }, []);

  const handleThemeToggle = (event) => {
    const darkModeEnabled = event.target.checked;
    setIsDark(darkModeEnabled);
    document.documentElement.setAttribute("data-theme", darkModeEnabled ? "dark" : "light");
    localStorage.setItem("theme", darkModeEnabled ? "dark" : "light");
  };

  return (
    <header className="site-header">
      <div className="logo">
        <img src="/logo.jpg" alt="Haveeque logo" className="logo-img" />
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/interior">Interior</NavLink>
        <NavLink to="/exterior">Exterior</NavLink>
        <NavLink to="/customize">Customize</NavLink>
        <NavLink to="/paint">Paint &amp; Finishes</NavLink>
        <NavLink className="cta" to="/contact">
          Get a Quote
        </NavLink>
      </nav>

      <div className="theme-switch">
        <label htmlFor="theme-toggle">
          <input
            type="checkbox"
            id="theme-toggle"
            aria-label="Toggle theme"
            checked={isDark}
            onChange={handleThemeToggle}
          />
          Theme
        </label>
      </div>
    </header>
  );
}

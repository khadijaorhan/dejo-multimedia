import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

import Logo from './Logo';

import '../styles/brand.css';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem('dejo-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return 'light';
}

function Navbar() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dejo-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  }

  return (
    <header className="dejo-navbar">
      <Logo />

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/editor">
          Editor
        </NavLink>

        <NavLink to="/gallery">
          Gallery
        </NavLink>

        <NavLink to="/my-gallery">
          My Gallery
        </NavLink>
      </nav>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-button"
          onClick={toggleTheme}
          title={
            theme === 'light'
              ? 'Switch to Dark Mode'
              : 'Switch to Light Mode'
          }
          aria-label={
            theme === 'light'
              ? 'Switch to Dark Mode'
              : 'Switch to Light Mode'
          }
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>

        <Link
          to="/profile"
          className="profile-button"
          title="My Profile"
          aria-label="My Profile"
        >
          ◉
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';

import '../styles/brand.css';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem('dejo-theme');
  return savedTheme === 'dark' ? 'dark' : 'light';
}

function Navbar() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dejo-theme', theme);
  }, [theme]);

  return (
    <header className="dejo-navbar">
      <Logo />

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/editor">Editor</NavLink>
        <NavLink to="/pipeline">Pipeline Studio</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/my-gallery">My Gallery</NavLink>
        <NavLink to="/community">Community</NavLink>
      </nav>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-button"
          onClick={() =>
            setTheme((current) =>
              current === 'light' ? 'dark' : 'light'
            )
          }
          aria-label="Toggle theme"
        >
          {theme === 'light' ? '\u263E' : '\u2600'}
        </button>

        <Link
          to="/profile"
          className="profile-button"
          title="My Profile"
          aria-label="My Profile"
        >
          {'\u25C9'}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
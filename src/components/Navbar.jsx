import React from 'react';

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-title">The Flag App</div>
        <img
          src={theme === 'dark' ? '/assets/techover-logo.png' : '/assets/techover-logo-dark.png'}
          alt="Techover logo"
          className="navbar-logo"
        />
        <button className="theme-toggle" onClick={toggleTheme}>
          <img 
            src="/assets/moon-bordered.svg" 
            alt="Moon icon" 
            className="theme-icon"
          />
          Dark Mode
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

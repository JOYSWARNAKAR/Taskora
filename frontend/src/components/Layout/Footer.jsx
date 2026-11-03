import React from 'react';
import { useLocation } from 'react-router-dom';
import './Layout.css';

function Footer() {
  const location = useLocation();

  if (location.pathname === '/tasks') return null;

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2026 Taskora by Joy Swarnakar.</p>
        <div className="footer-links">
          <a href="https://github.com/JOYSWARNAKAR/">Github</a>
          <a href="https://www.linkedin.com/in/joyswarnakar/">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
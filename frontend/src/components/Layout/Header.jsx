import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { UserButton } from "@clerk/react";
import { useAuth } from "../../contexts/useAuth";
import "./Layout.css";

const Header = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isTasksPage = location.pathname.startsWith("/tasks");
  const isAuthPage = location.pathname.startsWith("/login") ||
    location.pathname.startsWith("/register");
  const isHomePage = location.pathname === "/";

  if (isTasksPage || isAuthPage) return null;

  return (
    <header className={`header${isHomePage ? " header-landing" : ""}`}>
      <div className="header-content">
        <Link to="/" className="logo" aria-label="Taskora home">
          taskora<span>.</span>
        </Link>
        {isHomePage && (
          <button
            type="button"
            className="nav-toggle"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        )}
        <nav
          id="primary-navigation"
          className={`nav${isHomePage ? " nav-landing" : ""}${isMenuOpen ? " nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {isHomePage && (
            <div className="nav-sections">
              {[
                ["Home", "home"],
                ["About", "about"],
                ["Features", "features"],
                ["Contact", "contact"],
              ].map(([label, section]) => (
                <a
                  className="nav-link"
                  href={`#${section}`}
                  key={section}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          )}
          {user ? (
            <div className="nav-user">
              <Link
                to="/tasks"
                className={`nav-link nav-workspace${isHomePage ? " btn btn-primary" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                My workspace
              </Link>
              <UserButton
                appearance={{
                  variables: {
                    colorPrimary: "#e6a45b",
                    colorBackground: "#141414",
                    colorText: "#f5f5f5",
                    colorTextSecondary: "#99958f",
                    borderRadius: "10px",
                  },
                  elements: {
                    userButtonPopoverCard: "taskora-profile-popover",
                    userButtonPopoverMain: "taskora-profile-main",
                    userButtonPopoverActionButton: "taskora-profile-action",
                    userButtonPopoverActionButtonText: "taskora-profile-action-text",
                    userButtonPopoverActionButtonIcon: "taskora-profile-action-icon",
                    userButtonPopoverFooter: "taskora-profile-footer",
                    userPreviewMainIdentifier: "taskora-profile-primary",
                    userPreviewSecondaryIdentifier: "taskora-profile-secondary",
                  },
                }}
              />
            </div>
          ) : (
            <div className="nav-auth">
              <Link
                to="/login"
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`nav-link nav-register${isHomePage ? " btn btn-primary" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Get started
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { UserButton } from "@clerk/react";
import { useAuth } from "../../contexts/useAuth";
import "./Layout.css";

const Header = () => {
  const { user } = useAuth();
  const location = useLocation();
  const firstName = user?.name?.split(" ")[0] || "User";
  const isTasksPage = location.pathname.startsWith("/tasks");
  const isAuthPage = location.pathname.startsWith("/login") ||
    location.pathname.startsWith("/register");

  if (isTasksPage || isAuthPage) return null;

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>Taskora</h1>
        </Link>
        <nav className="nav">
          {user ? (
            <div className="nav-user">
              <span className="welcome-text">Welcome, {firstName}</span>
              <Link to="/tasks" className="nav-link">Tasks</Link>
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
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
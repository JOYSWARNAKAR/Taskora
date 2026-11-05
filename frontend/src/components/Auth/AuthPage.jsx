import { SignIn, SignUp } from "@clerk/react";
import { Link, useLocation } from "react-router-dom";
import { getSafeRedirectUrl } from "../../utils/authRedirect";
import "./AuthForm.css";

const termsUrl =
  import.meta.env.VITE_TERMS_URL || "https://taskora.joyswarnakar.co.in/terms";
const privacyUrl =
  import.meta.env.VITE_PRIVACY_URL || "https://taskora.joyswarnakar.co.in/privacy";

const clerkAppearance = {
  variables: {
    colorPrimary: "#e6a45b",
    colorBackground: "#141414",
    colorInputBackground: "#10100f",
    colorInputText: "#f5f5f5",
    colorText: "#f5f5f5",
    colorTextSecondary: "#99958f",
    colorNeutral: "#99958f",
    borderRadius: "10px",
    fontFamily: "Manrope, sans-serif",
  },
  elements: {
    card: "taskora-clerk-card",
    rootBox: "taskora-clerk-root",
    headerTitle: "taskora-clerk-title",
    headerSubtitle: "taskora-clerk-subtitle",
    socialButtonsBlockButton: "taskora-clerk-social-button",
    formFieldInput: "taskora-clerk-input",
    formButtonPrimary: "taskora-clerk-submit",
    footerActionLink: "taskora-clerk-link",
    footerActionText: "taskora-clerk-footer-text",
    footer: "taskora-clerk-footer",
    footerPages: "taskora-clerk-footer",
    footerPagesLink: "taskora-clerk-link",
    dividerLine: "taskora-clerk-divider",
    dividerText: "taskora-clerk-divider-text",
    identityPreviewText: "taskora-clerk-preview",
    formFieldLabel: "taskora-clerk-label",
  },
  layout: {
    socialButtonsPlacement: "top",
    socialButtonsVariant: "blockButton",
    termsPageUrl: termsUrl,
    privacyPageUrl: privacyUrl,
  },
};

export default function AuthPage({ mode }) {
  const location = useLocation();
  const redirectUrl = getSafeRedirectUrl(location);
  const isSignIn = mode === "sign-in";

  return (
    <section className="auth-container">
      <div className="auth-form">
        <Link to="/" className="auth-brand" aria-label="Taskora home">
          taskora<span>.</span>
        </Link>
        <div className="auth-intro">
          <h1>{isSignIn ? "Welcome back" : "Create your account"}</h1>
          <p>
            {isSignIn
              ? "Sign in to pick up where you left off."
              : "A calmer way to organize everything on your plate."}
          </p>
        </div>
        {isSignIn ? (
          <SignIn
            routing="path"
            path="/login"
            signUpUrl={`/register${location.search}`}
            forceRedirectUrl={redirectUrl}
            appearance={clerkAppearance}
          />
        ) : (
          <SignUp
            routing="path"
            path="/register"
            signInUrl={`/login${location.search}`}
            forceRedirectUrl={redirectUrl}
            appearance={clerkAppearance}
          />
        )}
        <p className="auth-legal">
          By continuing, you agree to our{" "}
          <a href={termsUrl} target="_blank" rel="noreferrer">
            Terms
          </a>{" "}
          and{" "}
          <a href={privacyUrl} target="_blank" rel="noreferrer">
            Privacy Policy
          </a>
          .
        </p>
        <p className="auth-switch">
          {isSignIn ? "New to Taskora?" : "Already have an account?"}{" "}
          <Link
            to={{
              pathname: isSignIn ? "/register" : "/login",
              search: location.search,
            }}
          >
            {isSignIn ? "Create an account" : "Sign in"}
          </Link>
        </p>
      </div>
    </section>
  );
}

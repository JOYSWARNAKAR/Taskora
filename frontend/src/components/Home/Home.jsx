import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  {
    number: "01",
    title: "Get it out of your head",
    description:
      "Capture the little things and big priorities in one calm, dependable place.",
    icon: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
        <rect x="3" y="3" width="18" height="18" rx="5" />
      </>
    ),
  },
  {
    number: "02",
    title: "Know what comes next",
    description:
      "Set a clear priority and turn a busy list into a thoughtful plan for today.",
    icon: (
      <>
        <path d="m9 11 3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </>
    ),
  },
  {
    number: "03",
    title: "Keep your momentum",
    description:
      "See what is in progress, celebrate what is done, and move forward at your pace.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-5 5" />
      </>
    ),
  },
];

function Home() {
  return (
    <div className="landing-page">
      <section className="home-section" id="home">
        <div className="home-container home-hero">
          <div className="home-content">
            <span className="home-eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              A little more focus, every day
            </span>
            <h1>
              Make room for your <span>best work.</span>
            </h1>
            <p className="home-intro">
              A calmer place for your to-dos, your priorities, and everything
              you want to get done—one step at a time.
            </p>
            <div className="home-actions">
              <Link to="/register" className="btn btn-primary home-primary">
                Find your focus
                <span aria-hidden="true">↗</span>
              </Link>
              <a href="#features" className="home-text-link">
                See how it works <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="home-note">
              <span className="note-check" aria-hidden="true">✓</span>
              Simple by design. Ready when you are.
            </div>
          </div>

          <div className="home-visual" aria-label="Taskora task list preview">
            <div className="visual-glow" aria-hidden="true" />
            <div className="task-preview">
              <div className="preview-topbar">
                <div className="preview-brand">
                  <span className="preview-brand-mark" aria-hidden="true">✓</span>
                  taskora
                </div>
                <span className="preview-date">YOUR SPACE</span>
              </div>
              <div className="preview-heading">
                <div>
                  <span className="preview-kicker">A fresh start</span>
                  <h2>Today, at your pace.</h2>
                </div>
                <span className="preview-avatar" aria-hidden="true">J</span>
              </div>
              <div className="preview-progress">
                <div className="progress-label">
                  <span>A little progress</span>
                  <span>2 of 4</span>
                </div>
                <div className="progress-track"><span /></div>
              </div>
              <div className="preview-tasks">
                <div className="preview-task is-complete">
                  <span className="task-check" aria-hidden="true">✓</span>
                  <span>Plan the week ahead</span>
                  <span className="task-tag">DONE</span>
                </div>
                <div className="preview-task is-complete">
                  <span className="task-check" aria-hidden="true">✓</span>
                  <span>Clear a little headspace</span>
                  <span className="task-tag">DONE</span>
                </div>
                <div className="preview-task">
                  <span className="task-check" aria-hidden="true" />
                  <span>Make progress on the big idea</span>
                  <span className="task-priority">FOCUS</span>
                </div>
                <div className="preview-task">
                  <span className="task-check" aria-hidden="true" />
                  <span>Take a well-earned break</span>
                  <span className="task-priority">LATER</span>
                </div>
              </div>
              <div className="preview-footer">
                <span><span className="preview-live-dot" /> One thing at a time</span>
                <span>↗</span>
              </div>
            </div>
            <div className="visual-caption">
              <span className="caption-spark" aria-hidden="true">✳</span>
              A clearer view of what matters
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about">
          <span>Scroll to explore</span>
          <span className="scroll-cue-line" aria-hidden="true" />
        </a>
      </section>

      <section className="about-section landing-section" id="about">
        <div className="home-container about-layout">
          <div className="section-heading">
            <span className="section-eyebrow">A better kind of busy</span>
            <h2>Productivity should feel <span>like progress.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              Your day is full enough. Taskora gives your plans a home, without
              adding another complicated system to manage.
            </p>
            <p>
              Keep your priorities close, find your next step, and let the rest
              wait. Make progress in a way that feels like yours.
            </p>
            <Link to="/docs" className="about-link">
              A quick introduction <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="about-principles">
            <article className="principle">
              <span className="principle-index">01 / CLEAR</span>
              <h3>Less noise</h3>
              <p>Just the essentials to keep your attention where you want it.</p>
            </article>
            <article className="principle">
              <span className="principle-index">02 / YOURS</span>
              <h3>Your own rhythm</h3>
              <p>A flexible space that works with your day, not against it.</p>
            </article>
            <article className="principle">
              <span className="principle-index">03 / STEADY</span>
              <h3>Small wins count</h3>
              <p>Make meaningful progress, one checked-off task at a time.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="features-section landing-section" id="features">
        <div className="home-container">
          <div className="features-heading">
            <div className="section-heading">
              <span className="section-eyebrow">Everything in its place</span>
              <h2>Clear the list.<br /><span>Keep the momentum.</span></h2>
            </div>
            <p>
              Thoughtful tools for the everyday work of getting things done.
              Nothing more to learn than what you need.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {feature.icon}
                    </svg>
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section landing-section" id="contact">
        <div className="home-container contact-panel">
          <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
          <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
          <div className="contact-content">
            <span className="section-eyebrow">Your next step starts here</span>
            <h2>Ready for a little more <span>headspace?</span></h2>
            <p>Start with one task. See where a clearer day can take you.</p>
            <div className="contact-actions">
              <Link to="/register" className="btn btn-primary home-primary">
                Get started with Taskora <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/docs" className="contact-docs-link">Explore the guide</Link>
            </div>
          </div>
          <div className="contact-mark" aria-hidden="true">t.</div>
        </div>
      </section>
    </div>
  );
}

export default Home;

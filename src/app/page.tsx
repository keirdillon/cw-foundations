"use client";

import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    office: "",
    trackInterest: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Registration failed");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-left">
          <Image
            className="nav-logo"
            src="/images/cw-logo.png"
            alt="Coastal Wealth"
            width={130}
            height={26}
          />
          <div className="nav-divider" />
          <span className="nav-label">Foundations Program</span>
        </div>
        <a href="#register" className="nav-cta">
          Register Now
        </a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-tag label">4-Part Training Series</div>
            <h1 className="hero-headline">
              Foundations
              <em>Program</em>
            </h1>
            <p className="hero-sub">
              A clear, repeatable system designed to sharpen your financial
              planning process, increase case size, and build the confidence to
              deliver more value to every client.
            </p>
            <a href="#register" className="hero-cta">
              Reserve Your Spot
            </a>
          </div>
          <div className="hero-image">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Advisor"
              width={440}
              height={540}
              priority
            />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="stats-bar fade-in">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-value display-font">4</div>
            <div className="stat-label">Sessions</div>
          </div>
          <div className="stat-item">
            <div className="stat-value display-font">Q2</div>
            <div className="stat-label">Timeline</div>
          </div>
          <div className="stat-item">
            <div className="stat-value display-font">1:1</div>
            <div className="stat-label">Coaching</div>
          </div>
          <div className="stat-item">
            <div className="stat-value display-font">Virtual</div>
            <div className="stat-label">Format</div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text fade-in">
              <span className="label">About This Training</span>
              <h2 className="section-title">
                Built for Advisors Ready to <em>Sharpen</em> Their Process
              </h2>
              <div className="about-body">
                <p>
                  Designed for advisors who have recently become licensed, and
                  those who want to sharpen their financial planning process,
                  deliver more value to clients, and build greater consistency
                  and confidence.
                </p>
                <p>
                  The goal is to provide a clear, repeatable system that helps
                  you increase planning activity, case size, and overall
                  production.
                </p>
              </div>
            </div>
            <div className="about-image fade-in fade-delay-2">
              <Image
                src="/images/about.jpg"
                alt="Training"
                width={420}
                height={480}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="curriculum">
        <div className="container">
          <div className="curriculum-header fade-in">
            <span className="label">The Curriculum</span>
            <h2 className="section-title">
              Four Sessions. One Complete <em>System.</em>
            </h2>
            <p className="sub">
              Each session builds on the last, giving you a comprehensive
              framework from first conversation to implementation.
            </p>
          </div>
          <div className="session-grid">
            <div className="s-card active fade-in fade-delay-1">
              <div className="s-card-top">
                <span className="s-card-number">Session 01</span>
                <span className="s-card-badge badge-open">
                  Registration Open
                </span>
              </div>
              <h3 className="s-card-title">Language &amp; Communication</h3>
              <p className="s-card-desc">
                Master the standardized approach language that builds client
                confidence and creates consistency across every planning
                conversation.
              </p>
              <span className="s-card-date">April 15 &middot; 1:00 PM</span>
            </div>
            <div className="s-card fade-in fade-delay-2">
              <div className="s-card-top">
                <span className="s-card-number">Session 02</span>
                <span className="s-card-badge badge-soon">Coming Soon</span>
              </div>
              <h3 className="s-card-title">PowerPoint Mastery</h3>
              <p className="s-card-desc">
                Learn the standardized presentation framework and communications
                tools that elevate your client-facing materials.
              </p>
            </div>
            <div className="s-card fade-in fade-delay-3">
              <div className="s-card-top">
                <span className="s-card-number">Session 03</span>
                <span className="s-card-badge badge-soon">Coming Soon</span>
              </div>
              <h3 className="s-card-title">Financial Planning Process</h3>
              <p className="s-card-desc">
                Walk through the complete planning process from discovery to
                recommendation, building a repeatable system you can run with
                confidence.
              </p>
            </div>
            <div className="s-card fade-in fade-delay-4">
              <div className="s-card-top">
                <span className="s-card-number">Session 04</span>
                <span className="s-card-badge badge-soon">Coming Soon</span>
              </div>
              <h3 className="s-card-title">Implementation</h3>
              <p className="s-card-desc">
                Put it all together. Take the language, tools, and process and
                build a sustainable practice rhythm that drives production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="pillars">
        <div className="container">
          <div className="pillars-header fade-in">
            <span className="label">What You&apos;ll Get</span>
            <h2 className="section-title">
              Three Pillars of <em>Development</em>
            </h2>
          </div>
          <div className="pillar-grid">
            <div className="pillar-card fade-in fade-delay-1">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="pillar-title">Approach Language</h3>
              <p className="pillar-desc">
                A standardized client communication framework that builds trust
                and creates consistency in every planning conversation.
              </p>
            </div>
            <div className="pillar-card fade-in fade-delay-2">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3 className="pillar-title">Standardized Presentations</h3>
              <p className="pillar-desc">
                Professional PowerPoint tools and communications templates that
                elevate how you present to clients and prospects.
              </p>
            </div>
            <div className="pillar-card fade-in fade-delay-3">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="pillar-title">Personalized 1:1 Coaching</h3>
              <p className="pillar-desc">
                Ongoing quarterly curriculum paired with individualized coaching
                sessions with Home Office to accelerate your growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARALLAX QUOTE */}
      <section className="parallax-quote">
        <div className="parallax-bg" />
        <div className="parallax-overlay" />
        <div className="parallax-content fade-in">
          <blockquote>
            The advisors who build a repeatable system early are the ones who
            scale fastest and serve clients best.
          </blockquote>
          <cite>Coastal Wealth Leadership</cite>
        </div>
      </section>

      {/* SIGNUP FORM */}
      <section className="signup" id="register">
        <div className="container">
          <div className="signup-grid">
            <div className="signup-text fade-in">
              <span className="label">Get Started</span>
              <h2 className="section-title">
                Register Your <em>Interest</em>
              </h2>
              <p className="sub">
                Secure your spot in the Foundations Program. Calendar invites
                will follow once your registration is confirmed.
              </p>
              <ul className="signup-benefits">
                <li>
                  4-part virtual training series covering the full planning
                  lifecycle
                </li>
                <li>Personalized 1:1 coaching with Home Office</li>
                <li>Standardized presentation tools and templates</li>
                <li>
                  Repeatable system designed to increase case size and production
                </li>
              </ul>
            </div>
            <div className="signup-form-wrap fade-in fade-delay-2">
              <div className="form-card">
                {submitted ? (
                  <div className="form-success">
                    <h3>You&apos;re Registered!</h3>
                    <p>
                      Thank you for registering for the Foundations Program.
                      You&apos;ll receive a confirmation email shortly. Calendar
                      invites will follow once your registration is confirmed.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3>Reserve Your Spot</h3>
                    <p className="form-sub">All fields are required</p>
                    <form onSubmit={handleSubmit}>
                      <div className="form-group">
                        <label>Full Name</label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input
                          type="email"
                          placeholder="your.email@example.com"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Office</label>
                        <select
                          required
                          value={formData.office}
                          onChange={(e) =>
                            setFormData({ ...formData, office: e.target.value })
                          }
                        >
                          <option value="" disabled>
                            Select your office
                          </option>
                          <option>Fort Lauderdale</option>
                          <option>Boca Raton</option>
                          <option>Miami</option>
                          <option>West Palm Beach</option>
                          <option>Tampa</option>
                          <option>Orlando</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Session Interest</label>
                        <select
                          required
                          value={formData.trackInterest}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              trackInterest: e.target.value,
                            })
                          }
                        >
                          <option value="" disabled>
                            Which session(s) are you interested in?
                          </option>
                          <option>Language &amp; Communication</option>
                          <option>PowerPoint Mastery</option>
                          <option>Financial Planning Process</option>
                          <option>Implementation</option>
                          <option>All Sessions</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        className="form-submit"
                        disabled={submitting}
                      >
                        {submitting ? "Registering..." : "Register Now"}
                      </button>
                      {error && <p className="form-error">{error}</p>}
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-left">
              Coastal Wealth &middot; Financial Planning Foundations Program
              &middot; For registered representatives and financial advisors of
              Coastal Wealth only.
            </div>
            <div className="footer-right">foundations.mycoastalwealth.com</div>
          </div>
        </div>
      </footer>
    </>
  );
}

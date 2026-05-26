import React from 'react'

export default function About() {
  return (
    <section className="page about-page">
      <div className="section-block intro-block">
        <span className="eyebrow">Our approach</span>
        <h1>We design dark mode with precision, comfort, and clarity.</h1>
        <p>
          Every component, pattern, and page is crafted to feel elegant in low-light environments while retaining strong usability and visual hierarchy.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h2>Design principles</h2>
          <p>Soft contrast, layered depth, and calm transitions create a premium experience without sacrificing readability.</p>
        </article>
        <article className="about-card">
          <h2>Brand experience</h2>
          <p>Consistent spacing, clear iconography, and modern typography help product stories feel unified and memorable.</p>
        </article>
        <article className="about-card">
          <h2>Performance-first</h2>
          <p>Lightweight styles, clean structure, and modular sections keep pages fast and easy to scale.</p>
        </article>
      </div>

      <div className="stats-panel">
        <div>
          <p className="stat-value">10+</p>
          <p className="stat-label">Core sections</p>
        </div>
        <div>
          <p className="stat-value">5x</p>
          <p className="stat-label">Faster prototyping</p>
        </div>
        <div>
          <p className="stat-value">100%</p>
          <p className="stat-label">Design-ready accessibility</p>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="page home-page">
      <div className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Design system for modern products</span>
          <h1>Build immersive dark experiences with clarity and calm.</h1>
          <p>
            Create polished layouts, readable typography, and subtle motion that keep users focused and comfortable in every light mode.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/about">
              Explore our story
            </Link>
            <Link className="btn ghost" to="/blog">
              Read the blog
            </Link>
          </div>
        </div>

        <div className="hero-cards">
          <article className="hero-card accent">
            <h3>Purposeful contrast</h3>
            <p>Fine-tuned surfaces, interactive shadows, and accessible spacing for calm readability.</p>
          </article>
          <article className="hero-card">
            <h3>Responsive layouts</h3>
            <p>Flexible sections that feel natural on mobile, tablet, and desktop screens.</p>
          </article>
          <article className="hero-card">
            <h3>Inclusive typography</h3>
            <p>Large headings, neutral text tones, and clear visual hierarchy for every user.</p>
          </article>
        </div>
      </div>

      <section className="feature-grid">
        <article className="feature-panel">
          <h2>Focused interactions</h2>
          <p>Micro-interactions are designed to be quiet, meaningful, and consistent across every touchpoint.</p>
        </article>
        <article className="feature-panel">
          <h2>Accessible by default</h2>
          <p>High contrast text, generous tap targets, and a friendly navigation system for all audiences.</p>
        </article>
        <article className="feature-panel">
          <h2>Fast to customize</h2>
          <p>Use simple utility classes, theme tokens, and layout blocks to launch faster with confidence.</p>
        </article>
      </section>
    </section>
  )
}

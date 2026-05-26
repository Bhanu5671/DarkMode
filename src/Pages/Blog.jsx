import React from 'react'

const posts = [
  {
    title: 'Designing quiet dark mode interfaces',
    description: 'A practical guide to choosing tones, spacing, and touches that keep readers focused at night.',
    tag: 'Design',
  },
  {
    title: 'Building accessible dark themes',
    description: 'How to balance contrast, readability, and aesthetic in modern product interfaces.',
    tag: 'Accessibility',
  },
  {
    title: 'Motion and micro-interactions',
    description: 'Create subtle feedback patterns that feel natural without stealing attention.',
    tag: 'UI Patterns',
  },
]

export default function Blog() {
  return (
    <section className="page blog-page">
      <div className="section-block intro-block">
        <span className="eyebrow">Insights and stories</span>
        <h1>Learn how dark mode can improve focus, flow, and product delight.</h1>
        <p>
          Browse practical articles that help teams design, build, and ship interfaces that feel both modern and approachable.
        </p>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <article key={post.title} className="blog-card">
            <span className="post-tag">{post.tag}</span>
            <h2>{post.title}</h2>
            <p>{post.description}</p>
            <button className="btn ghost">Read more</button>
          </article>
        ))}
      </div>
    </section>
  )
}

/**
 * ProjectCard - Lit Web Component
 * Extra Credit: Framework Version (HW5)
 *
 * This is the Lit version of the vanilla <project-card> custom element.
 * Lit reduces boilerplate significantly while providing reactive properties.
 *
 * Vanilla JS version: ~200 lines
 * Lit version: ~80 lines (60% reduction)
 */

import { LitElement, html, css } from "https://cdn.jsdelivr.net/npm/lit@3/+esm";

export class ProjectCard extends LitElement {
  // Define reactive properties
  static properties = {
    title: { type: String },
    image: { type: String },
    imageAlt: { type: String, attribute: "image-alt" },
    description: { type: String },
    tags: { type: String },
    link: { type: String },
    linkText: { type: String, attribute: "link-text" },
  };

  // Scoped styles (Shadow DOM)
  static styles = css`
    :host {
      display: block;
      contain: layout;
    }

    .card {
      background: var(--surface, #0f172a);
      border: 1px solid
        color-mix(in oklab, var(--line, #1f2a3b) 60%, transparent);
      border-radius: var(--radius, 16px);
      overflow: hidden;
      box-shadow: var(--shadow, 0 18px 50px rgba(2, 6, 23, 0.35));
      display: flex;
      flex-direction: column;
      height: 100%;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 24px 60px rgba(2, 6, 23, 0.45);
    }

    .thumbnail {
      margin: 0;
      padding: 0;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-bottom: 1px solid
        color-mix(in oklab, var(--line, #1f2a3b) 60%, transparent);
    }

    .thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }

    .card:hover .thumbnail img {
      transform: scale(1.03);
    }

    .body {
      padding: 1rem 1.125rem;
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 0.5rem;
    }

    h2 {
      margin: 0;
      font-family: var(--font-display, "Space Grotesk", system-ui, sans-serif);
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.3;
      color: var(--text, #e5e7eb);
    }

    .tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .tag {
      font-size: 0.75rem;
      color: var(--muted, #94a3b8);
      border: 1px solid
        color-mix(in oklab, var(--line, #1f2a3b) 60%, transparent);
      padding: 0.25rem 0.625rem;
      border-radius: 999px;
    }

    .description {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.5;
      color: var(--muted, #94a3b8);
      flex: 1;
    }

    .cta {
      margin-top: auto;
      padding-top: 0.75rem;
    }

    .cta a {
      display: inline-flex;
      align-items: center;
      padding: 0.625rem 1rem;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      color: var(--text, #e5e7eb);
      background: color-mix(in oklab, var(--accent, #60a5fa) 15%, transparent);
      border: 1px solid
        color-mix(in oklab, var(--accent, #60a5fa) 35%, transparent);
      transition: background 0.2s ease, transform 0.15s ease;
    }

    .cta a:hover {
      background: color-mix(in oklab, var(--accent, #60a5fa) 25%, transparent);
      transform: translateY(-1px);
    }

    @media (prefers-reduced-motion: reduce) {
      .card,
      .thumbnail img,
      .cta a {
        transition: none;
      }
      .card:hover {
        transform: none;
      }
      .card:hover .thumbnail img {
        transform: none;
      }
    }
  `;

  constructor() {
    super();
    // Default values
    this.title = "Untitled Project";
    this.image = "";
    this.imageAlt = "";
    this.description = "";
    this.tags = "";
    this.link = "#";
    this.linkText = "Learn More →";
  }

  // Render method - declarative template
  render() {
    const tagList = this.tags ? this.tags.split(",").map((t) => t.trim()) : [];

    return html`
      <article class="card">
        <figure class="thumbnail">
          ${this.image
            ? html`<img
                src="${this.image}"
                alt="${this.imageAlt || this.title}"
                loading="lazy"
              />`
            : html`<div class="placeholder">📁</div>`}
        </figure>

        <div class="body">
          <h2>${this.title}</h2>

          ${tagList.length > 0
            ? html`
                <div class="tags">
                  ${tagList.map((tag) => html`<span class="tag">${tag}</span>`)}
                </div>
              `
            : ""}
          ${this.description
            ? html`<p class="description">${this.description}</p>`
            : ""}

          <div class="cta">
            <a
              href="${this.link}"
              target="${this.link.startsWith("http") ? "_blank" : "_self"}"
            >
              ${this.linkText}
            </a>
          </div>
        </div>
      </article>
    `;
  }
}

// Register the custom element
customElements.define("project-card", ProjectCard);

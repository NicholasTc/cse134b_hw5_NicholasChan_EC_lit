# CSE 134B HW5 Extra Credit - Lit Framework Version

This is the **complete portfolio recreation** using the **Lit** Web Components framework, built for Extra Credit A.

## Links

- **Deployment**: [Cloudflare Pages URL] *(Add after deployment)*
- **Vanilla JS Version**: [github.com/NicholasTc/cse134b_hw5_NicholasChan](https://github.com/NicholasTc/cse134b_hw5_NicholasChan)

---

## Analysis: Vanilla JS vs Lit Framework

### Lines of Code Comparison

| Component | Vanilla JS | Lit | Reduction |
|-----------|-----------|-----|-----------|
| `<project-card>` component | ~200 lines | ~95 lines | **52% less** |
| Data loading script | ~150 lines | ~140 lines | 7% less |
| CRUD operations | ~200 lines | ~195 lines | ~3% less |
| Total JS/Component Code | ~550 lines | ~430 lines | **22% less** |

**Key Finding**: The biggest reduction is in the **custom element component** itself, where Lit's declarative templating eliminates manual DOM manipulation.

### Code Quality Improvements

| Aspect | Vanilla JS | Lit |
|--------|-----------|-----|
| Template Syntax | Template literals with manual escaping | Tagged `html` template with auto-escaping |
| Reactivity | Manual attribute observation | Automatic via `static properties` |
| Shadow DOM | Manual `attachShadow()` + innerHTML | Built-in via `LitElement` |
| CSS Scoping | Manual `<style>` in shadow | Static `css` template with optimizations |
| Re-renders | Full re-render on change | Efficient diffing, updates only changed parts |

### Performance Analysis

| Metric | Vanilla JS | Lit |
|--------|-----------|-----|
| Initial JS Bundle | 0 KB (no framework) | ~16 KB (Lit via CDN) |
| First Contentful Paint | Faster (no framework load) | Slightly slower |
| Subsequent Renders | Manual DOM updates | Optimized partial updates |
| Memory Usage | Lower baseline | Higher baseline, efficient long-term |

**Performance Trade-off**: 
- Vanilla JS has **zero framework overhead** and faster initial load
- Lit provides **efficient re-renders** for dynamic content updates
- For a small portfolio site, Vanilla JS is adequate
- For apps with frequent state changes, Lit's diffing algorithm provides better performance

### Developer Experience

| Aspect | Vanilla JS | Lit |
|--------|-----------|-----|
| Learning Curve | Steeper for Web Components | Built-in best practices |
| Boilerplate | More repetitive code | Less repetitive |
| Error Handling | Manual | Better built-in support |
| TypeScript Support | Optional, requires setup | Excellent built-in support |
| Ecosystem | DIY patterns | Established patterns |

---

## Project Structure

```
cse134b_hw5_NicholasChan_EC_lit/
├── index.html          # Homepage with hero, projects, about, contact
├── projects.html       # Dedicated projects gallery page
├── about.html          # About page with skills grid
├── contact.html        # Contact page with form
├── crud.html           # CRUD operations page
├── styles.css          # Full styling (no framework required)
├── README.md           # This analysis
├── components/
│   └── project-card.js # Lit custom element (~95 lines)
└── scripts/
    ├── project-loader.js  # Data loading (Local + Remote)
    └── project-crud.js    # CRUD operations
```

---

## How to Run Locally

```bash
# Navigate to the project
cd cse134b_hw5_NicholasChan_EC_lit

# Start a local server (required for ES modules)
python3 -m http.server 8081

# Open in browser
open http://localhost:8081
```

---

## Features Implemented

- [x] Full homepage with hero section
- [x] Projects gallery with Lit `<project-card>` components
- [x] About page with skills grid
- [x] Contact page with form
- [x] Data loading from localStorage and JSONBin (remote)
- [x] CRUD operations (Create, Read, Update, Delete)
- [x] Responsive design
- [x] Accessibility features (skip links, ARIA labels)
- [x] Reduced motion support

---

## Conclusion

**When to use Vanilla JS:**
- Small, static sites with minimal interactivity
- When bundle size is critical
- When learning Web Components fundamentals

**When to use Lit:**
- Components with frequent state changes
- Larger applications with many components
- When developer productivity matters more than minimal bundle size
- When you want automatic reactivity without a full framework

For this portfolio project, **both approaches work well**. Lit reduces boilerplate and improves maintainability, while Vanilla JS keeps the bundle size at zero. The choice depends on project requirements and team preferences.

---

*CSE 134B - Web Client Languages - HW5 Extra Credit A*

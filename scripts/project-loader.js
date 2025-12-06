/**
 * Project Loader - Lit Version
 * Extra Credit: Framework Version (HW5)
 * 
 * Handles loading project data from localStorage and JSONBin.
 * Works with the Lit-based <project-card> component.
 */

// Configuration
const JSONBIN_BIN_ID = "69329106d0ea881f40142e11";
const JSONBIN_API_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}/latest`;
const JSONBIN_API_KEY = "$2a$10$WG.hF3jo444/Jl.6ZjO5j.groaAbea2j77mVMJwfxPtMPjNGdPTya";
const LOCAL_STORAGE_KEY = "ntc-projects-data-lit";

// Default projects for localStorage
const DEFAULT_PROJECTS = [
  {
    id: "proj-001",
    title: "GymApp — Fitness Tracker",
    image: "https://picsum.photos/800/450?random=301",
    imageAlt: "GymApp mobile interface",
    description: "Full-stack fitness app with Flask and React. 42% faster queries.",
    tags: "Flask, React, PostgreSQL",
    link: "https://github.com/NicholasTc",
    linkText: "GitHub →"
  },
  {
    id: "proj-002",
    title: "Pollen & Air Quality Widget",
    image: "https://picsum.photos/800/450?random=302",
    imageAlt: "WordPress widget showing air quality",
    description: "WordPress widget with Google APIs. 38% performance improvement.",
    tags: "WordPress, APIs, JavaScript",
    link: "#",
    linkText: "Live Site →"
  },
  {
    id: "proj-003",
    title: "AI Resume Parser",
    image: "https://picsum.photos/800/450?random=303",
    imageAlt: "Resume parsing interface",
    description: "Python tool using OpenAI. 85% accuracy across formats.",
    tags: "Python, OpenAI, NLP",
    link: "https://github.com/NicholasTc",
    linkText: "View Code →"
  },
  {
    id: "proj-004",
    title: "Accessible Weather Dashboard",
    image: "https://picsum.photos/800/450?random=304",
    imageAlt: "Accessible weather dashboard",
    description: "WCAG 2.1 AA compliant. ARIA-labeled, keyboard navigable.",
    tags: "JavaScript, A11y, ARIA",
    link: "#",
    linkText: "Demo →"
  }
];

// DOM Elements
let projectsContainer;
let loadLocalBtn;
let loadRemoteBtn;
let statusMessage;

// Initialize localStorage
function initializeLocalStorage() {
  if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_PROJECTS));
  }
}

// Show loading spinner
function showSpinner() {
  if (!projectsContainer) return;
  projectsContainer.innerHTML = `
    <div class="loading-spinner" role="status">
      <div class="spinner"></div>
      <p>Loading projects...</p>
    </div>
  `;
}

// Render projects using Lit components
function renderProjects(projects, source) {
  if (!projectsContainer) return;
  
  projectsContainer.innerHTML = "";

  if (!projects || projects.length === 0) {
    projectsContainer.innerHTML = '<p class="no-projects">No projects found.</p>';
    return;
  }

  // Create Lit-based project-card elements
  projects.forEach((project) => {
    const card = document.createElement("project-card");
    card.title = project.title || "Untitled";
    card.image = project.image || "";
    card.imageAlt = project.imageAlt || "";
    card.description = project.description || "";
    card.tags = project.tags || "";
    card.link = project.link || "#";
    card.linkText = project.linkText || "Learn More →";
    projectsContainer.appendChild(card);
  });

  updateStatus(`Loaded ${projects.length} projects from ${source}`, "success");
}

// Load from localStorage
function loadFromLocal() {
  updateStatus("Loading from localStorage...", "loading");
  showSpinner();

  setTimeout(() => {
    try {
      let data = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!data) {
        initializeLocalStorage();
        data = localStorage.getItem(LOCAL_STORAGE_KEY);
      }
      const projects = JSON.parse(data);
      renderProjects(projects, "localStorage");
    } catch (error) {
      updateStatus(`Error: ${error.message}`, "error");
    }
  }, 300);
}

// Load from JSONBin
async function loadFromRemote() {
  updateStatus("Fetching from JSONBin...", "loading");
  showSpinner();

  try {
    const response = await fetch(JSONBIN_API_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": JSONBIN_API_KEY
      }
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const result = await response.json();
    renderProjects(result.record, "JSONBin (remote)");
  } catch (error) {
    updateStatus(`Error: ${error.message}`, "error");
    projectsContainer.innerHTML = '<p class="no-projects">Failed to load. Try again.</p>';
  }
}

// Update status message
function updateStatus(message, type) {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.className = `load-status load-status--${type}`;
  statusMessage.hidden = false;
  
  if (type === "success") {
    setTimeout(() => { statusMessage.hidden = true; }, 3000);
  }
}

// Initialize
function init() {
  projectsContainer = document.getElementById("projectCardsContainer");
  loadLocalBtn = document.getElementById("loadLocalBtn");
  loadRemoteBtn = document.getElementById("loadRemoteBtn");
  statusMessage = document.getElementById("loadStatus");

  initializeLocalStorage();

  loadLocalBtn?.addEventListener("click", loadFromLocal);
  loadRemoteBtn?.addEventListener("click", loadFromRemote);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

export { loadFromLocal, loadFromRemote };


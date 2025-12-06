/**
 * Project CRUD - Lit Version
 * Extra Credit: Framework Version (HW5)
 */

const LOCAL_STORAGE_KEY = "ntc-projects-data-lit";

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
    imageAlt: "WordPress widget",
    description: "WordPress widget with Google APIs.",
    tags: "WordPress, APIs, JavaScript",
    link: "#",
    linkText: "Live Site →"
  },
  {
    id: "proj-003",
    title: "AI Resume Parser",
    image: "https://picsum.photos/800/450?random=303",
    imageAlt: "Resume parsing interface",
    description: "Python tool using OpenAI. 85% accuracy.",
    tags: "Python, OpenAI, NLP",
    link: "https://github.com/NicholasTc",
    linkText: "View Code →"
  },
  {
    id: "proj-004",
    title: "Accessible Weather Dashboard",
    image: "https://picsum.photos/800/450?random=304",
    imageAlt: "Weather dashboard",
    description: "WCAG 2.1 AA compliant widget.",
    tags: "JavaScript, A11y, ARIA",
    link: "#",
    linkText: "Demo →"
  }
];

// Get/Save projects
function getProjects() {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_PROJECTS));
    return [...DEFAULT_PROJECTS];
  }
  return JSON.parse(data);
}

function saveProjects(projects) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
}

function generateId() {
  return "proj-" + Date.now().toString(36);
}

// UI Helpers
function showStatus(id, message, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.className = `form-status form-status--${type}`;
  el.hidden = false;
  if (type === "success") setTimeout(() => { el.hidden = true; }, 3000);
}

function renderList() {
  const projects = getProjects();
  const list = document.getElementById("projectsList");
  const updateSelect = document.getElementById("update-select");
  const deleteSelect = document.getElementById("delete-select");

  // Render list
  list.innerHTML = projects.length === 0
    ? "<p>No projects. Create one!</p>"
    : projects.map(p => `
        <div class="project-item">
          <span class="project-item-title">${p.title}</span>
          <span class="project-item-tags">${p.tags || ""}</span>
        </div>
      `).join("");

  // Update selects
  const options = '<option value="">-- Select --</option>' +
    projects.map(p => `<option value="${p.id}">${p.title}</option>`).join("");
  updateSelect.innerHTML = options;
  deleteSelect.innerHTML = options;
}

// CREATE
function handleCreate(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  
  const project = {
    id: generateId(),
    title: data.get("title").trim(),
    image: data.get("image").trim(),
    imageAlt: data.get("title").trim(),
    description: data.get("description").trim(),
    tags: data.get("tags").trim(),
    link: data.get("link").trim() || "#",
    linkText: "View →"
  };

  const projects = getProjects();
  projects.push(project);
  saveProjects(projects);
  
  form.reset();
  renderList();
  showStatus("createStatus", `✓ Created "${project.title}"`, "success");
}

// UPDATE
function handleUpdateSelect() {
  const select = document.getElementById("update-select");
  const id = select.value;
  if (!id) return;

  const projects = getProjects();
  const project = projects.find(p => p.id === id);
  if (!project) return;

  document.getElementById("update-title").value = project.title || "";
  document.getElementById("update-image").value = project.image || "";
  document.getElementById("update-desc").value = project.description || "";
  document.getElementById("update-tags").value = project.tags || "";
}

function handleUpdate(e) {
  e.preventDefault();
  const id = document.getElementById("update-select").value;
  if (!id) {
    showStatus("updateStatus", "Select a project first", "error");
    return;
  }

  const projects = getProjects();
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return;

  projects[index] = {
    ...projects[index],
    title: document.getElementById("update-title").value.trim(),
    image: document.getElementById("update-image").value.trim(),
    description: document.getElementById("update-desc").value.trim(),
    tags: document.getElementById("update-tags").value.trim()
  };

  saveProjects(projects);
  renderList();
  showStatus("updateStatus", "✓ Updated successfully", "success");
}

// DELETE
function handleDelete(e) {
  e.preventDefault();
  const id = document.getElementById("delete-select").value;
  if (!id) {
    showStatus("deleteStatus", "Select a project first", "error");
    return;
  }

  const projects = getProjects();
  const project = projects.find(p => p.id === id);
  if (!confirm(`Delete "${project?.title}"?`)) return;

  const filtered = projects.filter(p => p.id !== id);
  saveProjects(filtered);
  renderList();
  showStatus("deleteStatus", "✓ Deleted", "success");
}

// Init
function init() {
  renderList();
  
  document.getElementById("createForm")?.addEventListener("submit", handleCreate);
  document.getElementById("updateForm")?.addEventListener("submit", handleUpdate);
  document.getElementById("deleteForm")?.addEventListener("submit", handleDelete);
  document.getElementById("update-select")?.addEventListener("change", handleUpdateSelect);
  document.getElementById("refreshBtn")?.addEventListener("click", renderList);
}

document.addEventListener("DOMContentLoaded", init);


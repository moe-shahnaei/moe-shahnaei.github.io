// =========================
// PROJECT DATA
// =========================

const projects = {
  search: {
    category: "Python • Flask • Information Retrieval",
    title: "High-Performance Web Search Engine",
    description:
      "Built a prototype web search engine that processes compressed web documents, creates an inverted index, and ranks results using BM25, title matching, phrase matching, proximity scoring, and typo handling.",
    tech: ["Python", "Flask", "BM25", "JSON", "Information Retrieval"],
    github: "#",
    demo: "#"
  },

  rocket: {
    category: "Python • Pandas • Machine Learning",
    title: "Rocket League Skillshot ML Analysis",
    description:
      "Analyzed frame-based Rocket League gameplay data to explore skillshot patterns, clean features, investigate class labels, and prepare the data for supervised machine learning experiments.",
    tech: ["Python", "Pandas", "Jupyter", "EDA", "Machine Learning"],
    github: "#",
    demo: "#"
  },

  library: {
    category: "Java • MySQL • Desktop Application",
    title: "Library Management System",
    description:
      "Developed a multi-screen Java desktop application using object-oriented programming, CardLayout navigation, and planned MySQL database integration through JDBC.",
    tech: ["Java", "Swing", "MySQL", "JDBC", "OOP"],
    github: "#",
    demo: "#"
  },

  tracker: {
    category: "Python • Productivity • AI/ML Learning",
    title: "AI/ML Career Tracker",
    description:
      "Started building a personal tracking system to measure learning consistency, manage technical habits, and support long-term IT and AI career development.",
    tech: ["Python", "Automation", "Habit Tracking", "Productivity"],
    github: "#",
    demo: "#"
  },

  portfolio: {
    category: "HTML • CSS • JavaScript • GitHub Pages",
    title: "Personal Portfolio Website",
    description:
      "Designed and built this personal portfolio website to showcase my technical projects, skills, resume, and career direction in a clear professional format.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages", "UI Design"],
    github: "#",
    demo: "#"
  }
};

// =========================
// SELECT HTML ELEMENTS
// =========================

const projectButtons = document.querySelectorAll(".project-btn");

const projectCategory = document.getElementById("project-category");
const projectTitle = document.getElementById("project-title");
const projectDescription = document.getElementById("project-description");
const projectTech = document.getElementById("project-tech");
const projectLinks = document.querySelector(".project-links");

// =========================
// PROJECT SWITCHING
// =========================

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const projectKey = button.dataset.project;
    const selectedProject = projects[projectKey];

    projectButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    projectCategory.textContent = selectedProject.category;
    projectTitle.textContent = selectedProject.title;
    projectDescription.textContent = selectedProject.description;

    projectTech.innerHTML = selectedProject.tech
      .map((techItem) => `<span>${techItem}</span>`)
      .join("");

    projectLinks.innerHTML = `
      <a href="${selectedProject.github}" class="btn primary-btn" target="_blank">GitHub</a>
      <a href="${selectedProject.demo}" class="btn secondary-btn" target="_blank">Demo</a>
    `;
  });
});
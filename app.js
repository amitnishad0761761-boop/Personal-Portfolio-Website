document.addEventListener('DOMContentLoaded', async () => {
  const projectsGrid = document.getElementById('projects-grid');
  const API_URL = 'http://localhost:5000/api/projects';

  try {
    const response = await fetch(API_URL);
    const result = await response.json();

    if (result.success && result.data.length > 0) {
      projectsGrid.innerHTML = result.data.map(project => `
        <div class="card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tech-tags">
            ${project.techStack.map(tech => `<span>${tech}</span>`).join('')}
          </div>
          <div class="links">
            <a href="${project.liveLink}" target="_blank">Live Demo</a>
            <a href="${project.githubLink}" target="_blank">GitHub</a>
          </div>
        </div>
      `).join('');
    } else {
      projectsGrid.innerHTML = '<p>No projects found.</p>';
    }
  } catch (error) {
    console.error('Error fetching projects:', error);
    projectsGrid.innerHTML = '<p class="error">Failed to load projects. Please try again later.</p>';
  }
});
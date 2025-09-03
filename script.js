function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.remove('active');
  });

  // Show the target section
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.nav_link').forEach(link => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  });

  const activeLink = document.querySelector(`.nav_link[href="#${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
    activeLink.setAttribute('aria-current', 'page');
  }

  // Scroll to top
  if (window.scrollY > 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Handle clicks on nav links and name link
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('.nav_list');

  // Initialize default section
  showSection('places');

  // Intercept link clicks
  document.querySelectorAll('.nav_link, .name-link').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault(); // prevent default jump
      const sectionId = link.getAttribute('href').substring(1); 
      showSection(sectionId);

      // ✅ Close the nav menu when a link is clicked
      navList.classList.remove('active');
    });
  });

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('active');
  });
});

/* -------------------- Masonry Grid -------------------- */
function initMasonryGrid(containerSelector, columnCount = 4) {
  const containers = document.querySelectorAll(containerSelector);
  if (!containers.length) return;

  containers.forEach(container => {
    // Grab all images
    const images = Array.from(container.querySelectorAll('img'));

    // Clear the container and create columns
    container.innerHTML = '';
    const columns = [];
    for (let i = 0; i < columnCount; i++) {
      const col = document.createElement('div');
      col.className = 'photo-grid-column';
      container.appendChild(col);
      columns.push(col);
    }

    // Distribute images into the shortest column
    images.forEach(img => {
      let shortestCol = columns[0];
      columns.forEach(col => {
        if (col.offsetHeight < shortestCol.offsetHeight) {
          shortestCol = col;
        }
      });
      shortestCol.appendChild(img);
    });
  });
}

// Run after DOM loads
document.addEventListener('DOMContentLoaded', () => {
  const resizeMasonry = () => {
    let cols = 4;
    if (window.innerWidth < 900) cols = 2;
    if (window.innerWidth < 600) cols = 1;
    initMasonryGrid('.photo-grid', cols);
  };

  resizeMasonry();
  window.addEventListener('resize', resizeMasonry);
});
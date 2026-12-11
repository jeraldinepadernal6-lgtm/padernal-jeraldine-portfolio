/* ==========================================================================
   Portfolio script: JSON -> fetch -> DOM

   1. start() calls loadData(), which uses fetch() and checks response.ok.
   2. response.json() turns the file into a JavaScript object.
   3. The render functions loop over the arrays (map) and build the page.
   4. The init functions add the interactive features:
      dark/light theme, mobile menu, project filter, project search, back-to-top.
   ========================================================================== */

const DATA_URL = 'data/portfolio.json';
const ALL = 'All';

/* ---------- Small helper ---------- */
// Create an element with an optional class name and text.
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Build a list of "chips" from an array of strings.
function makeChips(items, extraClass) {
  const list = make('ul', 'chips');
  items.forEach((item) => list.appendChild(make('li', 'chip ' + (extraClass || ''), item)));
  return list;
}

/* ---------- 1. Loading, fetching, and errors ---------- */
async function loadData() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error('The data file could not be loaded (status ' + response.status + ').');
  }
  return response.json();
}

function showStatus(state, message) {
  const status = document.getElementById('app-status');
  const ready = state === 'ready';

  document.getElementById('site-header').hidden = !ready;
  document.getElementById('main-content').hidden = !ready;
  document.getElementById('site-footer').hidden = !ready;
  status.hidden = ready;

  if (state === 'loading') {
    status.replaceChildren(make('span', 'spinner'), make('p', 'status-text', 'Loading portfolio...'));
  }
  if (state === 'error') {
    const retry = make('button', 'btn btn-primary', 'Try again');
    retry.type = 'button';
    retry.addEventListener('click', start);
    status.replaceChildren(
      make('p', 'status-title', 'The portfolio could not load'),
      make('p', 'status-text', message),
      retry
    );
  }
}

/* ---------- 2. Render functions (one per section) ---------- */
function renderMeta(data) {
  document.title = data.site.title;
  document.querySelector('meta[name="description"]').setAttribute('content', data.site.description);

  // Section headings come from "sectionTitles" in the JSON.
  document.querySelectorAll('[data-title]').forEach((heading) => {
    const title = data.sectionTitles[heading.dataset.title];
    heading.replaceChildren(make('span', 'accent', title.accent), ' ' + title.text);
  });
}

function renderHeader(data) {
  const brand = document.getElementById('brand');
  brand.textContent = data.personalInfo.name;

  const navList = document.getElementById('nav-list');
  navList.replaceChildren();
  data.navigation.forEach((item) => {
    const link = make('a', '', item.label);
    link.href = item.target;
    const listItem = make('li');
    listItem.appendChild(link);
    navList.appendChild(listItem);
  });
}

function renderHero(data) {
  const info = data.personalInfo;
  document.getElementById('hero-greeting').textContent = info.greeting;
  document.getElementById('hero-name').textContent = info.name;
  document.getElementById('hero-role-label').textContent = info.roleLabel;
  document.getElementById('hero-title').replaceChildren(
    ...info.roles.map((role) => make('span', 'role-line', role))
  );
  document.getElementById('hero-school').textContent = info.school;
  document.getElementById('hero-tagline').textContent = info.tagline;

  const photo = make('div', 'portrait-frame');
  const image = make('img');
  image.src = info.profileImage;
  image.alt = info.profileImageAlt;
  image.width = 800;
  image.height = 1000;
  photo.appendChild(image);
  document.getElementById('hero-portrait').replaceChildren(photo);

  // Call-to-action buttons
  document.getElementById('hero-actions').replaceChildren(
    ...[info.primaryButton, info.secondaryButton].map((button, index) => {
      const link = make('a', index === 0 ? 'btn btn-primary' : 'btn btn-secondary', button.label);
      link.href = button.target;
      return link;
    })
  );

  // Social links (loop over the socialLinks array)
  document.getElementById('hero-social').replaceChildren(
    ...data.socialLinks.map((social) => {
      const link = make('a', 'btn btn-secondary btn-small', social.name);
      link.href = social.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const listItem = make('li');
      listItem.appendChild(link);
      return listItem;
    })
  );
}

function renderAbout(about) {
  const main = make('div', 'about-main');
  main.appendChild(make('h3', '', about.backgroundHeading));
  about.background.forEach((paragraph) => main.appendChild(make('p', '', paragraph)));

  const side = make('div', 'about-side');
  side.appendChild(make('h3', '', about.interestsHeading));
  side.appendChild(makeChips(about.interests, 'chip-outline'));
  side.appendChild(make('h3', '', about.goalsHeading));
  side.appendChild(make('p', '', about.goals));

  document.getElementById('about-content').replaceChildren(main, side);
}

function renderSkills(skills) {
  document.getElementById('skills-list').replaceChildren(
    ...skills.map((group) => {
      const card = make('li', 'skill-card');
      card.appendChild(make('h3', '', group.category));
      card.appendChild(makeChips(group.items));
      return card;
    })
  );
}

function renderEducation(education) {
  document.getElementById('education-list').replaceChildren(
    ...education.map((school) => {
      const item = make('li', 'edu-item');
      item.appendChild(make('h3', '', school.institution));
      item.appendChild(make('p', 'edu-program', school.program));
      item.appendChild(make('p', 'edu-years', school.years));
      item.appendChild(make('p', '', school.description));
      return item;
    })
  );
}

function renderContact(data) {
  const contact = data.contact;

  const emailLink = make('a', '', contact.email);
  emailLink.href = 'mailto:' + contact.email;
  const emailColumn = make('div');
  emailColumn.append(make('h4', '', contact.emailHeading), emailLink);

  const locationColumn = make('div');
  locationColumn.append(make('h4', '', contact.locationHeading), make('p', '', contact.location));

  const socialList = make('ul');
  data.socialLinks.forEach((social) => {
    const link = make('a', 'social-link', social.name);
    link.href = social.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const listItem = make('li');
    listItem.appendChild(link);
    socialList.appendChild(listItem);
  });
  const socialColumn = make('div');
  socialColumn.append(make('h4', '', contact.socialHeading), socialList);

  const info = make('div', 'contact-info');
  info.append(emailColumn, locationColumn, socialColumn);

  document.getElementById('contact-box').replaceChildren(
    make('h3', '', contact.heading),
    make('p', '', contact.message),
    info
  );
}

function renderFooter(data) {
  const year = new Date().getFullYear();
  document.getElementById('footer-inner').replaceChildren(
    make('p', '', '\u00A9 ' + year + ' ' + data.footer.owner + '. All rights reserved.'),
    make('p', '', data.footer.note)
  );
}

/* ---------- 3. Projects: cards, filter tabs, and search ---------- */
function makeProjectCard(project, index) {
  // Only title, description, image, technologies, and link are required in the JSON.
  // The other fields are optional, so a short default is used when they are missing.
  const category = project.category || 'Other';
  const card = make('article', 'project-card');
  const body = make('div', 'project-body');

  const top = make('div', 'project-top');
  top.append(make('span', 'project-number', String(index + 1).padStart(2, '0')), make('span', 'project-category', category));
  body.appendChild(top);

  if (project.status) body.appendChild(make('span', 'badge-status', project.status));
  body.appendChild(make('h3', '', project.title));
  if (project.role) body.appendChild(make('p', 'project-role', 'My role: ' + project.role));
  body.appendChild(make('p', '', project.description));
  body.appendChild(make('span', 'tech-label', 'Technologies used'));
  body.appendChild(makeChips(project.technologies));

  // Show the project link only when a URL is provided in the JSON.
  if (project.link && project.link.trim() !== '') {
    const link = make('a', 'btn btn-primary btn-small', project.linkLabel || 'View project');
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const actions = make('div', 'project-actions');
    actions.appendChild(link);
    body.appendChild(actions);
  }

  const image = make('img');
  image.src = project.image;
  image.alt = project.imageAlt || project.title;
  image.width = 800;
  image.height = 500;
  image.loading = 'lazy';

  card.append(body, image);
  return card;
}

function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('filter-bar');
  const searchBox = document.getElementById('project-search');
  const statusText = document.getElementById('filter-status');
  const emptyMessage = document.getElementById('projects-empty');

  let selectedCategory = ALL;
  let searchText = '';

  // One card per project, created with a loop (map).
  const cards = projects.map(makeProjectCard);
  grid.replaceChildren(...cards);

  // Filter buttons are built from the categories found in the JSON.
  const categories = [ALL, ...new Set(projects.map((project) => project.category || 'Other'))];
  const buttons = categories.map((category) => {
    const button = make('button', 'filter-btn', category);
    button.type = 'button';
    button.addEventListener('click', () => {
      selectedCategory = category;
      updateProjects();
    });
    return button;
  });
  filterBar.replaceChildren(...buttons);

  // Show or hide each card depending on the filter and the search text.
  function updateProjects() {
    let shown = 0;
    projects.forEach((project, index) => {
      const text = (project.title + ' ' + project.description + ' ' + (project.category || '') + ' ' +
        project.technologies.join(' ')).toLowerCase();
      const matchesCategory = selectedCategory === ALL || (project.category || 'Other') === selectedCategory;
      const matchesSearch = text.includes(searchText.toLowerCase());
      cards[index].hidden = !(matchesCategory && matchesSearch);
      if (!cards[index].hidden) shown += 1;
    });

    buttons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(categories[index] === selectedCategory));
    });
    statusText.textContent = 'Showing ' + shown + ' of ' + projects.length + ' projects';
    emptyMessage.hidden = shown > 0;
  }

  searchBox.value = '';
  searchBox.oninput = () => {
    searchText = searchBox.value.trim();
    updateProjects();
  };
  document.getElementById('reset-filters').onclick = () => {
    selectedCategory = ALL;
    searchText = '';
    searchBox.value = '';
    updateProjects();
  };

  updateProjects();
}

/* ---------- 4. Interactive features ---------- */
// Feature 1: dark / light theme (remembered in localStorage)
function initTheme() {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  let saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (error) { /* storage may be blocked */ }
  setTheme(saved === 'light' ? 'light' : 'dark');

  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (error) { /* ignore */ }
  });
}

// Feature 2: mobile menu (closes after a link is clicked or Escape is pressed)
function initMenu() {
  const button = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  function setOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }

  button.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

// Feature 5: back-to-top button (appears after scrolling down)
function initBackToTop() {
  const button = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    button.hidden = window.scrollY < 600;
  });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- 5. Start ---------- */
async function start() {
  showStatus('loading');
  try {
    const data = await loadData();
    renderMeta(data);
    renderHeader(data);
    renderHero(data);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data);
    renderFooter(data);
    showStatus('ready');
  } catch (error) {
    console.error('Portfolio failed to load:', error);
    showStatus('error', 'Please check that data/portfolio.json exists and is valid JSON, then try again. (' + error.message + ')');
  }
}

initTheme();
initMenu();
initBackToTop();
start();

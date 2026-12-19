const navLinks = [...document.querySelectorAll('.navigation-links a[href^="#"]')];
const navSections = navLinks.map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
})).filter(item => item.section);

function updateNavigation() {
  const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
  const activationLine = Math.max(headerHeight + 30, 125, window.innerHeight * 0.3);
  let current = navSections[0];

  for (const item of navSections.slice(1)) {
    if (item.section.getBoundingClientRect().top <= activationLine) current = item;
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = navSections[navSections.length - 1];
  }

  navLinks.forEach(link => {
    if (link === current?.link) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

document.querySelector('#resume-button')?.addEventListener('click', () => {
  document.querySelector('#resume-message').hidden = false;
});

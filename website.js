// Basic interactions: mobile nav toggle, contact form mailto fallback, year fill
document.addEventListener('DOMContentLoaded', function () {
  // Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', function () {
    if (mainNav.classList.contains('show')) {
      mainNav.classList.remove('show');
    } else {
      mainNav.classList.add('show');
    }
  });

  // Contact form handling: open mailto with form content (simple fallback)
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('cname').value.trim();
      const email = document.getElementById('cemail').value.trim();
      const message = document.getElementById('cmessage').value.trim();

      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill all fields.';
        formMsg.style.color = '#b91c1c';
        return;
      }

      // Create mailto link
      const to = 'pratiksaumya1@gmail.com'; // your email
      const subject = encodeURIComponent('Portfolio contact from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);

      // Try to open user's mail client
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

      // Show success message (in case mail client fails, user still sees)
      formMsg.textContent = 'Opening your email client...';
      formMsg.style.color = '#065f46';

      // Optionally clear form
      form.reset();
    });
  }

  // Make resume link work in contact info
  const linkCV = document.getElementById('link-cv');
  if (linkCV) linkCV.setAttribute('href', 'resume.pdf');

  // Fill brand and hero defaults (already set in HTML)
});

// Small JS script to handle form submission and status message
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('submit-status');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value || '';
    const email = document.getElementById('email').value || '';
    const message = document.getElementById('message').value || '';
    // A dummy 'submit' — show a status message
    status.textContent = `Thanks, ${name || email || 'friend'}! We'll be in touch.`;
    form.reset();
  });
});

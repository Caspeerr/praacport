const year = document.getElementById('year');
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

year.textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();

  if (!name || !email) {
    feedback.textContent = 'Please add your name and email.';
    feedback.style.color = '#ff9999';
    return;
  }

  feedback.textContent = `Thanks, ${name}! I got your message and will reply soon.`;
  feedback.style.color = '#7fff7f';
  form.reset();
});

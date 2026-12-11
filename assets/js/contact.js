// Formspree controls the notification recipient in the form settings.

const formEndpoint = 'https://formspree.io/f/xjyryewk';
const form = document.querySelector('#contact-form');
const submitButton = form.querySelector('button[type="submit"]');
const buttonText = submitButton.querySelector('span');
const errorMessage = document.querySelector('#contact-error');
const successDialog = document.querySelector('#contact-success');
let isSending = false;

// Check for empty spaces as well as the browser's built-in validation.
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (isSending) return;
  errorMessage.hidden = true;

  const fields = form.querySelectorAll('[required]');
  for (const field of fields) {
    field.value = field.value.trim();
    if (!field.checkValidity()) {
      field.reportValidity();
      return;
    }
  }

isSending = true;
  submitButton.disabled = true;
  buttonText.textContent = 'Sending...';
  try {
    const response = await fetch(formEndpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    document.body.classList.add('dialog-open');
    successDialog.showModal();
    successDialog.querySelector('.dialog-done').focus();
  } catch (error) {
    errorMessage.textContent = 'Unable to send your message. Please try again or contact me directly through email.';
    errorMessage.hidden = false;
  } finally {
    isSending = false;
    submitButton.disabled = false;
    buttonText.textContent = 'Send Message';
  }
});

// The native dialog handles Escape and keeps keyboard focus inside the modal.
successDialog.querySelector('.dialog-close').addEventListener('click', () => successDialog.close());
successDialog.querySelector('.dialog-done').addEventListener('click', () => successDialog.close());
successDialog.addEventListener('click', (event) => {
  if (event.target !== successDialog) return;
  const bounds = successDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) successDialog.close();
});
successDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  submitButton.focus({ preventScroll: true });
});


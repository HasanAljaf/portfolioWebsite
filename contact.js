// Without JavaScript the browser validates and posts directly to Formspree.
const form = document.querySelector('#contact-form');
const submitButton = form.querySelector('button');
const statusBox = document.querySelector('#contact-status');
const fields = [...form.querySelectorAll('[required]')];
const originalLabel = submitButton.textContent;

function announce(text, state = '') {
  statusBox.dataset.state = state;
  statusBox.textContent = text;
}

function validate(field) {
  let error = '';
  if (!field.value.trim()) {
    error = {
      name: 'Enter your name.',
      email: 'Enter your email address.',
      message: 'Enter a message.',
    }[field.name];
  } else if (!field.validity.valid || field.value.length > field.maxLength) {
    error = field.validationMessage || 'Please shorten this entry.';
  }
  document.getElementById(field.name + '-error').textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}

form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true')
    validate(event.target);
  if (!submitButton.disabled) announce('');
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    announce('Check the highlighted fields.', 'error');
    invalid[0].focus();
    return;
  }

  // Formspree also checks the hidden _gotcha honeypot on its servers.
  const data = new FormData(form);
  if (data.get('_gotcha')) return;
  fields.forEach((field) => data.set(field.name, field.value.trim()));
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  fields.forEach((field) => (field.readOnly = true));
  announce('Sending your message…');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: controller.signal,
    });
    const result = await response.json().catch(() => null);
    if (
      response.ok &&
      result &&
      result.ok !== false &&
      !result.error &&
      !result.errors?.length
    ) {
      form.reset();
      announce(
        'Thanks for reaching out! Your message has been sent.',
        'success'
      );
    } else {
      announce(
        response.status === 429
          ? 'Too many attempts. Please wait a few minutes before trying again.'
          : 'We couldn’t confirm delivery. Please try again later or contact me on LinkedIn.',
        'error'
      );
    }
  } catch {
    announce(
      'We couldn’t confirm delivery. Check your connection or contact me on LinkedIn.',
      'error'
    );
  } finally {
    clearTimeout(timeout);
    fields.forEach((field) => (field.readOnly = false));
    submitButton.disabled = false;
    submitButton.textContent = originalLabel;
  }
});
form.noValidate = true;

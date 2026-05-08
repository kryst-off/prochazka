document.getElementById('form').addEventListener('submit', (event) => {
  event.preventDefault();

  const form = document.getElementById('form');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const heading = document.querySelector('.form-section h2');
  const intro = document.querySelector('.form-intro');
  const thanks = document.getElementById('thanks');

  form.hidden = true;
  heading.hidden = true;
  intro.hidden = true;
  thanks.hidden = false;

  thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

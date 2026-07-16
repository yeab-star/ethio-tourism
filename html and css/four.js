// Form Submission Alerts
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert(`Thank you! Your booking request has been submitted from ${form.id}.`);
    form.reset();
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // The customer form is hosted by Tally. Keep this URL in sync with the published form.
  const CUSTOMER_FORM_URL = "https://tally.so/r/2jrrEj";
  const formLink = document.getElementById("customer-form-link");
  if (formLink) formLink.href = CUSTOMER_FORM_URL;
});

{
  const form = document.querySelector(".support-form");
  const fields = form.querySelector("fieldset");
  const status = document.querySelector("#support-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const body = new URLSearchParams(new FormData(form));
    fields.disabled = true;
    status.textContent = "Sending your message…";

    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        body,
        redirect: "error",
      });

      if (response.status === 204) {
        form.reset();
        status.textContent = "Message sent.";
      } else if (response.status === 429) {
        status.textContent = "Too many messages. Wait a minute and try again.";
      } else if (response.status === 400) {
        status.textContent = "Check your email address and make sure you filled in every field.";
      } else {
        status.textContent = "We couldn’t send your message. Please try again.";
      }
    } catch {
      status.textContent = "We couldn’t send your message. Please try again.";
    } finally {
      fields.disabled = false;
    }
  });

  if (form.dataset.endpoint) {
    fields.disabled = false;
  } else {
    status.textContent = "The support form is temporarily unavailable.";
  }
}

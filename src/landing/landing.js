import { supabase } from "../lib/supabase";

/* Old confirm/reset emails pointed at "/". If someone lands here with a
   sign-in token, forward them to the app with the token intact. */
(function forwardAuthLinks() {
  const { hash, search } = window.location;
  const hasToken = /access_token=|type=recovery|type=signup|error_description=/.test(hash) || /[?&]code=/.test(search);
  if (hasToken) window.location.replace("/app/" + search + hash);
})();

/* Newsletter signup → newsletter_subscribers table. */
const form = document.getElementById("nl-form");
const msg = document.getElementById("nl-msg");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  const button = form.querySelector("button");

  if (form.company.value) return; // honeypot filled: quietly ignore
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    show("Enter a valid email address.", "err");
    return;
  }

  button.disabled = true;
  button.textContent = "Subscribing…";
  const { error } = await supabase.from("newsletter_subscribers").insert({ email, source: "landing" });
  button.disabled = false;
  button.textContent = "Subscribe";

  // 23505 = this email is already on the list. Treat it as success.
  if (!error || error.code === "23505") {
    form.reset();
    show("You're on the list. Thanks for following along.", "ok");
  } else {
    show("Something went wrong. Please try again in a minute.", "err");
  }
});

function show(text, kind) {
  msg.textContent = text;
  msg.className = "nl-msg " + kind;
}

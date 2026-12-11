"use client";

import { useState } from "react";

export default function SignupWidget() {
  const [status, setStatus] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const emailInput = event.currentTarget.elements.namedItem("email");

    if (!emailInput?.validity.valid) {
      setStatus({
        type: "error",
        message: emailInput?.validity.valueMissing
          ? "Please enter your email address."
          : "Please enter a valid email address.",
      });
      emailInput?.focus();
      return;
    }

    setStatus({
      type: "success",
      message:
        "Success! This demo accepted your email, but it doesn't send or store it.",
    });
    event.currentTarget.reset();
  }

  return (
    <section className="home-card">
      <h2 className="home-card-title">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        Stay up to date
      </h2>

      <p className="home-card-description">
        Get notified when I publish something new.
      </p>

      <form className="home-signup" noValidate onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          aria-label="Email address"
          aria-describedby="home-signup-note"
          aria-invalid={status?.type === "error"}
          autoComplete="email"
          placeholder="Email address"
          required
          onChange={() => setStatus(null)}
        />
        <button type="submit">Join</button>
      </form>

      <p
        id="home-signup-note"
        className="home-signup-note"
        data-status={status?.type ?? "idle"}
        role="status"
      >
        {status?.message ?? "Demo only — your email won’t be sent or stored."}
      </p>
    </section>
  );
}

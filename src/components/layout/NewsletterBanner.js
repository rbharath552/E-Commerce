"use client";

import { useState } from "react";

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | "success" | "error"

  function handleSubmit(e) {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setStatus(isValid ? "success" : "error");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center gap-6 rounded-3xl bg-black px-6 py-10 sm:flex-row sm:justify-between sm:px-12">
        <h3 className="max-w-sm text-center text-2xl font-bold text-white sm:text-left sm:text-3xl">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h3>
        <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="rounded-full px-4 py-3 text-sm outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200"
          >
            Subscribe to Newsletter
          </button>
          {status === "success" && (
            <p className="text-center text-xs text-green-400 sm:text-left">Thanks for subscribing!</p>
          )}
          {status === "error" && (
            <p className="text-center text-xs text-red-400 sm:text-left">Enter a valid email address.</p>
          )}
        </form>
      </div>
    </section>
  );
}

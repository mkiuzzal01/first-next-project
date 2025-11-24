"use client";

import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill out your name, email, and message.");
      return;
    }
    setError("");
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="text-sm text-base-content/75 mt-1">Send a project question or feedback message below.</p>
      </div>

      {error && (
        <div role="alert" className="alert alert-error text-sm">{error}</div>
      )}
      {submitted && (
        <div role="alert" className="alert alert-success text-sm">Thank you! Your message has been received.</div>
      )}

      <form onSubmit={handleSubmit} className="card bg-base-100 border border-base-200 shadow-sm p-6 space-y-4">
        <label className="form-control w-full">
          <span className="label-text mb-1 font-medium">Name</span>
          <input
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input input-bordered w-full"
          />
        </label>
        <label className="form-control w-full">
          <span className="label-text mb-1 font-medium">Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input input-bordered w-full"
          />
        </label>
        <label className="form-control w-full">
          <span className="label-text mb-1 font-medium">Message</span>
          <textarea
            rows={4}
            placeholder="Write your message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="textarea textarea-bordered w-full"
          />
        </label>
        <button type="submit" className="btn btn-primary w-full">Send Message</button>
      </form>
    </div>
  );
};

export default ContactPage;

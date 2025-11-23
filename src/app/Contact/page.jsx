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
    </div>
  );
};

export default ContactPage;

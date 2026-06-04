"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

type FormState = "idle" | "submitting" | "success" | "error";

export const ContactForm = () => {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    
    // Simulate API call
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  if (formState === "success") {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-accent/5 border border-accent/10 p-12 flex flex-col items-center justify-center text-center gap-4 min-h-[400px]"
      >
        <div className="w-16 h-16 rounded-full bg-highlight flex items-center justify-center text-background mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 className="text-2xl font-heading text-accent">Transmission Received</h3>
        <p className="text-accent/60 max-w-sm">
          We&apos;ve received your project details. Our architecture team will review and respond within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2 relative group">
          <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-accent/50 group-focus-within:text-highlight transition-colors">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-accent/20 py-3 text-accent placeholder:text-accent/20 focus:outline-none focus:border-highlight transition-colors rounded-none"
            placeholder="Jane Doe"
          />
        </div>
        <div className="flex flex-col gap-2 relative group">
          <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-accent/50 group-focus-within:text-highlight transition-colors">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-accent/20 py-3 text-accent placeholder:text-accent/20 focus:outline-none focus:border-highlight transition-colors rounded-none"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2 relative group">
          <label htmlFor="projectType" className="text-xs font-mono uppercase tracking-widest text-accent/50 group-focus-within:text-highlight transition-colors">
            Project Type
          </label>
          <div className="relative w-full">
            <select
              id="projectType"
              name="projectType"
              required
              value={formData.projectType}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-accent/20 py-3 pr-8 text-accent focus:outline-none focus:border-highlight transition-colors rounded-none appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-accent/40">Select Type</option>
              <option value="system-design">System Design & Architecture</option>
              <option value="ecommerce">E-commerce Platform</option>
              <option value="web-app">Custom Web Application</option>
              <option value="audit">UX/UI Audit & Restructure</option>
            </select>
            <div className="absolute right-0 bottom-3 pointer-events-none text-accent/35 group-focus-within:text-highlight transition-all duration-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-focus-within:rotate-180 transition-transform duration-300">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 relative group">
          <label htmlFor="budget" className="text-xs font-mono uppercase tracking-widest text-accent/50 group-focus-within:text-highlight transition-colors">
            Estimated Budget
          </label>
          <div className="relative w-full">
            <select
              id="budget"
              name="budget"
              required
              value={formData.budget}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-accent/20 py-3 pr-8 text-accent focus:outline-none focus:border-highlight transition-colors rounded-none appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-accent/40">Select Range</option>
              <option value="10k-25k">$10k - $25k</option>
              <option value="25k-50k">$25k - $50k</option>
              <option value="50k+">$50k+</option>
            </select>
            <div className="absolute right-0 bottom-3 pointer-events-none text-accent/35 group-focus-within:text-highlight transition-all duration-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-focus-within:rotate-180 transition-transform duration-300">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 relative group">
        <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-accent/50 group-focus-within:text-highlight transition-colors">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-accent/20 py-3 text-accent placeholder:text-accent/20 focus:outline-none focus:border-highlight transition-colors resize-none rounded-none"
          placeholder="Tell us about the friction you're currently experiencing..."
        />
      </div>

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-5 bg-accent text-background font-semibold hover:bg-accent/90 transition-all duration-300 disabled:opacity-70 mt-4 w-full md:w-auto self-start"
      >
        <span className="relative z-10">{formState === "submitting" ? "Transmitting..." : "Initialize Project"}</span>
        {formState === "idle" && (
          <span className="absolute inset-0 bg-highlight transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
        )}
      </button>
    </form>
  );
};

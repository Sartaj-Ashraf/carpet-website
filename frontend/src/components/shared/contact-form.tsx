"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { customFetch } from "@/utils/customFetch";

export function ContactForm() {
  const [successMessage, setSuccessMessage] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Convert FormData to plain object
    const payload = Object.fromEntries(formData.entries());

    console.log("Form submitted:", payload);

    try {
      const { data } = await customFetch.post("/contact-queries", payload, {});
      if (data.status === "success") {
        setSuccessMessage(true);

        // Reset the form fields
        form.reset();
      }
      console.log({ data });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
        Send us a message
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-foreground mb-2"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground 
              focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
              required
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground 
              focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
              required
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground 
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground 
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition resize-none"
            required
          />
        </div>
        {successMessage && (
          <h1 className="text-green-500 text-base text-center">
            Thank you for your time, we'll connect back to you soon.
          </h1>
        )}
        <div className="flex justify-center">
          <Button
            type="submit"
            size="lg"
            className="rounded-full px-10 py-3 text-lg font-semibold shadow-md hover:shadow-lg 
            transition hover:scale-105"
          >
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
}

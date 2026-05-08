"use client";

import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      if (!res.ok) {
        throw new Error("Failed to send message");
      }
  
      alert("Message sent successfully!");
      console.log("Submitting...");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-4 text-3xl sm:text-5xl font-['semibold'] [font-variant:small-caps]">contact</h1>
        <p className="mb-4 text-base text-white/80">
        Book a free consultation, or send us any questions or inquiries. We will get back to you as soon as possible. 
        </p>
        <section className="mb-8 space-y-2 border-b border-white/10 pb-8" aria-label="Our contact details">
          <p className="text-sm font-medium text-white/80 sm:text-base">
            OUR EMAIL:{" "}
            <a
              href="mailto:wangtrainingsystems@gmail.com"
              className="text-white underline hover:text-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            >
              wangtrainingsystems@gmail.com
            </a>
          </p>
          <p className="text-sm font-medium text-white/80 sm:text-base">
            TELEPHONE:{" "}
            <a
              href="tel:647-829-2877"
              className="text-white underline hover:text-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            >
              647-829-2877
            </a>
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-white sm:text-base"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full rounded border border-white/20 bg-black px-4 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              placeholder="Enter your name"
              required
              aria-label="Name input field"
              tabIndex={0}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-white sm:text-base"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full rounded border border-white/20 bg-black px-4 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              placeholder="Enter your email"
              required
              aria-label="Email input field"
              tabIndex={0}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="subject"
              className="text-sm font-medium text-white sm:text-base"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full rounded border border-white/20 bg-black px-4 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              placeholder="Enter subject"
              required
              aria-label="Subject input field"
              tabIndex={0}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-white sm:text-base"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={8}
              className="w-full resize-y rounded border border-white/20 bg-black px-4 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              placeholder="Enter your message"
              required
              aria-label="Message textarea field"
              tabIndex={0}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
            tabIndex={0}
            aria-label="Submit contact form"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;

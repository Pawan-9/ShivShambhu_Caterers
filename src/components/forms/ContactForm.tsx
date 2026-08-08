"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const formData = new FormData(form);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const message = formData.get("message");

    const text = `🔱 New Contact Inquiry

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email || "Not Provided"}

📝 Message:
${message}`;

    window.open(
      `https://wa.me/918788537603?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    form.reset();
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl bg-white p-6 shadow-lg"
    >
      <div>
        <label className="mb-2 block font-semibold">
          Name
        </label>

        <input
          type="text"
          name="name"
          required
          placeholder="Enter your name"
          className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Phone
        </label>

        <input
          type="tel"
          name="phone"
          required
          placeholder="9876543210"
          className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Email
        </label>

        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Message
        </label>

        <textarea
          name="message"
          rows={5}
          required
          placeholder="Write your message..."
          className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
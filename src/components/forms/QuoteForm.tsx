"use client";

import { useState } from "react";

export default function QuoteForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const text = `🔱 *New Catering Quote Request*

👤 Name: ${formData.get("name")}
📞 Phone: ${formData.get("phone")}
📧 Email: ${formData.get("email") || "Not Provided"}

🎉 Event Type: ${formData.get("eventType")}
👥 Guests: ${formData.get("guests")}
📅 Event Date: ${formData.get("eventDate")}
📍 Venue: ${formData.get("venue")}
💰 Budget: ${formData.get("budget") || "Not Provided"}

📝 Requirements:
${formData.get("message") || "No additional requirements"}`;

    await new Promise((resolve) => setTimeout(resolve, 800));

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
      className="space-y-5 rounded-xl bg-white p-6 shadow-lg"
    >
      <input
        type="text"
        name="name"
        required
        placeholder="Full Name"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <input
        type="tel"
        name="phone"
        required
        pattern="[0-9]{10}"
        maxLength={10}
        placeholder="Phone Number"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <input
        type="email"
        name="email"
        placeholder="Email (Optional)"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <select
        name="eventType"
        required
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      >
        <option value="">Select Event Type</option>
        <option>Wedding</option>
        <option>Birthday</option>
        <option>Corporate</option>
        <option>House Party</option>
        <option>Engagement</option>
        <option>Other</option>
      </select>

      <input
        type="number"
        name="guests"
        required
        min={1}
        placeholder="Number of Guests"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <input
        type="date"
        name="eventDate"
        required
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <input
        type="text"
        name="venue"
        required
        placeholder="Event Venue"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <input
        type="text"
        name="budget"
        placeholder="Approx Budget (Optional)"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <textarea
        name="message"
        rows={5}
        placeholder="Additional Requirements"
        className="w-full rounded-lg border p-3 outline-none transition focus:border-orange-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white transition-all duration-300 hover:bg-orange-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Request Quote"}
      </button>
    </form>
  );
}
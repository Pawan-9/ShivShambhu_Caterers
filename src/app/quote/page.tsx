// QUOTE REQUEST PAGE — name, phone, event date, guests, venue, budget, event type
"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function QuotePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "",
    eventType: "Wedding",
    budget: "",
    venue: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: "noemail@example.com",
          phone: form.phone,
          eventType: form.eventType,
          guestCount: Number(form.guests) || 0,
          eventDate: form.date,
          venue: form.venue,
          message: `Budget: ${form.budget}\n\nDetails: ${form.details}`,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert("Failed to submit quote request.");
        return;
      }

      const whatsappMessage = `New Quote Request

Name: ${form.name}
Phone: ${form.phone}
Event Date: ${form.date}
Guests: ${form.guests}
Event Type: ${form.eventType}
Budget: ${form.budget}
Venue: ${form.venue}

Details:
${form.details}`;

      window.open(
        `https://wa.me/918788537603?text=${encodeURIComponent(
          whatsappMessage
        )}`,
        "_blank"
      );

      setForm({
        name: "",
        phone: "",
        date: "",
        guests: "",
        eventType: "Wedding",
        budget: "",
        venue: "",
        details: "",
      });

      alert("Quote request submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <main className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-10">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">
            Plan Your Event
          </p>

          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-maroon">
            Request a Quote
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Tell us about your event and we'll get back to you with a custom
            package.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-xl space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Full Name
              </label>
              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Event Date
              </label>
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Number of Guests
              </label>
              <input
                name="guests"
                type="number"
                value={form.guests}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Event Type
              </label>

              <select
                name="eventType"
                value={form.eventType}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Wedding</option>
                <option>Reception</option>
                <option>Birthday</option>
                <option>Corporate</option>
                <option>Housewarming</option>
                <option>Festival</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Budget (Approx.)
              </label>

              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select range</option>
                <option>₹25,000 - ₹50,000</option>
                <option>₹50,000 - ₹1,00,000</option>
                <option>₹1,00,000 - ₹2,00,000</option>
                <option>₹2,00,000+</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-maroon mb-1">
              Venue / Location
            </label>

            <input
              name="venue"
              type="text"
              value={form.venue}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-maroon mb-1">
              Additional Details
            </label>

            <textarea
              name="details"
              rows={4}
              value={form.details}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-maroon text-cream py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-[#5C0A0A] hover:shadow-lg"
          >
            Save & Send WhatsApp
          </button>
        </form>
      </div>
    </main>
  );
}
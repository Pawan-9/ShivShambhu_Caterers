// QUOTE REQUEST PAGE — name, phone, event date, guests, venue, budget, event type
"use client";
import { useState } from "react";

const inputClass = "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function QuotePage() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", guests: "", eventType: "Wedding", budget: "", venue: "", details: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `New Quote Request:%0AName: ${form.name}%0APhone: ${form.phone}%0AEvent Date: ${form.date}%0AGuests: ${form.guests}%0AEvent Type: ${form.eventType}%0ABudget: ${form.budget}%0AVenue: ${form.venue}%0ADetails: ${form.details}`;
    window.open(`https://wa.me/918788537603?text=${message}`, "_blank");
  };

  return (
    <main className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-10">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">Plan Your Event</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-maroon">Request a Quote</h1>
          <p className="mt-5 text-lg text-gray-600">Tell us about your event and we'll get back to you with a custom package.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div><label className="block text-sm font-semibold text-maroon mb-1">Full Name</label><input name="name" type="text" required className={inputClass} onChange={handleChange} /></div>
            <div><label className="block text-sm font-semibold text-maroon mb-1">Phone Number</label><input name="phone" type="tel" required className={inputClass} onChange={handleChange} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div><label className="block text-sm font-semibold text-maroon mb-1">Event Date</label><input name="date" type="date" className={inputClass} onChange={handleChange} /></div>
            <div><label className="block text-sm font-semibold text-maroon mb-1">Number of Guests</label><input name="guests" type="number" className={inputClass} onChange={handleChange} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">Event Type</label>
              <select name="eventType" className={inputClass} onChange={handleChange}>
                <option>Wedding</option><option>Reception</option><option>Birthday</option><option>Corporate</option><option>Housewarming</option><option>Festival</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">Budget (Approx.)</label>
              <select name="budget" className={inputClass} onChange={handleChange}>
                <option value="">Select range</option><option>₹25,000 - ₹50,000</option><option>₹50,000 - ₹1,00,000</option><option>₹1,00,000 - ₹2,00,000</option><option>₹2,00,000+</option>
              </select>
            </div>
          </div>
          <div><label className="block text-sm font-semibold text-maroon mb-1">Venue / Location</label><input name="venue" type="text" className={inputClass} onChange={handleChange} /></div>
          <div><label className="block text-sm font-semibold text-maroon mb-1">Additional Details</label><textarea name="details" rows={4} className={inputClass} onChange={handleChange}></textarea></div>
          <button type="submit" className="w-full bg-maroon text-cream py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-[#5C0A0A] hover:shadow-lg">Submit Request via WhatsApp</button>
        </form>
      </div>
    </main>
  );
}
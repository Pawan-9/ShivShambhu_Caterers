// CONTACT PAGE — phone, WhatsApp, email, map, contact form
"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: "noemail@example.com",
          phone: form.phone,
          message: form.message,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert("Failed to save enquiry.");
        return;
      }

      const message = `New Enquiry

Name: ${form.name}
Phone: ${form.phone}
Message: ${form.message}`;

      window.open(
        `https://wa.me/918788537603?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      setForm({
        name: "",
        phone: "",
        message: "",
      });

      alert("Enquiry submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <main className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-14">
          <p className="text-gold font-semibold uppercase tracking-[0.3em]">
            Get In Touch
          </p>

          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-maroon">
            Contact Us
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-gray-600">
            Have an event coming up? Reach out and we'll help you plan the
            perfect menu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-md">
              <Phone className="text-maroon shrink-0" size={24} />

              <div>
                <h3 className="font-semibold text-maroon">Call Us</h3>

                <a
                  href="tel:+918788537603"
                  className="block text-gray-600"
                >
                  +91 87885 37603
                </a>

                <a
                  href="tel:+919798618860"
                  className="block text-gray-600"
                >
                  +91 97986 18860
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-md">
              <Mail className="text-maroon shrink-0" size={24} />

              <div>
                <h3 className="font-semibold text-maroon">Email</h3>

                <p className="text-gray-600">
                  info@shivshambhukaterers.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-md">
              <MapPin className="text-maroon shrink-0" size={24} />

              <div>
                <h3 className="font-semibold text-maroon">Address</h3>

                <p className="text-gray-600">
                  Sr. No. 49, Sanyog Colony, Kalepadal, Hadapsar, Pune - 28
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-md">
              <Clock className="text-maroon shrink-0" size={24} />

              <div>
                <h3 className="font-semibold text-maroon">
                  Working Hours
                </h3>

                <p className="text-gray-600">
                  Open all days, 9 AM - 9 PM
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 shadow-xl space-y-5"
          >
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Name
              </label>

              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Phone
              </label>

              <input
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1">
                Message
              </label>

              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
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
      </div>
    </main>
  );
}
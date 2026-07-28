"use client";

import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-3">
      {/* Call */}
      <a
        href="tel:+918788537603"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:scale-110"
        title="Call Now"
      >
        <FaPhoneAlt size={20} />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/918788537603"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
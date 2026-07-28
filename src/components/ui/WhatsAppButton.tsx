"use client";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const number = "918788537603";
  const message = "Hi, I'd like to enquire about catering services.";
  return (
    <a href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110 hover:bg-green-600" aria-label="Chat on WhatsApp">
      <MessageCircle size={28} />
    </a>
  );
}
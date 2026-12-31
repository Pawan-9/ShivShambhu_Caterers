"use client";

import { Phone, MessageCircle, Trash2 } from "lucide-react";

interface Quote {
  id: number;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  venue: string;
  message: string;
  createdAt: string;
}

interface Props {
  quotes: Quote[];
  onDelete: (id: number) => void;
}

function formatWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function QuotesTable({ quotes, onDelete }: Props) {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-5">Quote Requests</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-600">
              <th className="p-3 text-left font-semibold">Client</th>
              <th className="p-3 text-left font-semibold">Event</th>
              <th className="p-3 text-left font-semibold">Guests</th>
              <th className="p-3 text-left font-semibold">Venue</th>
              <th className="p-3 text-left font-semibold">Event Date</th>
              <th className="p-3 text-left font-semibold">Notes</th>
              <th className="p-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {quotes.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-gray-500">
                  No Quote Requests Found
                </td>
              </tr>
            ) : (
              quotes.map((q) => {
                const formattedDate = new Date(q.eventDate).toLocaleDateString(
                  "en-IN",
                  { day: "2-digit", month: "short", year: "numeric" }
                );
                const waMsg = `Namaste ${q.name}, thank you for contacting Shri Shivshambhu Caterers regarding your ${q.eventType} for ${q.guestCount} guests on ${formattedDate} at ${q.venue}. We would be happy to share a custom menu & quote.`;
                const waUrl = `https://wa.me/${formatWhatsAppNumber(q.phone)}?text=${encodeURIComponent(waMsg)}`;

                return (
                  <tr key={q.id} className="border-b hover:bg-gray-50/80">
                    <td className="p-3">
                      <p className="font-semibold text-gray-900">{q.name}</p>
                      <p className="text-xs text-gray-500">{q.phone}</p>
                      <p className="text-xs text-gray-400">{q.email}</p>
                    </td>

                    <td className="p-3 font-medium text-gray-800">
                      {q.eventType}
                    </td>

                    <td className="p-3 font-semibold text-gray-900">
                      {q.guestCount}
                    </td>

                    <td className="p-3 text-gray-700">{q.venue}</td>

                    <td className="p-3 whitespace-nowrap text-gray-700">
                      {formattedDate}
                    </td>

                    <td
                      className="p-3 max-w-[200px] truncate text-gray-600"
                      title={q.message || "—"}
                    >
                      {q.message || "—"}
                    </td>

                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        <a
                          href={`tel:${q.phone}`}
                          title="Call Client"
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>Call</span>
                        </a>

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp Follow-up"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => {
                            if (confirm("Delete this quote request?")) {
                              onDelete(q.id);
                            }
                          }}
                          title="Delete"
                          className="inline-flex items-center rounded-lg bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

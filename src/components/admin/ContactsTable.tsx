"use client";

import { Phone, MessageCircle, Trash2 } from "lucide-react";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

interface Props {
  contacts: Contact[];
  onDelete: (id: number) => void;
}

function formatWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function ContactsTable({ contacts, onDelete }: Props) {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-5">Contact Enquiries</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-600">
              <th className="p-3 text-left font-semibold">Client</th>
              <th className="p-3 text-left font-semibold">Message</th>
              <th className="p-3 text-left font-semibold">Received</th>
              <th className="p-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-10 text-gray-500">
                  No Contact Enquiries Found
                </td>
              </tr>
            ) : (
              contacts.map((c) => {
                const waMsg = `Namaste ${c.name}, thank you for reaching out to Shri Shivshambhu Caterers, Pune. How can we help with your upcoming event?`;
                const waUrl = `https://wa.me/${formatWhatsAppNumber(c.phone)}?text=${encodeURIComponent(waMsg)}`;

                return (
                  <tr key={c.id} className="border-b hover:bg-gray-50/80">
                    <td className="p-3">
                      <p className="font-semibold text-gray-900">{c.name}</p>
                      <p className="text-xs text-gray-500">{c.phone}</p>
                      <p className="text-xs text-gray-400">{c.email}</p>
                    </td>

                    <td className="p-3 max-w-md text-gray-700">{c.message}</td>

                    <td className="p-3 whitespace-nowrap text-gray-600">
                      {new Date(c.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        <a
                          href={`tel:${c.phone}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>Call</span>
                        </a>

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => {
                            if (confirm("Delete this contact enquiry?")) {
                              onDelete(c.id);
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

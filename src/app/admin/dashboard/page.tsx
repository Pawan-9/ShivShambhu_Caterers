"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ContactsTable from "@/components/admin/ContactsTable";
import QuotesTable from "@/components/admin/QuotesTable";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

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

interface ApiQuote extends Omit<Quote, "message"> {
  message: string | null;
}

export default function DashboardPage() {
  const router = useRouter();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [activeTab, setActiveTab] = useState<"quotes" | "contacts">("quotes");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "GET",
        cache: "no-store",
      });

      if (res.status === 401) {
        router.replace("/admin");
        return;
      }

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Failed to load dashboard data.");
        return;
      }

      setContacts(Array.isArray(data.contacts) ? data.contacts : []);
      setQuotes(
        Array.isArray(data.quotes)
          ? data.quotes.map((q: ApiQuote) => ({
              ...q,
              message: q.message ?? "",
            }))
          : []
      );
    } catch (err) {
      console.error("Dashboard load error:", err);
      setError("Network error while loading dashboard.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  async function handleDelete(type: "contact" | "quote", id: number) {
    setError("");

    try {
      const res = await fetch("/api/admin/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });

      if (res.status === 401) {
        router.replace("/admin");
        return;
      }

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Failed to delete record.");
        return;
      }

      if (type === "contact") {
        setContacts((prev) => prev.filter((c) => c.id !== id));
      } else {
        setQuotes((prev) => prev.filter((q) => q.id !== id));
      }
    } catch (err) {
      console.error("Delete error:", err);
      setError("Network error while deleting record.");
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      console.error("Logout error:", err);
      setError("Logout failed. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-xl shadow p-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage catering quote requests and contact enquiries
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 disabled:opacity-50"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium disabled:opacity-50"
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={fetchDashboard}
              className="text-sm font-semibold underline ml-4"
            >
              Retry
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              Quote Requests
            </h2>
            <p className="text-4xl font-bold text-gray-900 mt-2">
              {loading ? "—" : quotes.length}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              Contact Enquiries
            </h2>
            <p className="text-4xl font-bold text-gray-900 mt-2">
              {loading ? "—" : contacts.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("quotes")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === "quotes"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-sm"
            }`}
          >
            Quote Requests ({quotes.length})
          </button>

          <button
            onClick={() => setActiveTab("contacts")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === "contacts"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-sm"
            }`}
          >
            Contact Enquiries ({contacts.length})
          </button>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">
            Loading enquiries...
          </div>
        ) : activeTab === "quotes" ? (
          <QuotesTable
            quotes={quotes}
            onDelete={(id) => handleDelete("quote", id)}
          />
        ) : (
          <ContactsTable
            contacts={contacts}
            onDelete={(id) => handleDelete("contact", id)}
          />
        )}
      </div>
    </main>
  );
}

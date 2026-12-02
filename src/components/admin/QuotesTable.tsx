"use client";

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

export default function QuotesTable({
  quotes,
  onDelete,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-5">
        Quote Requests
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b bg-gray-100">

              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Event</th>
              <th className="p-3 text-left">Guests</th>
              <th className="p-3 text-left">Venue</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {quotes.length === 0 ? (

              <tr>

                <td
                  colSpan={7}
                  className="text-center py-10 text-gray-500"
                >
                  No Quote Requests
                </td>

              </tr>

            ) : (

              quotes.map((q) => (

                <tr
                  key={q.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3 font-medium">
                    {q.name}
                  </td>

                  <td className="p-3">
                    {q.phone}
                  </td>

                  <td className="p-3">
                    {q.eventType}
                  </td>

                  <td className="p-3">
                    {q.guestCount}
                  </td>

                  <td className="p-3">
                    {q.venue}
                  </td>

                  <td className="p-3">
                    {new Date(q.eventDate).toLocaleDateString()}
                  </td>

                  <td className="p-3 text-center">

                    <button
                      onClick={() => {
                        if (confirm("Delete this quote?")) {
                          onDelete(q.id);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

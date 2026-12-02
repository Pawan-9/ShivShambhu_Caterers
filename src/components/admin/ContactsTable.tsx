"use client";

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

export default function ContactsTable({
  contacts,
  onDelete,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-5">
        Contact Enquiries
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b bg-gray-100">

              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Message</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {contacts.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >
                  No Contact Found
                </td>

              </tr>

            ) : (

              contacts.map((c) => (

                <tr
                  key={c.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3 font-medium">
                    {c.name}
                  </td>

                  <td className="p-3">
                    {c.phone}
                  </td>

                  <td className="p-3">
                    {c.email}
                  </td>

                  <td className="p-3 max-w-xs truncate">
                    {c.message}
                  </td>

                  <td className="p-3">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-3 text-center">

                    <button
                      onClick={() => {
                        if (
                          confirm(
                            "Delete this contact?"
                          )
                        ) {
                          onDelete(c.id);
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

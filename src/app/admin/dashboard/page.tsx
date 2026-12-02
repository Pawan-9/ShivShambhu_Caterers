export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">Contacts</h2>
          <p className="text-4xl mt-3">0</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">Quotes</h2>
          <p className="text-4xl mt-3">0</p>
        </div>
      </div>
    </main>
  );
}

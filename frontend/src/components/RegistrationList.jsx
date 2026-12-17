
import { useState } from "react";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800"
};

export default function RegistrationList({ registrations, loading, error }) {
  const [search, setSearch] = useState("");

  const q = search.toLowerCase();

  const filtered = registrations.filter(
    (r) =>
      r.fullName?.toLowerCase().includes(q) ||
      r.city?.toLowerCase().includes(q) ||
      r.businessName?.toLowerCase().includes(q) ||
      r.applicationId?.toLowerCase().includes(q)
  );

  return (
    <section id="list" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Registered Users ({registrations.length})
        </h2>

        <input
          type="text"
          placeholder="Search by name, city, business or ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 md:w-80"
        />
      </div>

      {loading && (
        <p className="py-6 text-gray-500">
          Loading...
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="py-6 text-gray-500">
          No registrations found.
        </p>
      )}

      {filtered.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                {[
                  "Application ID",
                  "Name",
                  "Business",
                  "City",
                  "District",
                  "State",
                  "Type",
                  "Status",
                  "Date"
                ].map((h) => (
                  <th
                    key={h}
                    className="whitespace-nowrap px-4 py-3 font-semibold"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filtered.map((r) => (
                <tr
                  key={r._id}
                  className="hover:bg-indigo-50/40"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs">
                    {r.applicationId}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">
                    {r.fullName}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {r.businessName || "-"}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {r.city}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {r.district}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {r.state}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {r.businessType || "-"}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyles[r.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3">
                    {new Date(r.createdAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

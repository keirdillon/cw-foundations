"use client";

import { useEffect, useState, useCallback } from "react";

interface Registration {
  id: string;
  fullName: string;
  email: string;
  office: string;
  trackInterest: string;
  status: string;
  contactedAt: string | null;
  confirmedAt: string | null;
  createdAt: string;
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = useCallback(async () => {
    const res = await fetch("/api/register");
    const data = await res.json();
    setRegistrations(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/register/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchRegistrations();
  }

  async function deleteRegistration(id: string, name: string) {
    if (!confirm(`Delete registration for ${name}?`)) return;
    await fetch(`/api/register/${id}`, { method: "DELETE" });
    fetchRegistrations();
  }

  const filtered =
    filter === "All"
      ? registrations
      : registrations.filter((r) => r.trackInterest === filter);

  const total = registrations.length;
  const newCount = registrations.filter((r) => r.status === "New").length;
  const contactedCount = registrations.filter(
    (r) => r.status === "Contacted"
  ).length;
  const confirmedCount = registrations.filter(
    (r) => r.status === "Confirmed"
  ).length;

  const sessions = [
    "All",
    "Language & Communication",
    "PowerPoint Mastery",
    "Financial Planning Process",
    "Implementation",
    "All Sessions",
  ];

  function statusBadge(status: string) {
    const colors: Record<string, string> = {
      New: "bg-gray-100 text-gray-700",
      Contacted: "bg-amber-100 text-amber-800",
      Confirmed: "bg-green-100 text-green-800",
    };
    return (
      <span
        className={`inline-block px-2 py-1 rounded text-xs font-semibold ${colors[status] || "bg-gray-100 text-gray-700"}`}
      >
        {status}
      </span>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Foundations Program — Admin
        </h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-5">
            <p className="text-sm font-medium text-gray-500">Total</p>
            <p className="text-3xl font-bold text-gray-900">{total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <p className="text-sm font-medium text-gray-500">New</p>
            <p className="text-3xl font-bold text-gray-600">{newCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <p className="text-sm font-medium text-gray-500">Contacted</p>
            <p className="text-3xl font-bold text-amber-600">
              {contactedCount}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <p className="text-sm font-medium text-gray-500">Confirmed</p>
            <p className="text-3xl font-bold text-green-600">
              {confirmedCount}
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 mr-2">
            Filter by session:
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-900 bg-white"
          >
            {sessions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Name
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Email
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Office
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Interest
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Registered
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {r.fullName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{r.email}</td>
                  <td className="px-4 py-3 text-gray-600">{r.office}</td>
                  <td className="px-4 py-3 text-gray-600">{r.trackInterest}</td>
                  <td className="px-4 py-3">{statusBadge(r.status)}</td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {r.status !== "Contacted" && r.status !== "Confirmed" && (
                        <button
                          onClick={() => updateStatus(r.id, "Contacted")}
                          className="px-2 py-1 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 rounded hover:bg-amber-100"
                        >
                          Contacted
                        </button>
                      )}
                      {r.status !== "Confirmed" && (
                        <button
                          onClick={() => updateStatus(r.id, "Confirmed")}
                          className="px-2 py-1 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded hover:bg-green-100"
                        >
                          Confirmed
                        </button>
                      )}
                      <button
                        onClick={() => deleteRegistration(r.id, r.fullName)}
                        className="px-2 py-1 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                    No registrations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

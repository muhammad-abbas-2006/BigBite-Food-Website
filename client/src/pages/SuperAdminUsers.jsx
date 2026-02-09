import React, { useEffect, useMemo, useState } from "react";
import api from "../lib/axios";
import { Button } from "../components/ui/button";

export default function SuperAdminUsers() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/superadmin/users");
      setUsers(res.data?.users || []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return users;
    return users.filter((u) => {
      return (
        (u.name || "").toLowerCase().includes(s) ||
        (u.email || "").toLowerCase().includes(s) ||
        (u.role || "").toLowerCase().includes(s)
      );
    });
  }, [users, q]);

  const updateRole = async (id, role) => {
    setSavingId(id);
    setError("");
    try {
      await api.patch(`/superadmin/users/${id}/role`, { role });
      await load();
    } catch (e) {
      setError(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          "Failed to update role",
      );
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Users</h1>
            <p className="mt-1 text-sm text-gray-600">
              Promote/demote between <span className="font-medium">user</span>{" "}
              and <span className="font-medium">admin</span>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={load}
              disabled={loading}
            >
              Refresh
            </Button>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, email, role..."
            className="w-full sm:max-w-md rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
          />

          {error && <div className="text-sm text-red-600">{error}</div>}
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="text-sm text-gray-500">Loading users...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-black/10">
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-0 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr key={u.id} className="border-b border-black/5">
                      <td className="py-3 pr-4 font-medium">{u.name}</td>
                      <td className="py-3 pr-4">{u.email}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex px-2 py-1 rounded-full border border-black/10 bg-black/[0.03] text-xs font-semibold">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 pr-0">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            className="rounded-xl"
                            disabled={
                              savingId === u.id ||
                              u.role === "user" ||
                              u.role === "superadmin"
                            }
                            onClick={() => updateRole(u.id, "user")}
                          >
                            Make User
                          </Button>
                          <Button
                            className="rounded-xl"
                            disabled={
                              savingId === u.id ||
                              u.role === "admin" ||
                              u.role === "superadmin"
                            }
                            onClick={() => updateRole(u.id, "admin")}
                          >
                            Make Admin
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {!filtered.length && (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-6 text-center text-gray-500"
                      >
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="mt-4 text-xs text-gray-500">
                Note: Superadmin role is locked to SUPERADMIN_EMAIL and can’t be
                assigned here.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

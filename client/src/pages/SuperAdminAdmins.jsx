import React, { useEffect, useState } from "react";
import api from "../lib/axios";
import { Button } from "../components/ui/button";

export default function SuperAdminAdmins() {
  const [loading, setLoading] = useState(true);
  const [admins, setAdmins] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/superadmin/admins");
      setAdmins(res.data?.admins || []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Admins</h1>
            <p className="mt-1 text-sm text-gray-600">
              List of all admin accounts.
            </p>
          </div>

          <Button
            variant="outline"
            className="rounded-xl"
            onClick={load}
            disabled={loading}
          >
            Refresh
          </Button>
        </div>

        {error && <div className="mt-4 text-sm text-red-600">{error}</div>}

        <div className="mt-6">
          {loading ? (
            <div className="text-sm text-gray-500">Loading admins...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-black/10">
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 pr-0">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {admins.map((a) => (
                    <tr key={a.id} className="border-b border-black/5">
                      <td className="py-3 pr-4 font-medium">{a.name}</td>
                      <td className="py-3 pr-0">{a.email}</td>
                    </tr>
                  ))}

                  {!admins.length && (
                    <tr>
                      <td
                        colSpan={2}
                        className="py-6 text-center text-gray-500"
                      >
                        No admins found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

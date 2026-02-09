import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Shield, Package, Users } from "lucide-react";

export default function SuperAdmin() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full border border-black/10 bg-black/[0.03]">
            <Shield className="w-4 h-4" />
            SUPER ADMIN
          </div>

          <h1 className="mt-3 text-2xl font-bold">Super Admin</h1>
          <p className="mt-2 text-sm text-gray-600">
            Super admin tools will live here.
          </p>

          <div className="mt-8 grid gap-45 md:grid-cols-2">
            {/* Products */}
            <div className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              {/* top accent */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-accent)]/70 via-[var(--color-primary)]/40 to-transparent" />

              <div className="flex items-start gap-4">
                <div className="shrink-0 rounded-2xl border border-black/10 bg-black/[0.03] p-3">
                  <Package className="w-6 h-6 text-[var(--color-primary)]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-base font-semibold">Products</div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full border border-black/10 bg-black/[0.03] text-gray-700">
                      Manage
                    </span>
                  </div>

                  <div className="mt-1 text-sm text-gray-600">
                    Add, update, and remove products from the catalog.
                  </div>

                  <div className="mt-5">
                    <Link to="/superadmin/products">
                      <Button className="rounded-xl">Manage Products</Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* subtle glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--color-accent)]/10 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
            </div>

            {/* Users */}
            <div className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              {/* top accent */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-primary)]/70 via-[var(--color-accent)]/40 to-transparent" />

              <div className="flex items-start gap-4">
                <div className="shrink-0 rounded-2xl border border-black/10 bg-black/[0.03] p-3">
                  <Users className="w-6 h-6 text-[var(--color-primary)]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-base font-semibold">Users</div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full border border-black/10 bg-black/[0.03] text-gray-700">
                      Roles
                    </span>
                  </div>

                  <div className="mt-1 text-sm text-gray-600">
                    Promote/demote users between{" "}
                    <span className="font-medium">user</span> and{" "}
                    <span className="font-medium">admin</span>.
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link to="/superadmin/users">
                      <Button className="rounded-xl">Manage Users</Button>
                    </Link>
                    <Link to="/superadmin/admins">
                      <Button variant="outline" className="rounded-xl">
                        View Admins
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* subtle glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--color-primary)]/10 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

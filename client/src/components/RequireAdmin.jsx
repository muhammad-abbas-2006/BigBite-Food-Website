import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import api from "../lib/axios";

export default function RequireAdmin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await api.get("/auth/me");
        const role = res.data?.user?.role;

        const isAdmin = role === "admin" || role === "superadmin";

        if (!mounted) return;

        if (!isAdmin) {
          // logged in but not allowed
          navigate("/", { replace: true });
          return;
        }

        setOk(true);
      } catch (e) {
        // not logged in
        if (!mounted) return;
        navigate("/login", { state: { from: location }, replace: true });
      } finally {
        if (!mounted) return;
        setChecking(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [navigate, location]);

  if (checking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm text-gray-500">Checking admin access...</div>
      </div>
    );
  }

  if (!ok) return null;

  return <Outlet />;
}
    
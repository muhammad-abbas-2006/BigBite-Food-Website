import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import api from "../lib/axios";

export default function RequireSuperAdmin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await api.get("/auth/me");
        if (!mounted) return;

        const role = res.data?.user?.role;
        if (role === "superadmin") {
          setOk(true);
        } else {
          setOk(false);
          navigate("/", { replace: true });
        }
      } catch (e) {
        if (!mounted) return;
        setOk(false);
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
        <div className="text-sm text-gray-500">Checking permissions...</div>
      </div>
    );
  }

  if (!ok) return null;

  return <Outlet />;
}

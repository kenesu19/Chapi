import { useEffect } from "react";
import { useLocation } from "wouter";
import AdminPanel from "./AdminPanel";

export default function ProtectedAdminPanel({
  isAdminLoggedIn,
  onLogout,
}) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAdminLoggedIn) {
      setLocation("/admin-login");
    }
  }, [isAdminLoggedIn, setLocation]);

  if (!isAdminLoggedIn) {
    return null;
  }

  return <AdminPanel onLogout={onLogout} />;
}

import { Navigate, Outlet } from "react-router-dom";
import { AdminHeader } from "../components/admin/AdminHeader";
import { AdminSidebar } from "../components/admin/AdminSidebar";
import { useAuth } from "../context/AuthContext";

export function AdminLayout() {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#111] font-mono text-[#a5a5a5] px-4 py-6 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-6">
          <AdminHeader />
          <Outlet />
        </div>
      </div>
    </div>
  );
}

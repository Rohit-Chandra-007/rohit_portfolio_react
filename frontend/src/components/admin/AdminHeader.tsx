import { LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function AdminHeader() {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-aqua">Secure dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white">Welcome back, {user?.name ?? "Admin"}</h1>
      </div>
      <button type="button" onClick={() => void logout()} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white">
        <LogOut size={16} />
        Logout
      </button>
    </div>
  );
}

import { LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function AdminHeader() {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col gap-4 border border-white/5 bg-[#151515] p-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-mono text-sm uppercase tracking-widest text-green-500 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> Secure Session
        </p>
        <h1 className="mt-2 font-mono text-2xl font-bold text-white">Welcome, {user?.name ?? "Admin"} //</h1>
      </div>
      <button type="button" onClick={() => void logout()} className="inline-flex items-center gap-2 border border-white/5 bg-[#111] px-4 py-2 text-sm text-white hover:bg-white/5 transition-colors">
        <LogOut size={16} />
        Logout
      </button>
    </div>
  );
}

import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { SEO } from "../../components/SEO";
import { useAuth } from "../../context/AuthContext";

export function LoginPage() {
  const { login, token } = useAuth();
  const [error, setError] = useState<string | null>(null);

  if (token) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      await login(String(formData.get("email")), String(formData.get("password")));
    } catch {
      setError("Login failed. Use the seeded credentials or verify the backend is running.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh px-4">
      <SEO title="Admin Login" description="Login page for the portfolio admin dashboard." />
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-[32px] border border-white/10 bg-ink/80 p-8 shadow-glow">
        <p className="text-sm uppercase tracking-[0.25em] text-aqua">Admin login</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white">Manage your portfolio</h1>
        <p className="mt-2 text-sm text-slate-300">Seeded account: admin@portfolio.dev / password123</p>
        <input name="email" defaultValue="admin@portfolio.dev" className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" />
        <input name="password" type="password" defaultValue="password123" className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" />
        <button type="submit" className="mt-5 w-full rounded-full bg-aqua px-6 py-3 font-medium text-ink">
          Sign in
        </button>
        {error ? <p className="mt-4 text-sm text-coral">{error}</p> : null}
      </form>
    </div>
  );
}

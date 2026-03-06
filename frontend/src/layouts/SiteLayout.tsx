import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-mesh text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 md:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

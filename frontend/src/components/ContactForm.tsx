import { FormEvent, useState } from "react";
import { api } from "../api/client";

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    await api.sendContact(payload);
    setStatus("Message sent successfully.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glow">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required placeholder="Your name" className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white outline-none" />
        <input name="email" type="email" required placeholder="your@email.com" className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white outline-none" />
      </div>
      <input name="subject" required placeholder="Project, role, or collaboration" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white outline-none" />
      <textarea name="message" required rows={6} placeholder="Tell me about the backend problem, API, integration, or system you want to build." className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white outline-none" />
      <button type="submit" className="mt-5 rounded-full bg-coral px-6 py-3 font-medium text-white transition hover:opacity-90">
        Send message
      </button>
      {status ? <p className="mt-4 text-sm text-lime">{status}</p> : null}
    </form>
  );
}

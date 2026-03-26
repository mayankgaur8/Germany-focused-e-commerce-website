"use client";
import { useState } from "react";
import type { Metadata } from "next";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function update(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "success" : "error");
  }

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-2 text-center">Kontakt</h1>
      <p className="text-center text-gray-500 mb-8">Wir antworten innerhalb von 1–2 Werktagen.</p>
      {status === "success" ? (
        <div className="card p-8 text-center text-forest-700">
          <p className="text-4xl mb-4">✉️</p>
          <p className="font-semibold">Vielen Dank!</p>
          <p className="text-sm mt-2">Deine Nachricht wurde gesendet. Wir melden uns bald.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card p-8 space-y-4">
          <div>
            <label className="label">Name</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">E-Mail</label>
            <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Betreff</label>
            <input value={form.subject} onChange={(e) => update("subject", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Nachricht</label>
            <textarea value={form.message} onChange={(e) => update("message", e.target.value)}
              className="input h-32 resize-none" required />
          </div>
          {status === "error" && <p className="text-sm text-red-600">Fehler beim Senden. Bitte versuche es erneut.</p>}
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full justify-center">
            {status === "loading" ? "Wird gesendet..." : "Nachricht senden"}
          </button>
        </form>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Registrierung fehlgeschlagen.");
      setLoading(false);
    } else {
      router.push("/account/login?registered=1");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-cream">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-semibold text-gray-900">Konto erstellen</h1>
          <p className="mt-2 text-gray-500 text-sm">Nachhaltig einkaufen bei Grüne Markt</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-8 space-y-4">
          <div>
            <label className="label">Name</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)}
              className="input" placeholder="Max Mustermann" required />
          </div>
          <div>
            <label className="label">E-Mail-Adresse</label>
            <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
              className="input" placeholder="deine@email.de" required />
          </div>
          <div>
            <label className="label">Passwort</label>
            <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)}
              className="input" placeholder="Min. 8 Zeichen" minLength={8} required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <p className="text-xs text-gray-400 leading-relaxed">
            Mit der Registrierung akzeptierst du unsere{" "}
            <a href="/legal/terms" className="underline">AGB</a> und{" "}
            <a href="/legal/privacy" className="underline">Datenschutzerklärung</a>.
          </p>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? "Wird erstellt..." : "Konto erstellen"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          Bereits ein Konto?{" "}
          <Link href="/account/login" className="text-forest-700 font-medium hover:underline">Anmelden</Link>
        </p>
      </div>
    </div>
  );
}

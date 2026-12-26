"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function MotDePasseOubliePage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reinitialiser-mot-de-passe`,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage(
        "Si cette adresse correspond à un compte, un e-mail de réinitialisation va être envoyé. Consultez votre boîte de réception."
      );
    } catch {
      setError("Impossible d'envoyer le lien. Réessayez plus tard.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151b35] p-8 shadow-2xl">
        <Link href="/connexion" className="mb-8 inline-block text-sm text-cyan-300">
          ← Retour à la connexion
        </Link>

        <div className="mb-8 text-center">
          <div className="mb-4 text-4xl font-black">
            CODE <span className="text-cyan-300">&</span> PLAY
          </div>

          <h1 className="mb-2 text-2xl font-bold text-white">
            Mot de passe oublié ?
          </h1>

          <p className="text-sm text-slate-400">
            Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
              Adresse e-mail
            </label>

            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="vous@exemple.fr"
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {message && (
            <p role="status" className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
              {message}
            </p>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-[#10152b] transition hover:bg-cyan-300 disabled:opacity-50"
          >
            {loading ? "Envoi en cours..." : "Envoyer le lien"}
          </button>
        </form>
      </div>
    </main>
  );
}

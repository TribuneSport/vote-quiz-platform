"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ReinitialiserMotDePassePage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (password !== confirmation) {
      setError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage("Votre mot de passe a bien été modifié.");

      await supabase.auth.signOut();

      setTimeout(() => {
        router.push("/connexion");
        router.refresh();
      }, 1800);
    } catch {
      setError("Impossible de modifier le mot de passe. Demandez un nouveau lien.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151b35] p-8 shadow-2xl">
        <Link href="/" className="mb-8 inline-block text-sm text-cyan-300">
          ← Retour à l'accueil
        </Link>

        <div className="mb-8 text-center">
          <div className="mb-4 text-4xl font-black">
            CODE <span className="text-cyan-300">&</span> PLAY
          </div>

          <h1 className="mb-2 text-2xl font-bold text-white">
            Nouveau mot de passe
          </h1>

          <p className="text-sm text-slate-400">
            Choisissez votre nouveau mot de passe.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-200">
              Nouveau mot de passe
            </label>

            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="8 caractères minimum"
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label htmlFor="confirmation" className="mb-2 block text-sm font-medium text-slate-200">
              Confirmer le mot de passe
            </label>

            <input
              id="confirmation"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              placeholder="Répétez le mot de passe"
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
            {loading ? "Modification..." : "Enregistrer le nouveau mot de passe"}
          </button>
        </form>
      </div>
    </main>
  );
}

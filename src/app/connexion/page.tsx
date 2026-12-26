
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ConnexionPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleConnexion(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError("Adresse e-mail ou mot de passe incorrect.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Impossible de se connecter. Vérifiez la configuration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151b35] p-8 shadow-2xl">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-cyan-300 hover:text-cyan-200"
        >
          ← Retour à l'accueil
        </Link>

        <div className="mb-8 text-center">
          <div className="mb-4 text-4xl font-black tracking-tight">
            CODE <span className="text-cyan-300">&</span> PLAY
          </div>

          <h1 className="mb-2 text-2xl font-bold text-white">
            Bon retour !
          </h1>

          <p className="text-sm text-slate-400">
            Connectez-vous pour retrouver vos activités.
          </p>
        </div>

        <form onSubmit={handleConnexion} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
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

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Mot de passe
            </label>

            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Votre mot de passe"
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />

            <div className="mt-3 text-right">
              <Link
                href="/mot-de-passe-oublie"
                className="text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Mot de passe oublié ?
              </Link>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-[#10152b] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-400">
          Vous n'avez pas encore de compte ?{" "}
          <Link
            href="/inscription"
            className="font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Créer un compte
          </Link>
        </p>
      </div>
    </main>
  );
}

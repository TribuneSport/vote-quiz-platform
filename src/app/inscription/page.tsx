"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function InscriptionPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("particulier");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleInscription(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: name,
            account_type: accountType,
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.session) {
        router.push("/");
        router.refresh();
        return;
      }

      setSuccess(
        "Votre compte a été créé. Consultez votre boîte e-mail pour confirmer votre adresse."
      );
    } catch {
      setError(
        "Impossible de créer votre compte. Vérifiez la configuration Supabase."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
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
            Créer un compte
          </h1>

          <p className="text-sm text-slate-400">
            Rejoignez CODE & PLAY gratuitement.
          </p>
        </div>

        <form onSubmit={handleInscription} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Nom ou nom de l'organisation
            </label>

            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Votre nom"
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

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
              htmlFor="accountType"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Type de compte
            </label>

            <select
              id="accountType"
              value={accountType}
              onChange={(event) => setAccountType(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            >
              <option value="particulier">Particulier</option>
              <option value="professionnel">Professionnel</option>
            </select>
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
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="8 caractères minimum"
              className="w-full rounded-xl border border-white/10 bg-[#0e142b] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />

            <p className="mt-2 text-xs text-slate-500">
              Utilisez au moins 8 caractères.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300"
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-[#10152b] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Création du compte..." : "Créer mon compte"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-400">
          Vous avez déjà un compte ?{" "}
          <Link
            href="/connexion"
            className="font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </main>
  );
}


import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createPoll } from "../actions";
import { Vote, ListPlus } from "lucide-react";

type Props = {
  searchParams: Promise<{
    erreur?: string;
  }>;
};

export default async function NouveauVotePage({ searchParams }: Props) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const params = await searchParams;

  const errors: Record<string, string> = {
    titre: "Le titre doit contenir entre 3 et 150 caractères.",
    description: "La description ne doit pas dépasser 1 000 caractères.",
    options: "Ajoute au moins 2 réponses et au maximum 8.",
    longueur: "Chaque réponse doit contenir au maximum 150 caractères.",
    creation: "Impossible de créer le vote. Réessaie.",
  };

  return (
    <main className="cp-page">
      <div className="cp-page-container narrow">
        <Link href="/votes" className="cp-back-link">
          ← Retour aux votes & sondages
        </Link>

        <header className="cp-page-heading">
          <div>
            <div className="cp-eyebrow"><Vote size={15} /> CRÉATION</div>
            <h1>Créer un vote</h1>
            <p>Pose ta question et propose plusieurs choix aux participants.</p>
          </div>
        </header>

        {params.erreur && (
          <div className="cp-alert error" role="alert">
            {errors[params.erreur] ?? "Une erreur est survenue."}
          </div>
        )}

        <form action={createPoll} className="cp-panel cp-form">
          <div className="cp-eyebrow" style={{ marginBottom: 8 }}>
            <ListPlus size={15} /> TON NOUVEAU VOTE
          </div>

          <label htmlFor="title">Question ou sujet du vote</label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            maxLength={150}
            placeholder="Exemple : Quelle activité préférez-vous ?"
            className="cp-input"
          />

          <label htmlFor="description">Description (facultative)</label>
          <textarea
            id="description"
            name="description"
            rows={3}
            maxLength={1000}
            placeholder="Ajoute quelques précisions pour les participants..."
            className="cp-textarea"
          />

          <label htmlFor="options">Choix proposés</label>
          <textarea
            id="options"
            name="options"
            required
            rows={7}
            placeholder={"Un choix par ligne\nChoix 1\nChoix 2\nChoix 3"}
            className="cp-textarea"
          />

          <p className="cp-help">
            Ajoute entre 2 et 8 choix. Chaque choix doit être écrit sur une ligne différente.
          </p>

          <button type="submit" className="cp-submit">
            Créer mon vote
          </button>
        </form>
      </div>
    </main>
  );
}

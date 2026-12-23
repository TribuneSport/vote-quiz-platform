import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createPoll } from "../actions";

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
    creation: "Impossible de créer le sondage. Réessaie.",
  };

  const fieldStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #414a6b",
    background: "#0e142b",
    color: "white",
    marginTop: "8px",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#10152b",
      color: "white",
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: "700px", margin: "auto" }}>
        <Link href="/votes" style={{ color: "#67e8f9" }}>
          ← Retour aux sondages
        </Link>

        <h1 style={{ fontSize: "34px", marginTop: "35px" }}>
          Créer un sondage
        </h1>

        <p style={{ color: "#aab2cc", marginBottom: "30px" }}>
          Pose ta question et propose plusieurs réponses à ton public.
        </p>

        {params.erreur && (
          <p role="alert" style={{
            background: "#451b2b",
            color: "#fecaca",
            padding: "14px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}>
            {errors[params.erreur] ?? "Une erreur est survenue."}
          </p>
        )}

        <form action={createPoll} style={{
          background: "#151b35",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "18px",
          padding: "25px",
        }}>
          <label htmlFor="title">Question du sondage</label>

          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            maxLength={150}
            placeholder="Exemple : Quelle activité préférez-vous ?"
            style={fieldStyle}
          />

          <label htmlFor="description" style={{
            display: "block",
            marginTop: "22px",
          }}>
            Description (facultative)
          </label>

          <textarea
            id="description"
            name="description"
            rows={3}
            maxLength={1000}
            placeholder="Ajoute quelques précisions..."
            style={{ ...fieldStyle, resize: "vertical" }}
          />

          <label htmlFor="options" style={{
            display: "block",
            marginTop: "22px",
          }}>
            Réponses possibles
          </label>

          <textarea
            id="options"
            name="options"
            required
            rows={7}
            placeholder={"Une réponse par ligne\nRéponse 1\nRéponse 2\nRéponse 3"}
            style={{ ...fieldStyle, resize: "vertical" }}
          />

          <p style={{
            color: "#8791b0",
            fontSize: "13px",
            marginTop: "8px",
          }}>
            Entre 2 et 8 réponses. Une réponse par ligne.
          </p>

          <button type="submit" style={{
            width: "100%",
            marginTop: "25px",
            background: "#67e8f9",
            color: "#10152b",
            border: "none",
            borderRadius: "10px",
            padding: "15px",
            fontWeight: "bold",
            cursor: "pointer",
          }}>
            Créer mon sondage
          </button>
        </form>
      </div>
    </main>
  );
}

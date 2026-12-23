import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Props = {
  searchParams: Promise<{
    created?: string;
  }>;
};

export default async function VotesPage({ searchParams }: Props) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: polls, error } = await supabase
    .from("polls")
    .select(`
      id,
      title,
      description,
      created_at,
      poll_options (
        id,
        label,
        position
      )
    `)
    .eq("status", "active")
    .order("created_at", { ascending: false });

  const params = await searchParams;

  return (
    <main style={{
      minHeight: "100vh",
      background: "#10152b",
      color: "white",
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: "1000px", margin: "auto" }}>
        <Link href="/" style={{ color: "#67e8f9" }}>
          ← Accueil
        </Link>

        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "35px",
          marginBottom: "30px",
        }}>
          <div>
            <h1 style={{ fontSize: "36px", marginBottom: "8px" }}>
              Votes et sondages
            </h1>
            <p style={{ color: "#aab2cc" }}>
              Découvre les sondages de la communauté.
            </p>
          </div>

          {user && (
            <Link href="/votes/nouveau" style={{
              background: "#67e8f9",
              color: "#10152b",
              padding: "13px 20px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold",
            }}>
              + Créer un sondage
            </Link>
          )}
        </header>

        {params.created === "1" && (
          <p style={{
            background: "#123b36",
            color: "#a7f3d0",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "25px",
          }}>
            Ton sondage a bien été créé !
          </p>
        )}

        {!user && (
          <p style={{ color: "#aab2cc", marginBottom: "25px" }}>
            <Link href="/connexion" style={{ color: "#67e8f9" }}>
              Connecte-toi
            </Link>{" "}
            pour créer ton propre sondage.
          </p>
        )}

        {error && (
          <p role="alert" style={{ color: "#fca5a5" }}>
            Impossible de charger les sondages pour le moment.
          </p>
        )}

        {!error && (!polls || polls.length === 0) && (
          <section style={{
            background: "#151b35",
            padding: "35px",
            borderRadius: "18px",
            textAlign: "center",
          }}>
            <div style={{ fontSize: "45px" }}>🗳️</div>
            <h2>Aucun sondage pour le moment</h2>
            <p style={{ color: "#aab2cc" }}>
              Sois parmi les premiers à créer un sondage !
            </p>
          </section>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}>
          {polls?.map((poll) => (
            <article key={poll.id} style={{
              background: "#151b35",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "18px",
              padding: "24px",
            }}>
              <h2>{poll.title}</h2>

              {poll.description && (
                <p style={{ color: "#aab2cc", lineHeight: 1.6 }}>
                  {poll.description}
                </p>
              )}

              <p style={{ color: "#67e8f9", fontSize: "13px" }}>
                {poll.poll_options.length} réponses proposées
              </p>

              <ul style={{
                color: "#cbd5e1",
                paddingLeft: "20px",
                lineHeight: 1.8,
              }}>
                {[...poll.poll_options]
                  .sort((a, b) => a.position - b.position)
                  .map((option) => (
                    <li key={option.id}>{option.label}</li>
                  ))}
              </ul>

              <p style={{
                color: "#77809e",
                fontSize: "12px",
                marginTop: "15px",
              }}>
                Créé le{" "}
                {new Date(poll.created_at).toLocaleDateString("fr-FR")}
              </p>
            </article>
          ))}
        </div>

        <p style={{ marginTop: "40px" }}>
          <Link href="/mon-espace" style={{ color: "#67e8f9" }}>
            Retour à mon espace personnel
          </Link>
        </p>
      </div>
    </main>
  );
}

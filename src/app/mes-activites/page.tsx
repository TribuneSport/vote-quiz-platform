import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function MesActivitesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const panel = {
    background: "#151b35",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "18px",
    padding: "25px",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#10152b",
      color: "white",
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: "1000px", margin: "auto" }}>
        <Link href="/mon-espace" style={{ color: "#67e8f9" }}>
          ← Retour à mon espace
        </Link>

        <h1 style={{ fontSize: "34px", marginTop: "35px" }}>
          Mes activités
        </h1>

        <p style={{ color: "#aab2cc", marginBottom: "35px" }}>
          Retrouve ici tes activités et tes futures créations.
        </p>

        <section style={{ ...panel, textAlign: "center" }}>
          <div style={{ fontSize: "55px" }}>📁</div>

          <h2>Ton espace d'activités</h2>

          <p style={{ color: "#aab2cc", lineHeight: 1.7 }}>
            Tu pourras retrouver ici les votes, quiz, jeux et animations
            que tu auras créés ou auxquels tu auras participé.
          </p>

          <p style={{ color: "#77809e", fontSize: "13px" }}>
            L'historique sera activé avec les prochains modules.
          </p>

          <Link
            href="/activites"
            style={{
              display: "inline-block",
              marginTop: "15px",
              background: "#67e8f9",
              color: "#10152b",
              padding: "13px 22px",
              borderRadius: "10px",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Découvrir les activités
          </Link>
        </section>
      </div>
    </main>
  );
}

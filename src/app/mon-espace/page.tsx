import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function MonEspacePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, account_type, created_at")
    .eq("id", user.id)
    .maybeSingle();

  const name =
    profile?.full_name ||
    user.email?.split("@")[0] ||
    "Utilisateur";

  const accountType =
    profile?.account_type === "professionnel"
      ? "Professionnel"
      : "Particulier";

  const cardStyle = {
    background: "#151b35",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "18px",
    padding: "24px",
    textDecoration: "none",
    color: "white",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#10152b",
        color: "white",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "55px",
          }}
        >
          <Link
            href="/"
            style={{
              color: "white",
              fontSize: "25px",
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            CODE <span style={{ color: "#67e8f9" }}>&</span> PLAY
          </Link>

          <form action="/auth/deconnexion" method="POST">
            <button
              type="submit"
              style={{
                background: "transparent",
                color: "#67e8f9",
                border: "1px solid #67e8f9",
                borderRadius: "10px",
                padding: "11px 18px",
                cursor: "pointer",
              }}
            >
              Se déconnecter
            </button>
          </form>
        </header>

        <section style={{ marginBottom: "40px" }}>
          <p style={{ color: "#67e8f9", fontWeight: 700 }}>
            MON ESPACE PERSONNEL
          </p>

          <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>
            Bonjour {name} !
          </h1>

          <p style={{ color: "#aab2cc", lineHeight: 1.7 }}>
            Bienvenue sur ton espace CODE & PLAY.
            Retrouve ici tes activités et tes futures créations.
          </p>
        </section>

        <section
          style={{
            ...cardStyle,
            marginBottom: "35px",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Mon compte</h2>

          <p style={{ color: "#aab2cc" }}>
            Adresse e-mail : {user.email}
          </p>

          <p style={{ color: "#aab2cc" }}>
            Type de compte :{" "}
            <strong style={{ color: "#67e8f9" }}>
              {accountType}
            </strong>
          </p>

          <p style={{ color: "#aab2cc", marginBottom: 0 }}>
            Compte créé :{" "}
            {profile?.created_at
              ? new Date(profile.created_at).toLocaleDateString("fr-FR")
              : "Information indisponible"}
          </p>
        </section>

        <h2 style={{ marginBottom: "20px" }}>
          Que veux-tu faire ?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
          }}
        >
          <Link href="/activites" style={cardStyle}>
            <div style={{ fontSize: "32px" }}>🎮</div>
            <h3>Découvrir les activités</h3>
            <p style={{ color: "#aab2cc" }}>
              Explore les votes, quiz et jeux disponibles.
            </p>
          </Link>

          <Link href="/mes-activites" style={cardStyle}>
            <div style={{ fontSize: "32px" }}>📁</div>
            <h3>Mes activités</h3>
            <p style={{ color: "#aab2cc" }}>
              Retrouve tes créations et tes activités.
            </p>
          </Link>

          <Link href="/profil" style={cardStyle}>
            <div style={{ fontSize: "32px" }}>👤</div>
            <h3>Mon profil</h3>
            <p style={{ color: "#aab2cc" }}>
              Consulte et gère tes informations personnelles.
            </p>
          </Link>

          {profile?.account_type === "professionnel" && (
            <Link href="/professionnels" style={cardStyle}>
              <div style={{ fontSize: "32px" }}>💼</div>
              <h3>Espace professionnel</h3>
              <p style={{ color: "#aab2cc" }}>
                Découvre les outils dédiés aux professionnels.
              </p>
            </Link>
          )}
        </div>

        <footer
          style={{
            marginTop: "60px",
            textAlign: "center",
            color: "#77809e",
            fontSize: "13px",
          }}
        >
          CODE & PLAY — VOTE. QUIZ. PLAY.
        </footer>
      </div>
    </main>
  );
}

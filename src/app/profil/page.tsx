import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "./actions";

type Props = {
  searchParams: Promise<{
    modifie?: string;
    erreur?: string;
  }>;
};

export default async function ProfilPage({ searchParams }: Props) {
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

  const params = await searchParams;

  const name = profile?.full_name ?? "";

  const accountType =
    profile?.account_type === "professionnel"
      ? "Professionnel"
      : "Particulier";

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
      <div style={{ maxWidth: "800px", margin: "auto" }}>
        <Link href="/mon-espace" style={{ color: "#67e8f9" }}>
          ← Retour à mon espace
        </Link>

        <h1 style={{ fontSize: "34px", marginTop: "35px" }}>
          Mon profil
        </h1>

        <p style={{ color: "#aab2cc", marginBottom: "30px" }}>
          Consulte et modifie tes informations personnelles.
        </p>

        <section style={panel}>
          <h2>Mes informations</h2>

          <p style={{ color: "#aab2cc" }}>
            Adresse e-mail : {user.email}
          </p>

          <p style={{ color: "#aab2cc" }}>
            Type de compte : {accountType}
          </p>

          <p style={{ color: "#aab2cc" }}>
            Inscription :{" "}
            {profile?.created_at
              ? new Date(profile.created_at).toLocaleDateString("fr-FR")
              : "Non disponible"}
          </p>
        </section>

        <section style={{ ...panel, marginTop: "25px" }}>
          <h2>Modifier mon nom</h2>

          {params.modifie === "1" && (
            <p style={{ color: "#86efac" }}>
              Ton profil a bien été mis à jour.
            </p>
          )}

          {params.erreur === "nom" && (
            <p style={{ color: "#fca5a5" }}>
              Le nom est obligatoire et doit contenir au maximum 100 caractères.
            </p>
          )}

          {params.erreur === "enregistrement" && (
            <p style={{ color: "#fca5a5" }}>
              Impossible d'enregistrer les modifications.
            </p>
          )}

          <form action={updateProfile}>
            <label
              htmlFor="full_name"
              style={{ display: "block", marginBottom: "10px" }}
            >
              Nom ou nom de l'organisation
            </label>

            <input
              id="full_name"
              name="full_name"
              type="text"
              defaultValue={name}
              required
              maxLength={100}
              style={{
                width: "100%",
                padding: "13px",
                borderRadius: "10px",
                border: "1px solid #414a6b",
                background: "#0e142b",
                color: "white",
                marginBottom: "20px",
              }}
            />

            <button
              type="submit"
              style={{
                background: "#67e8f9",
                color: "#10152b",
                border: "none",
                borderRadius: "10px",
                padding: "13px 22px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Enregistrer mon profil
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

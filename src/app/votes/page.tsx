
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Vote, Plus, CalendarDays, ArrowRight } from "lucide-react";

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
    <main className="cp-page">
      <div className="cp-page-container">
        <Link href="/" className="cp-back-link">← Retour à l'accueil</Link>

        <header className="cp-page-heading">
          <div>
            <div className="cp-eyebrow"><Vote size={15} /> PARTICIPATION</div>
            <h1>Votes & sondages</h1>
            <p>Exprimez votre choix, participez et découvrez les résultats.</p>
          </div>

          {user && (
            <Link href="/votes/nouveau" className="cp-button cp-button-primary">
              <Plus size={18} />
              Créer un vote
            </Link>
          )}
        </header>

        {params.created === "1" && (
          <div className="cp-alert success">
            Votre vote ou sondage a bien été créé !
          </div>
        )}

        {!user && (
          <div className="cp-panel" style={{ marginBottom: 22 }}>
            <p style={{ margin: 0, color: "#e1dbf2", lineHeight: 1.7 }}>
              Vous pouvez participer aux votes disponibles.
              Pour créer votre propre vote,{" "}
              <Link href="/connexion" style={{ color: "#8fe5ff", fontWeight: 800 }}>
                connectez-vous
              </Link>.
            </p>
          </div>
        )}

        {error && (
          <div className="cp-alert error" role="alert">
            Impossible de charger les votes pour le moment. Veuillez réessayer plus tard.
          </div>
        )}

        {!error && (!polls || polls.length === 0) && (
          <section className="cp-panel cp-empty">
            <div className="cp-empty-icon">🗳️</div>
            <h2>Aucun vote disponible pour le moment</h2>
            <p style={{ color: "#d0c9e8", lineHeight: 1.7 }}>
              Les votes et sondages publiés apparaîtront ici.
            </p>
            {user && (
              <Link href="/votes/nouveau" className="cp-button cp-button-primary">
                <Plus size={17} /> Créer le premier vote
              </Link>
            )}
          </section>
        )}

        <div className="cp-poll-grid">
          {polls?.map((poll) => {
            const options = [...(poll.poll_options ?? [])].sort(
              (a, b) => a.position - b.position
            );

            return (
              <Link
                href={`/votes/${poll.id}`}
                key={poll.id}
                className="cp-poll-card"
              >
                <div className="cp-eyebrow">
                  <Vote size={14} /> VOTE OUVERT
                </div>

                <h2 style={{ marginTop: 17 }}>{poll.title}</h2>

                {poll.description && (
                  <p>{poll.description}</p>
                )}

                <p className="cp-poll-meta">
                  {options.length} choix proposés
                </p>

                <ul style={{
                  color: "#e1dbf2",
                  paddingLeft: 20,
                  lineHeight: 1.8,
                }}>
                  {options.slice(0, 4).map((option) => (
                    <li key={option.id}>{option.label}</li>
                  ))}
                  {options.length > 4 && (
                    <li>Et {options.length - 4} autres choix…</li>
                  )}
                </ul>

                <p style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  color: "#c5bddc",
                  fontSize: 12,
                }}>
                  <CalendarDays size={14} />
                  Créé le {new Date(poll.created_at).toLocaleDateString("fr-FR")}
                </p>

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 18,
                  color: "#9ce8ff",
                  fontWeight: 800,
                  fontSize: 14,
                }}>
                  Participer <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>

        <p style={{ marginTop: 35 }}>
          <Link href="/mon-espace" className="cp-back-link">
            Retour à mon espace personnel
          </Link>
        </p>
      </div>
    </main>
  );
}


import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { submitVote } from "../actions";
import { Vote, CheckCircle2, BarChart3 } from "lucide-react";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    voted?: string;
    error?: string;
  }>;
};

type PollResult = {
  option_id: string;
  label: string;
  votes_count: number;
};

export default async function PollPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const query = await searchParams;

  const supabase = await createClient();

  const { data: poll } = await supabase
    .from("polls")
    .select("id, title, description, status, created_at")
    .eq("id", id)
    .maybeSingle();

  if (!poll) {
    notFound();
  }

  const { data: options } = await supabase
    .from("poll_options")
    .select("id, label, position")
    .eq("poll_id", id)
    .order("position");

  const { data: resultsData } = await supabase.rpc(
    "get_poll_results",
    { p_poll_id: id }
  );

  const results = (resultsData ?? []) as PollResult[];

  const totalVotes = results.reduce(
    (total, result) => total + Number(result.votes_count),
    0
  );

  const isActive = poll.status === "active";

  return (
    <main className="cp-page">
      <div className="cp-page-container narrow">
        <Link href="/votes" className="cp-back-link">
          ← Retour aux votes & sondages
        </Link>

        <section className="cp-panel">
          <div className="cp-eyebrow">
            <Vote size={15} /> CODE & PLAY · VOTE
          </div>

          <h1 style={{
            margin: "20px 0 12px",
            fontFamily: "Outfit, sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            lineHeight: 1.15,
          }}>
            {poll.title}
          </h1>

          {poll.description && (
            <p style={{
              marginBottom: 25,
              color: "#ded8ef",
              lineHeight: 1.7,
              whiteSpace: "pre-wrap",
            }}>
              {poll.description}
            </p>
          )}

          {query.voted === "1" && (
            <div className="cp-alert success">
              <CheckCircle2 size={18} style={{ verticalAlign: "middle", marginRight: 8 }} />
              Votre vote a bien été enregistré !
            </div>
          )}

          {query.error === "already-voted" && (
            <div className="cp-alert warning">
              Vous avez déjà participé à ce vote.
            </div>
          )}

          {query.error === "invalid-option" && (
            <div className="cp-alert error">
              Ce choix n'est pas valide.
            </div>
          )}

          {query.error === "vote-failed" && (
            <div className="cp-alert error">
              Une erreur est survenue. Veuillez réessayer.
            </div>
          )}

          {isActive && options && options.length > 0 ? (
            <form action={submitVote}>
              <input type="hidden" name="poll_id" value={poll.id} />

              <h2 style={{
                margin: "25px 0 15px",
                fontFamily: "Outfit, sans-serif",
                fontSize: 21,
              }}>
                Choisissez votre réponse
              </h2>

              {options.map((option) => (
                <label key={option.id} className="cp-option">
                  <input
                    type="radio"
                    name="option_id"
                    value={option.id}
                    required
                  />
                  <span>{option.label}</span>
                </label>
              ))}

              <button type="submit" className="cp-submit">
                Valider mon vote
              </button>
            </form>
          ) : (
            <div className="cp-alert warning" style={{ marginTop: 25 }}>
              Ce vote n'accepte plus de participations.
            </div>
          )}

          <div className="cp-divider" />

          <h2 style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "Outfit, sans-serif",
            fontSize: 23,
          }}>
            <BarChart3 size={22} /> Résultats
          </h2>

          <p style={{ color: "#c5bddc", fontSize: 14 }}>
            {totalVotes} vote{totalVotes > 1 ? "s" : ""} enregistré
            {totalVotes > 1 ? "s" : ""}
          </p>

          {results.length > 0 ? (
            <div>
              {results.map((result) => {
                const count = Number(result.votes_count);
                const percentage = totalVotes > 0
                  ? Math.round((count / totalVotes) * 100)
                  : 0;

                return (
                  <div key={result.option_id} className="cp-result-row">
                    <div className="cp-result-label">
                      <span>{result.label}</span>
                      <strong>{percentage}% · {count}</strong>
                    </div>

                    <div className="cp-result-track">
                      <div
                        className="cp-result-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ color: "#c5bddc", fontSize: 14 }}>
              Aucun résultat disponible pour le moment.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

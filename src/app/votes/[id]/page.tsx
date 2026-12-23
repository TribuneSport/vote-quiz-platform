import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { submitVote } from "../actions";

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
    <main className="min-h-screen bg-[#10152b] px-5 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/votes"
          className="mb-8 inline-block text-sm text-blue-300 hover:text-white"
        >
          ← Retour aux sondages
        </Link>

        <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl sm:p-9">
          <div className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-300">
            CODE & PLAY · Sondage
          </div>

          <h1 className="mb-4 text-3xl font-bold">
            {poll.title}
          </h1>

          {poll.description && (
            <p className="mb-7 whitespace-pre-wrap text-white/70">
              {poll.description}
            </p>
          )}

          {query.voted === "1" && (
            <div className="mb-6 rounded-xl border border-green-400/30 bg-green-400/10 p-4 text-green-200">
              Votre vote a bien été enregistré !
            </div>
          )}

          {query.error === "already-voted" && (
            <div className="mb-6 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-amber-200">
              Vous avez déjà participé à ce sondage.
            </div>
          )}

          {query.error === "invalid-option" && (
            <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-200">
              Cette réponse n'est pas valide.
            </div>
          )}

          {query.error === "vote-failed" && (
            <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-200">
              Une erreur est survenue. Veuillez réessayer.
            </div>
          )}

          {isActive && options && options.length > 0 ? (
            <form action={submitVote}>
              <input
                type="hidden"
                name="poll_id"
                value={poll.id}
              />

              <h2 className="mb-4 text-lg font-semibold">
                Choisissez votre réponse
              </h2>

              <div className="space-y-3">
                {options.map((option) => (
                  <label
                    key={option.id}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-blue-400 hover:bg-blue-500/10"
                  >
                    <input
                      type="radio"
                      name="option_id"
                      value={option.id}
                      required
                      className="h-5 w-5 accent-blue-500"
                    />

                    <span>{option.label}</span>
                  </label>
                ))}
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold transition hover:bg-blue-500"
              >
                Valider mon vote
              </button>
            </form>
          ) : (
            <p className="rounded-xl bg-white/10 p-4 text-white/70">
              Ce sondage n'accepte plus de votes.
            </p>
          )}

          <div className="my-8 border-t border-white/10" />

          <h2 className="mb-2 text-xl font-bold">
            Résultats
          </h2>

          <p className="mb-5 text-sm text-white/50">
            {totalVotes} vote{totalVotes > 1 ? "s" : ""} enregistré
            {totalVotes > 1 ? "s" : ""}
          </p>

          {results.length > 0 ? (
            <div className="space-y-5">
              {results.map((result) => {
                const count = Number(result.votes_count);
                const percentage =
                  totalVotes > 0
                    ? Math.round((count / totalVotes) * 100)
                    : 0;

                return (
                  <div key={result.option_id}>
                    <div className="mb-2 flex justify-between gap-4 text-sm">
                      <span>{result.label}</span>
                      <span className="font-semibold text-blue-300">
                        {percentage}% · {count}
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-white/50">
              Aucun résultat disponible pour le moment.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}


"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Moon,
  Sun,
  Eye,
  Shield,
  Skull,
  Users,
  Sparkles,
  Heart,
  Crown,
  RotateCcw,
  Check,
  EyeOff,
} from "lucide-react";
import "./loup-garou.css";

type Role = "Loup-Garou" | "Voyante" | "Sorcière" | "Villageois";
type Player = {
  id: number;
  name: string;
  role: Role;
  alive: boolean;
};

type Stage =
  | "setup"
  | "reveal"
  | "wolves"
  | "seer"
  | "witch"
  | "day"
  | "vote"
  | "vote-result"
  | "end";

const roleInfo: Record<Role, { description: string; icon: string }> = {
  "Loup-Garou": {
    description: "Chaque nuit, les loups choisissent une victime.",
    icon: "🐺",
  },
  Voyante: {
    description: "Chaque nuit, vous pouvez découvrir le camp d'un joueur.",
    icon: "🔮",
  },
  Sorcière: {
    description: "Vous possédez une potion de vie et une potion de poison.",
    icon: "🧪",
  },
  Villageois: {
    description: "Le jour, trouvez les loups et éliminez-les par le vote.",
    icon: "🏡",
  },
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getWinner(players: Player[]): "Village" | "Loups" | null {
  const alive = players.filter((player) => player.alive);
  const wolves = alive.filter((player) => player.role === "Loup-Garou").length;
  const villagers = alive.length - wolves;

  if (wolves === 0) return "Village";
  if (wolves >= villagers) return "Loups";
  return null;
}

export default function LoupGarouPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [names, setNames] = useState(
    "Alex\nCamille\nJordan\nLéa\nMaxime\nSarah\nThomas\nEmma"
  );
  const [players, setPlayers] = useState<Player[]>([]);
  const [revealIndex, setRevealIndex] = useState(0);
  const [roleVisible, setRoleVisible] = useState(false);
  const [round, setRound] = useState(1);
  const [wolfTarget, setWolfTarget] = useState<number | null>(null);
  const [seerTarget, setSeerTarget] = useState<number | null>(null);
  const [seerResult, setSeerResult] = useState<string | null>(null);
  const [witchSaved, setWitchSaved] = useState(false);
  const [witchPoisoned, setWitchPoisoned] = useState(false);
  const [poisonTarget, setPoisonTarget] = useState<number | null>(null);
  const [nightDeaths, setNightDeaths] = useState<Player[]>([]);
  const [voteIndex, setVoteIndex] = useState(0);
  const [voteCounts, setVoteCounts] = useState<Record<number, number>>({});
  const [voteOutcome, setVoteOutcome] = useState<string>("");
  const [winner, setWinner] = useState<"Village" | "Loups" | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [error, setError] = useState("");

  const alivePlayers = useMemo(
    () => players.filter((player) => player.alive),
    [players]
  );

  const currentRevealPlayer = players[revealIndex];
  const currentVoter = alivePlayers[voteIndex];
  const livingWitch = alivePlayers.some((p) => p.role === "Sorcière");
  const livingSeer = alivePlayers.some((p) => p.role === "Voyante");

  function createGame() {
    const playerNames = names
      .split(/\n|,/)
      .map((name) => name.trim())
      .filter(Boolean);

    const uniqueNames = playerNames.filter(
      (name, index) =>
        playerNames.findIndex(
          (other) => other.toLowerCase() === name.toLowerCase()
        ) === index
    );

    if (uniqueNames.length < 6) {
      setError("Il faut au minimum 6 joueurs pour commencer.");
      return;
    }
    if (uniqueNames.length > 14) {
      setError("La première version accepte jusqu'à 14 joueurs.");
      return;
    }

    const count = uniqueNames.length;
    const wolfCount = count <= 7 ? 1 : count <= 10 ? 2 : 3;

    const roles: Role[] = [
      ...Array(wolfCount).fill("Loup-Garou"),
      "Voyante",
      ...(count >= 8 ? ["Sorcière" as Role] : []),
    ];

    while (roles.length < count) roles.push("Villageois");

    const shuffledRoles = shuffle(roles);
    const newPlayers = uniqueNames.map((name, index) => ({
      id: index + 1,
      name,
      role: shuffledRoles[index],
      alive: true,
    }));

    setPlayers(newPlayers);
    setRevealIndex(0);
    setRoleVisible(false);
    setRound(1);
    setWolfTarget(null);
    setSeerTarget(null);
    setSeerResult(null);
    setWitchSaved(false);
    setWitchPoisoned(false);
    setPoisonTarget(null);
    setNightDeaths([]);
    setVoteIndex(0);
    setVoteCounts({});
    setVoteOutcome("");
    setWinner(null);
    setHistory(["La partie commence. Les rôles vont être distribués."]);
    setError("");
    setStage("reveal");
  }

  function beginNight() {
    setWolfTarget(null);
    setSeerTarget(null);
    setSeerResult(null);
    setPoisonTarget(null);
    setNightDeaths([]);
    setStage("wolves");
  }

  function continueAfterWolves() {
    if (livingSeer) {
      setStage("seer");
    } else if (livingWitch) {
      setStage("witch");
    } else {
      resolveNight();
    }
  }

  function continueAfterSeer() {
    if (livingWitch) {
      setStage("witch");
    } else {
      resolveNight();
    }
  }

  function resolveNight() {
    const deaths: number[] = [];

    if (wolfTarget !== null && !witchSaved) {
      deaths.push(wolfTarget);
    }
    if (witchPoisoned && poisonTarget !== null) {
      deaths.push(poisonTarget);
    }

    const uniqueDeaths = [...new Set(deaths)];
    const deadPlayers = players.filter(
      (player) => uniqueDeaths.includes(player.id) && player.alive
    );

    const updatedPlayers = players.map((player) =>
      uniqueDeaths.includes(player.id)
        ? { ...player, alive: false }
        : player
    );

    setPlayers(updatedPlayers);
    setNightDeaths(deadPlayers);
    setHistory((previous) => [
      ...previous,
      uniqueDeaths.length
        ? `Nuit ${round} : ${deadPlayers.map((p) => p.name).join(", ")} ont été éliminés.`
        : `Nuit ${round} : personne n'a été éliminé.`,
    ]);

    const result = getWinner(updatedPlayers);
    if (result) {
      setWinner(result);
      setStage("end");
    } else {
      setStage("day");
    }
  }

  function startVote() {
    setVoteIndex(0);
    setVoteCounts({});
    setVoteOutcome("");
    setStage("vote");
  }

  function castVote(targetId: number) {
    const updatedCounts = {
      ...voteCounts,
      [targetId]: (voteCounts[targetId] || 0) + 1,
    };
    setVoteCounts(updatedCounts);

    if (voteIndex + 1 >= alivePlayers.length) {
      const highest = Math.max(...Object.values(updatedCounts));
      const leaders = Object.entries(updatedCounts)
        .filter(([, count]) => count === highest)
        .map(([id]) => Number(id));

      if (leaders.length !== 1) {
        setVoteOutcome("Égalité ! Aucun joueur n'est éliminé.");
        setHistory((previous) => [
          ...previous,
          `Jour ${round} : égalité au vote, personne n'est éliminé.`,
        ]);
        setStage("vote-result");
        return;
      }

      const eliminatedId = leaders[0];
      const eliminated = players.find((p) => p.id === eliminatedId);

      const updatedPlayers = players.map((player) =>
        player.id === eliminatedId ? { ...player, alive: false } : player
      );

      setPlayers(updatedPlayers);
      setVoteOutcome(
        `${eliminated?.name} a été éliminé(e). Son rôle était : ${eliminated?.role}.`
      );
      setHistory((previous) => [
        ...previous,
        `Jour ${round} : ${eliminated?.name} a été éliminé(e) par le vote. Rôle : ${eliminated?.role}.`,
      ]);

      const result = getWinner(updatedPlayers);
      if (result) setWinner(result);
      setStage("vote-result");
    } else {
      setVoteIndex((previous) => previous + 1);
    }
  }

  function nextRound() {
    setRound((previous) => previous + 1);
    setWitchSaved(false);
    setWitchPoisoned(false);
    setPoisonTarget(null);
    beginNight();
  }

  function resetGame() {
    setStage("setup");
    setPlayers([]);
    setWinner(null);
    setHistory([]);
    setError("");
  }

  return (
    <main className="cp-page lg-page">
      <div className="cp-page-container lg-container">
        <Link href="/activites" className="cp-back-link">
          <ArrowLeft size={17} /> Toutes les activités
        </Link>

        <header className="lg-hero">
          <div className="lg-eyebrow">
            <Moon size={15} /> JEU D'AMBIANCE · CODE & PLAY
          </div>
          <h1>
            LOUP-GAROU
            <span>La nuit tombe. À qui faire confiance ?</span>
          </h1>
          <p>
            Les villageois devront démasquer les loups avant qu'il ne soit trop
            tard. Mais attention : certains habitants possèdent des pouvoirs
            secrets.
          </p>
        </header>

        {stage === "setup" && (
          <section className="lg-panel">
            <div className="lg-section-title">
              <Users size={24} />
              <div>
                <h2>Préparer la partie</h2>
                <p>Inscrivez les joueurs présents autour de vous.</p>
              </div>
            </div>

            <label className="lg-label" htmlFor="lg-names">
              Noms des joueurs
            </label>
            <textarea
              id="lg-names"
              className="lg-textarea"
              value={names}
              onChange={(event) => setNames(event.target.value)}
              placeholder={"Un prénom par ligne"}
              rows={8}
            />
            <div className="lg-setup-info">
              <span>6 à 14 joueurs</span>
              <span>Rôles distribués au hasard</span>
              <span>Une seule tablette ou un téléphone</span>
            </div>

            <div className="lg-role-preview">
              <div><span>🐺</span><strong>Loups-Garous</strong><small>Éliminent un joueur chaque nuit</small></div>
              <div><span>🔮</span><strong>Voyante</strong><small>Découvre le camp d'un joueur</small></div>
              <div><span>🧪</span><strong>Sorcière</strong><small>Deux potions à utiliser</small></div>
              <div><span>🏡</span><strong>Villageois</strong><small>Enquêtent et votent le jour</small></div>
            </div>

            {error && <p className="lg-error">{error}</p>}
            <button className="lg-primary" onClick={createGame}>
              <Sparkles size={18} /> Distribuer les rôles
            </button>
            <p className="lg-footnote">
              Les rôles sont secrets. Passez l'appareil à chaque joueur sans
              regarder l'écran des autres.
            </p>
          </section>
        )}

        {stage === "reveal" && currentRevealPlayer && (
          <section className="lg-panel lg-private">
            <div className="lg-step">DISTRIBUTION DES RÔLES · {revealIndex + 1}/{players.length}</div>
            <div className="lg-private-icon"><Eye size={34} /></div>
            <h2>À toi de jouer, {currentRevealPlayer.name}</h2>
            <p className="lg-muted">
              Assure-toi que personne ne regarde l'écran, puis découvre ton rôle.
            </p>

            {!roleVisible ? (
              <button className="lg-primary" onClick={() => setRoleVisible(true)}>
                <Eye size={18} /> Révéler mon rôle
              </button>
            ) : (
              <div className="lg-role-card">
                <span className="lg-role-emoji">{roleInfo[currentRevealPlayer.role].icon}</span>
                <h3>{currentRevealPlayer.role}</h3>
                <p>{roleInfo[currentRevealPlayer.role].description}</p>
                <button
                  className="lg-secondary"
                  onClick={() => {
                    setRoleVisible(false);
                    if (revealIndex + 1 >= players.length) {
                      beginNight();
                    } else {
                      setRevealIndex((previous) => previous + 1);
                    }
                  }}
                >
                  <EyeOff size={17} />
                  Masquer et passer au joueur suivant
                </button>
              </div>
            )}
          </section>
        )}

        {stage === "wolves" && (
          <section className="lg-panel">
            <div className="lg-phase-icon wolf"><Moon size={27} /></div>
            <div className="lg-step">NUIT {round} · TOUR DES LOUPS</div>
            <h2>Les loups se réveillent</h2>
            <p className="lg-muted">
              Les loups peuvent se concerter discrètement. Le porte-parole
              choisit une victime parmi les joueurs encore en vie.
            </p>
            <div className="lg-player-grid">
              {alivePlayers
                .filter((player) => player.role !== "Loup-Garou")
                .map((player) => (
                  <button
                    key={player.id}
                    className={`lg-player-button ${wolfTarget === player.id ? "selected" : ""}`}
                    onClick={() => setWolfTarget(player.id)}
                  >
                    <span>👤</span>{player.name}
                    {wolfTarget === player.id && <Check size={17} />}
                  </button>
                ))}
            </div>
            <button
              className="lg-primary"
              disabled={wolfTarget === null}
              onClick={continueAfterWolves}
            >
              Valider la victime
            </button>
          </section>
        )}

        {stage === "seer" && (
          <section className="lg-panel">
            <div className="lg-phase-icon seer"><Eye size={27} /></div>
            <div className="lg-step">NUIT {round} · VOYANTE</div>
            <h2>La voyante ouvre les yeux</h2>
            <p className="lg-muted">
              Choisis un joueur pour découvrir s'il appartient au camp des loups.
              Cette information est secrète.
            </p>
            {!seerResult ? (
              <>
                <div className="lg-player-grid">
                  {alivePlayers
                    .filter((player) => player.role !== "Voyante")
                    .map((player) => (
                      <button
                        key={player.id}
                        className={`lg-player-button ${seerTarget === player.id ? "selected" : ""}`}
                        onClick={() => setSeerTarget(player.id)}
                      >
                        <span>🔮</span>{player.name}
                      </button>
                    ))}
                </div>
                <button
                  className="lg-primary"
                  disabled={seerTarget === null}
                  onClick={() => {
                    const target = players.find((p) => p.id === seerTarget);
                    setSeerResult(
                      target?.role === "Loup-Garou"
                        ? `${target.name} est un Loup-Garou.`
                        : `${target?.name} ne fait pas partie des loups.`
                    );
                  }}
                >
                  Découvrir son camp
                </button>
              </>
            ) : (
              <div className="lg-secret-result">
                <Eye size={25} />
                <strong>{seerResult}</strong>
                <p>Ne révèle pas cette information aux autres joueurs.</p>
                <button className="lg-primary" onClick={continueAfterSeer}>
                  Masquer et continuer
                </button>
              </div>
            )}
          </section>
        )}

        {stage === "witch" && (
          <section className="lg-panel">
            <div className="lg-phase-icon witch"><Heart size={27} /></div>
            <div className="lg-step">NUIT {round} · SORCIÈRE</div>
            <h2>La sorcière se réveille</h2>
            <p className="lg-muted">
              La victime désignée par les loups est :
              <strong className="lg-victim-name">
                {players.find((p) => p.id === wolfTarget)?.name ?? "Personne"}
              </strong>
              Choisis secrètement comment utiliser tes potions.
            </p>

            <div className="lg-potions">
              <div className={witchSaved ? "used" : ""}>
                <span>💚</span>
                <strong>Potion de vie</strong>
                <small>{witchSaved ? "Utilisée" : "Permet de sauver la victime des loups"}</small>
                <button
                  className="lg-secondary"
                  disabled={witchSaved || wolfTarget === null}
                  onClick={() => setWitchSaved(true)}
                >
                  {witchSaved ? "Potion utilisée" : "Sauver la victime"}
                </button>
              </div>
              <div className={witchPoisoned ? "used" : ""}>
                <span>☠️</span>
                <strong>Potion de poison</strong>
                <small>{witchPoisoned ? "Utilisée" : "Élimine un joueur de ton choix"}</small>
                <select
                  className="lg-select"
                  value={poisonTarget ?? ""}
                  disabled={witchPoisoned}
                  onChange={(event) =>
                    setPoisonTarget(event.target.value ? Number(event.target.value) : null)
                  }
                >
                  <option value="">Choisir une cible</option>
                  {alivePlayers
                    .filter((player) => player.role !== "Sorcière")
                    .map((player) => (
                      <option key={player.id} value={player.id}>{player.name}</option>
                    ))}
                </select>
                <button
                  className="lg-secondary"
                  disabled={witchPoisoned || poisonTarget === null}
                  onClick={() => setWitchPoisoned(true)}
                >
                  Utiliser le poison
                </button>
              </div>
            </div>
            <button className="lg-primary" onClick={resolveNight}>
              Terminer la nuit
            </button>
          </section>
        )}

        {stage === "day" && (
          <section className="lg-panel">
            <div className="lg-phase-icon day"><Sun size={27} /></div>
            <div className="lg-step">JOUR {round}</div>
            <h2>Le village se réveille</h2>
            {nightDeaths.length === 0 ? (
              <div className="lg-announcement safe">
                <Shield size={25} />
                <strong>Personne n'a été éliminé cette nuit.</strong>
              </div>
            ) : (
              <div className="lg-announcement danger">
                <Skull size={25} />
                <div>
                  <strong>La nuit a fait des victimes</strong>
                  {nightDeaths.map((player) => (
                    <p key={player.id}>
                      {player.name} était {player.role}.
                    </p>
                  ))}
                </div>
              </div>
            )}
            <h3 className="lg-subtitle">Joueurs encore en vie</h3>
            <div className="lg-alive-list">
              {alivePlayers.map((player) => (
                <span key={player.id}>{player.name}</span>
              ))}
            </div>
            <p className="lg-muted">
              Discutez ensemble et tentez de démasquer les loups. Chaque joueur
              encore en vie pourra ensuite voter.
            </p>
            <button className="lg-primary" onClick={startVote}>
              <Users size={18} /> Passer au vote du village
            </button>
          </section>
        )}

        {stage === "vote" && currentVoter && (
          <section className="lg-panel">
            <div className="lg-phase-icon vote"><Users size={27} /></div>
            <div className="lg-step">VOTE DU VILLAGE · {voteIndex + 1}/{alivePlayers.length}</div>
            <h2>Au tour de {currentVoter.name}</h2>
            <p className="lg-muted">
              Passe l'appareil à ce joueur. Il choisit secrètement la personne
              qu'il souhaite éliminer.
            </p>
            <div className="lg-player-grid">
              {alivePlayers
                .filter((player) => player.id !== currentVoter.id)
                .map((player) => (
                  <button
                    key={player.id}
                    className="lg-player-button"
                    onClick={() => castVote(player.id)}
                  >
                    <span>🗳️</span>{player.name}
                  </button>
                ))}
            </div>
            <p className="lg-footnote">
              Les votes sont comptabilisés sans être affichés avant la fin du tour.
            </p>
          </section>
        )}

        {stage === "vote-result" && (
          <section className="lg-panel">
            <div className="lg-phase-icon vote"><Users size={27} /></div>
            <div className="lg-step">RÉSULTAT DU VOTE · JOUR {round}</div>
            <h2>Le village a parlé</h2>
            <div className="lg-announcement">
              <Skull size={25} />
              <strong>{voteOutcome}</strong>
            </div>
            {winner ? (
              <button className="lg-primary" onClick={() => setStage("end")}>
                Voir le résultat de la partie
              </button>
            ) : (
              <button className="lg-primary" onClick={nextRound}>
                <Moon size={18} /> La nuit tombe à nouveau
              </button>
            )}
          </section>
        )}

        {stage === "end" && (
          <section className="lg-panel lg-end">
            <div className="lg-end-crown"><Crown size={38} /></div>
            <div className="lg-step">FIN DE LA PARTIE</div>
            <h2>{winner === "Village" ? "Le village est sauvé !" : "Les loups ont gagné !"}</h2>
            <p className="lg-muted">
              {winner === "Village"
                ? "Tous les loups ont été démasqués. Le village peut retrouver la paix."
                : "Les loups sont désormais aussi nombreux ou plus nombreux que les autres habitants."}
            </p>
            <div className="lg-final-roles">
              {players.map((player) => (
                <div key={player.id} className={!player.alive ? "dead" : ""}>
                  <span>{roleInfo[player.role].icon}</span>
                  <strong>{player.name}</strong>
                  <small>{player.role}</small>
                  <em>{player.alive ? "En vie" : "Éliminé(e)"}</em>
                </div>
              ))}
            </div>
            <h3 className="lg-subtitle">Déroulement de la partie</h3>
            <div className="lg-history">
              {history.map((item, index) => <p key={index}>{item}</p>)}
            </div>
            <button className="lg-primary" onClick={resetGame}>
              <RotateCcw size={18} /> Nouvelle partie
            </button>
          </section>
        )}

        {stage !== "setup" && stage !== "end" && (
          <div className="lg-status-bar">
            <span><Users size={15} /> {alivePlayers.length} joueurs en vie</span>
            <span><Moon size={15} /> Manche {round}</span>
            <button onClick={resetGame}>Abandonner la partie</button>
          </div>
        )}

        <footer className="lg-footer">
          <Shield size={16} />
          Les rôles sont gardés secrets pendant la partie. Les récompenses et
          points virtuels seront ajoutés dans une prochaine version.
        </footer>
      </div>
    </main>
  );
}

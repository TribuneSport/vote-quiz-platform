
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Dices,
  CircleHelp,
  RotateCw,
  Trophy,
  Users,
  Gamepad2,
  Sparkles,
} from "lucide-react";

type Game = "roulette" | "dice" | "coin" | "rps";

const games = [
  { id: "roulette" as Game, name: "Roue de la fortune", description: "Tirez un gagnant au hasard.", icon: RotateCw },
  { id: "dice" as Game, name: "Lancer de dés", description: "Lancez un ou deux dés.", icon: Dices },
  { id: "coin" as Game, name: "Pile ou face", description: "Laissez le hasard décider.", icon: CircleHelp },
  { id: "rps" as Game, name: "Pierre, feuille, ciseaux", description: "Défiez l'ordinateur.", icon: Gamepad2 },
];

export default function JeuxPage() {
  const [game, setGame] = useState<Game>("roulette");
  const [names, setNames] = useState("");
  const [winner, setWinner] = useState("");
  const [diceCount, setDiceCount] = useState(1);
  const [dice, setDice] = useState<number[]>([]);
  const [coin, setCoin] = useState("");
  const [choice, setChoice] = useState("");
  const [computer, setComputer] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function chooseGame(next: Game) {
    setGame(next);
    setWinner("");
    setDice([]);
    setCoin("");
    setChoice("");
    setComputer("");
    setMessage("");
  }

  function drawWinner() {
    const participants = names
      .split(/[\n,;]+/)
      .map((name) => name.trim())
      .filter(Boolean);

    if (participants.length < 2) {
      setWinner("Ajoutez au moins deux participants.");
      return;
    }

    setLoading(true);
    setWinner("");

    window.setTimeout(() => {
      const index = Math.floor(Math.random() * participants.length);
      setWinner(participants[index]);
      setLoading(false);
    }, 900);
  }

  function rollDice() {
    setLoading(true);
    setDice([]);

    window.setTimeout(() => {
      const results = Array.from(
        { length: diceCount },
        () => Math.floor(Math.random() * 6) + 1
      );

      setDice(results);
      setLoading(false);
    }, 500);
  }

  function tossCoin() {
    setLoading(true);
    setCoin("");

    window.setTimeout(() => {
      setCoin(Math.random() < 0.5 ? "Pile" : "Face");
      setLoading(false);
    }, 650);
  }

  function playRps(playerChoice: string) {
    const choices = ["Pierre", "Feuille", "Ciseaux"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    setChoice(playerChoice);
    setComputer(computerChoice);

    if (playerChoice === computerChoice) {
      setMessage("Égalité !");
    } else if (
      (playerChoice === "Pierre" && computerChoice === "Ciseaux") ||
      (playerChoice === "Feuille" && computerChoice === "Pierre") ||
      (playerChoice === "Ciseaux" && computerChoice === "Feuille")
    ) {
      setMessage("Bravo, vous avez gagné !");
    } else {
      setMessage("L'ordinateur remporte cette manche.");
    }
  }

  return (
    <main className="cp-page">
      <div className="cp-page-container">
        <Link href="/activites" className="cp-back-link">
          <ArrowLeft size={17} /> Retour aux activités
        </Link>

        <header className="cp-page-heading">
          <div>
            <div className="cp-eyebrow">
              <Sparkles size={15} /> ESPACE DE JEU
            </div>
            <h1>À vous de jouer !</h1>
            <p>
              Des petits jeux pour animer vos soirées, vos événements
              et partager de bons moments.
            </p>
          </div>
        </header>

        <div className="cp-game-grid">
          {games.map((item) => {
            const Icon = item.icon;
            const active = game === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseGame(item.id)}
                className={`cp-game-card ${active ? "active" : ""}`}
                aria-pressed={active}
              >
                <span className="cp-game-icon">
                  <Icon size={25} />
                </span>
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </button>
            );
          })}
        </div>

        <section className="cp-panel cp-game-stage">
          {game === "roulette" && (
            <>
              <div className="cp-game-heading">
                <RotateCw size={27} />
                <div>
                  <h2>Roue de la fortune</h2>
                  <p>Ajoutez les noms des participants pour tirer un gagnant.</p>
                </div>
              </div>

              <label className="cp-game-label" htmlFor="participants">
                Participants
              </label>
              <textarea
                id="participants"
                className="cp-textarea"
                rows={6}
                value={names}
                onChange={(event) => setNames(event.target.value)}
                placeholder={"Julie\nThomas\nCamille\nAlexandre"}
              />

              <p className="cp-help">
                Un nom par ligne. Vous pouvez aussi séparer les noms par des virgules.
              </p>

              <button
                className="cp-submit"
                type="button"
                onClick={drawWinner}
                disabled={loading}
              >
                {loading ? "Tirage en cours..." : "Lancer le tirage"}
              </button>

              {winner && (
                <div className="cp-game-result">
                  <Trophy size={30} />
                  <span>{winner.includes("participants") ? "Attention" : "Le gagnant est"}</span>
                  <strong>{winner}</strong>
                </div>
              )}
            </>
          )}

          {game === "dice" && (
            <>
              <div className="cp-game-heading">
                <Dices size={27} />
                <div>
                  <h2>Lancer de dés</h2>
                  <p>Choisissez le nombre de dés à lancer.</p>
                </div>
              </div>

              <div className="cp-dice-choice">
                <button
                  type="button"
                  className={diceCount === 1 ? "selected" : ""}
                  onClick={() => setDiceCount(1)}
                >
                  1 dé
                </button>
                <button
                  type="button"
                  className={diceCount === 2 ? "selected" : ""}
                  onClick={() => setDiceCount(2)}
                >
                  2 dés
                </button>
              </div>

              <div className="cp-dice-results">
                {loading ? (
                  <span className="cp-game-placeholder">🎲</span>
                ) : dice.length ? (
                  dice.map((value, index) => (
                    <div className="cp-die" key={index}>{value}</div>
                  ))
                ) : (
                  <span className="cp-game-placeholder">🎲</span>
                )}
              </div>

              {dice.length > 0 && (
                <p className="cp-game-total">
                  Total : <strong>{dice.reduce((a, b) => a + b, 0)}</strong>
                </p>
              )}

              <button
                className="cp-submit"
                type="button"
                onClick={rollDice}
                disabled={loading}
              >
                {loading ? "Lancement..." : "Lancer les dés"}
              </button>
            </>
          )}

          {game === "coin" && (
            <>
              <div className="cp-game-heading">
                <CircleHelp size={27} />
                <div>
                  <h2>Pile ou face</h2>
                  <p>Un tirage rapide pour départager les participants.</p>
                </div>
              </div>

              <div className={`cp-coin ${loading ? "flipping" : ""}`}>
                {coin ? (coin === "Pile" ? "P" : "F") : "?"}
              </div>

              {coin && (
                <div className="cp-game-result">
                  <span>Le résultat est</span>
                  <strong>{coin} !</strong>
                </div>
              )}

              <button
                className="cp-submit"
                type="button"
                onClick={tossCoin}
                disabled={loading}
              >
                {loading ? "Lancement..." : "Lancer la pièce"}
              </button>
            </>
          )}

          {game === "rps" && (
            <>
              <div className="cp-game-heading">
                <Gamepad2 size={27} />
                <div>
                  <h2>Pierre, feuille, ciseaux</h2>
                  <p>Choisissez votre coup et affrontez l'ordinateur.</p>
                </div>
              </div>

              <div className="cp-rps-choices">
                {[
                  { name: "Pierre", emoji: "✊" },
                  { name: "Feuille", emoji: "✋" },
                  { name: "Ciseaux", emoji: "✌️" },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={`cp-rps-button ${choice === item.name ? "selected" : ""}`}
                    onClick={() => playRps(item.name)}
                  >
                    <span>{item.emoji}</span>
                    <strong>{item.name}</strong>
                  </button>
                ))}
              </div>

              {message && (
                <div className="cp-game-result">
                  <span>Vous : {choice} · Ordinateur : {computer}</span>
                  <strong>{message}</strong>
                </div>
              )}
            </>
          )}
        </section>

        <div className="cp-game-note">
          <Users size={18} />
          <p>
            Ces jeux sont accessibles sans compte. D'autres jeux et animations
            seront ajoutés progressivement.
          </p>
        </div>
      </div>
    </main>
  );
}

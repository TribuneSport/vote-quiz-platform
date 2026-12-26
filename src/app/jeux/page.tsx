
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft, Dices, CircleHelp, RotateCw, Trophy,
  Users, Gamepad2, Sparkles, Star, Crown, Zap
} from "lucide-react";

type Game = "roulette" | "dice" | "coin" | "rps";

const games = [
  { id: "roulette" as Game, name: "Roue de la fortune", description: "Faites tourner la roue et gagnez !", icon: RotateCw },
  { id: "dice" as Game, name: "Lancer de dés", description: "Lancez les dés et cumulez les points.", icon: Dices },
  { id: "coin" as Game, name: "Pile ou face", description: "Choisissez votre côté et tentez votre chance.", icon: CircleHelp },
  { id: "rps" as Game, name: "Pierre, feuille, ciseaux", description: "Défiez l'ordinateur.", icon: Gamepad2 },
];

const wheelColors = [
  "#8155e8", "#18a9c5", "#e65b9b", "#e5a83b",
  "#5c75df", "#26a879", "#bd5ad8", "#df704c",
  "#397fc7", "#c65c7e", "#6a9c43", "#9560bd",
];

const rpsChoices = [
  { name: "Pierre", emoji: "✊" },
  { name: "Feuille", emoji: "✋" },
  { name: "Ciseaux", emoji: "✌️" },
];

function getParticipants(value: string) {
  return value.split(/[\n,;]+/).map((name) => name.trim()).filter(Boolean);
}

export default function JeuxPage() {
  const [game, setGame] = useState<Game>("roulette");

  // Récompenses de la session
  const [xp, setXp] = useState(0);
  const [wins, setWins] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastGain, setLastGain] = useState(0);

  // Roue
  const [names, setNames] = useState("");
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelWinner, setWheelWinner] = useState("");
  const [wheelError, setWheelError] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});

  // Dés
  const [diceValue, setDiceValue] = useState(0);
  const [diceRolling, setDiceRolling] = useState(false);

  // Pile ou face
  const [coinSide, setCoinSide] = useState("");
  const [coinResult, setCoinResult] = useState("");
  const [coinFlipping, setCoinFlipping] = useState(false);

  // Pierre feuille ciseaux
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [countdown, setCountdown] = useState("");
  const [rpsMessage, setRpsMessage] = useState("");
  const [rpsPlaying, setRpsPlaying] = useState(false);

  const participants = getParticipants(names).slice(0, 12);
  const wheelEntries = participants.length
    ? participants
    : ["Julie", "Thomas", "Camille", "Alex"];

  const segmentAngle = 360 / wheelEntries.length;

  const wheelGradient = `conic-gradient(from -90deg, ${wheelEntries
    .map((_, index) =>
      `${wheelColors[index % wheelColors.length]} ${index * segmentAngle}deg ${(index + 1) * segmentAngle}deg`
    )
    .join(", ")})`;

  function awardPoints(amount: number, won = false) {
    setXp((current) => current + amount);
    setLastGain(amount);
    if (won) {
      setWins((current) => current + 1);
      setStreak((current) => current + 1);
    } else {
      setStreak(0);
    }
  }

  function chooseGame(next: Game) {
    setGame(next);
    setWheelWinner("");
    setWheelError("");
    setDiceValue(0);
    setCoinResult("");
    setCoinSide("");
    setPlayerChoice("");
    setComputerChoice("");
    setCountdown("");
    setRpsMessage("");
    setLastGain(0);
  }

  function spinWheel() {
    if (wheelSpinning) return;

    if (participants.length < 2) {
      setWheelError("Ajoutez au moins deux participants.");
      return;
    }

    if (getParticipants(names).length > 12) {
      setWheelError("La roue accepte jusqu'à 12 participants pour garder des cases lisibles.");
      return;
    }

    setWheelError("");
    setWheelWinner("");
    setWheelSpinning(true);

    const winnerIndex = Math.floor(Math.random() * wheelEntries.length);
    const targetAngle = 360 - ((winnerIndex + 0.5) * segmentAngle);
    const currentAngle = ((wheelRotation % 360) + 360) % 360;
    const adjustment = (targetAngle - currentAngle + 360) % 360;
    const finalRotation = wheelRotation + 360 * 7 + adjustment;

    setWheelRotation(finalRotation);

    window.setTimeout(() => {
      const winner = wheelEntries[winnerIndex];
      setWheelWinner(winner);
      setScores((current) => ({
        ...current,
        [winner]: (current[winner] || 0) + 50,
      }));
      setWheelSpinning(false);
      setLastGain(50);
    }, 5400);
  }

  function rollDice() {
    if (diceRolling) return;
    setDiceRolling(true);
    setDiceValue(0);

    const result = Math.floor(Math.random() * 6) + 1;

    window.setTimeout(() => {
      setDiceValue(result);
      setDiceRolling(false);
      awardPoints(result);
    }, 1150);
  }

  function tossCoin() {
    if (!coinSide || coinFlipping) return;

    setCoinFlipping(true);
    setCoinResult("");

    const result = Math.random() < 0.5 ? "Pile" : "Face";

    window.setTimeout(() => {
      setCoinResult(result);
      setCoinFlipping(false);

      if (result === coinSide) {
        awardPoints(10, true);
      } else {
        awardPoints(0, false);
      }
    }, 1800);
  }

  function playRps(selected: string) {
    if (rpsPlaying) return;

    setRpsPlaying(true);
    setPlayerChoice(selected);
    setComputerChoice("");
    setRpsMessage("");
    setCountdown("3");

    window.setTimeout(() => setCountdown("2"), 650);
    window.setTimeout(() => setCountdown("1"), 1300);

    window.setTimeout(() => {
      const choices = ["Pierre", "Feuille", "Ciseaux"];
      const computer = choices[Math.floor(Math.random() * 3)];

      setComputerChoice(computer);
      setCountdown("");
      
      if (selected === computer) {
        setRpsMessage("Égalité !");
        awardPoints(3);
      } else if (
        (selected === "Pierre" && computer === "Ciseaux") ||
        (selected === "Feuille" && computer === "Pierre") ||
        (selected === "Ciseaux" && computer === "Feuille")
      ) {
        setRpsMessage("VICTOIRE !");
        awardPoints(10, true);
      } else {
        setRpsMessage("L'ordinateur remporte cette manche.");
        awardPoints(0, false);
      }

      setRpsPlaying(false);
    }, 2050);
  }

  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <main className="cp-page cp-arcade-page">
      <div className="cp-page-container">
        <Link href="/activites" className="cp-back-link">
          <ArrowLeft size={17} /> Retour aux activités
        </Link>

        <header className="cp-arcade-header">
          <div>
            <div className="cp-eyebrow">
              <Sparkles size={15} /> CODE & PLAY ARCADE
            </div>
            <h1>Place au jeu !</h1>
            <p>Jouez, relevez des défis et remportez des points.</p>
          </div>
          <div className="cp-arcade-level">
            <Crown size={24} />
            <span>JOUEUR</span>
            <strong>{xp} XP</strong>
          </div>
        </header>

        <section className="cp-arcade-stats">
          <div>
            <span><Zap size={16} /> POINTS GAGNÉS</span>
            <strong>{xp}</strong>
          </div>
          <div>
            <span><Trophy size={16} /> VICTOIRES</span>
            <strong>{wins}</strong>
          </div>
          <div>
            <span><Star size={16} /> SÉRIE ACTUELLE</span>
            <strong>{streak}</strong>
          </div>
        </section>

        <div className="cp-arcade-games">
          {games.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseGame(item.id)}
                className={`cp-arcade-game ${game === item.id ? "active" : ""}`}
                aria-pressed={game === item.id}
              >
                <span className="cp-arcade-game-icon"><Icon size={24} /></span>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </button>
            );
          })}
        </div>

        <section className="cp-arcade-stage">
          {game === "roulette" && (
            <div className="cp-arcade-content">
              <div className="cp-arcade-title">
                <span className="cp-arcade-title-icon"><RotateCw size={25} /></span>
                <div>
                  <h2>Roue de la fortune</h2>
                  <p>Qui remportera les 50 points ? Le hasard va décider.</p>
                </div>
              </div>

              <div className="cp-wheel-layout">
                <div className="cp-wheel-area">
                  <div className="cp-wheel-pointer" />
                  <div className="cp-wheel-frame">
                    <div
                      className="cp-wheel"
                      style={{
                        background: wheelGradient,
                        transform: `rotate(${wheelRotation}deg)`,
                        transition: wheelSpinning
                          ? "transform 5.2s cubic-bezier(.12,.78,.08,1)"
                          : "none",
                      }}
                    >
                      {wheelEntries.map((name, index) => {
                        const angle = (index + 0.5) * segmentAngle;
                        return (
                          <span
                            className="cp-wheel-label"
                            key={`${name}-${index}`}
                            style={{
                              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-118px) rotate(${-angle}deg)`,
                            }}
                          >
                            {name.length > 13 ? `${name.slice(0, 12)}…` : name}
                          </span>
                        );
                      })}
                      <div className="cp-wheel-center"><Star size={24} fill="currentColor" /></div>
                    </div>
                  </div>
                  <span className="cp-wheel-caption">QUE LA CHANCE SOIT AVEC VOUS</span>
                </div>

                <div className="cp-wheel-controls">
                  <label htmlFor="participants">Liste des participants</label>
                  <textarea
                    id="participants"
                    className="cp-textarea"
                    rows={7}
                    value={names}
                    onChange={(event) => {
                      setNames(event.target.value);
                      setWheelWinner("");
                      setWheelError("");
                    }}
                    placeholder={"Julie\nThomas\nCamille\nAlexandre"}
                    disabled={wheelSpinning}
                  />
                  <p className="cp-help">
                    2 à 12 participants. Un nom par ligne ou séparé par une virgule.
                  </p>
                  {wheelError && <p className="cp-arcade-error">{wheelError}</p>}
                  <button
                    className="cp-arcade-action"
                    type="button"
                    onClick={spinWheel}
                    disabled={wheelSpinning}
                  >
                    <RotateCw size={19} className={wheelSpinning ? "cp-icon-spin" : ""} />
                    {wheelSpinning ? "LA ROUE TOURNE..." : "LANCER LA ROUE"}
                  </button>
                  <div className="cp-reward-hint"><Trophy size={18} /> Récompense : <strong>50 points</strong></div>
                </div>
              </div>

              {wheelWinner && (
                <div className="cp-victory-banner">
                  <div className="cp-victory-crown"><Crown size={32} /></div>
                  <div>
                    <span>LE GRAND GAGNANT</span>
                    <strong>{wheelWinner}</strong>
                    <small>+50 points remportés !</small>
                  </div>
                  <div className="cp-victory-points">+50</div>
                  <div className="cp-confetti" aria-hidden="true">🎉 ✨ 🎊 ⭐ 🎉</div>
                </div>
              )}

              {sortedScores.length > 0 && (
                <div className="cp-scoreboard">
                  <h3><Trophy size={19} /> Classement de la session</h3>
                  {sortedScores.map(([name, score], index) => (
                    <div className="cp-score-row" key={name}>
                      <span className="cp-score-rank">{index + 1}</span>
                      <strong>{name}</strong>
                      <span>{score} points</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {game === "dice" && (
            <div className="cp-arcade-content cp-centered-game">
              <div className="cp-arcade-title">
                <span className="cp-arcade-title-icon"><Dices size={25} /></span>
                <div>
                  <h2>Lancer de dés</h2>
                  <p>Lancez le dé et marquez autant de points que son résultat.</p>
                </div>
              </div>

              <div className="cp-dice-arena">
                <div
  className={`cp-dice-cube ${diceRolling ? "rolling" : ""}`}
  style={{
    transform: ({
      1: "rotateX(0deg) rotateY(0deg)",
      2: "rotateX(0deg) rotateY(-90deg)",
      3: "rotateX(-90deg) rotateY(0deg)",
      4: "rotateX(90deg) rotateY(0deg)",
      5: "rotateX(0deg) rotateY(90deg)",
      6: "rotateX(0deg) rotateY(180deg)",
    } as Record<number, string>)[diceValue] || "rotateX(0deg) rotateY(0deg)"
  }}

                  <div className="cp-dice-face front">1</div>
                  <div className="cp-dice-face back">6</div>
                  <div className="cp-dice-face right">2</div>
                  <div className="cp-dice-face left">5</div>
                  <div className="cp-dice-face top">3</div>
                  <div className="cp-dice-face bottom">4</div>
                </div>
              </div>

              <div className="cp-dice-result">
                {diceRolling ? "LE DÉ ROULE..." : diceValue ? `VOUS AVEZ OBTENU ${diceValue} !` : "PRÊT À LANCER ?"}
              </div>

              {diceValue > 0 && !diceRolling && (
                <div className="cp-gain-pop">+{diceValue} POINTS</div>
              )}

              <button className="cp-arcade-action cp-action-centered" onClick={rollDice} disabled={diceRolling}>
                <Dices size={20} /> {diceRolling ? "LANCEMENT..." : "LANCER LE DÉ"}
              </button>
            </div>
          )}

          {game === "coin" && (
            <div className="cp-arcade-content cp-centered-game">
              <div className="cp-arcade-title">
                <span className="cp-arcade-title-icon"><CircleHelp size={25} /></span>
                <div>
                  <h2>Pile ou face</h2>
                  <p>Choisissez votre prédiction avant de lancer la pièce.</p>
                </div>
              </div>

              <div className="cp-coin-choices">
                {["Pile", "Face"].map((side) => (
                  <button
                    type="button"
                    key={side}
                    className={`cp-coin-choice ${coinSide === side ? "selected" : ""}`}
                    onClick={() => {
                      setCoinSide(side);
                      setCoinResult("");
                    }}
                    disabled={coinFlipping}
                  >
                    <span>{side === "Pile" ? "P" : "F"}</span>
                    <strong>{side}</strong>
                  </button>
                ))}
              </div>

              <div className="cp-coin-stage">
                <div className={`cp-premium-coin ${coinFlipping ? "flipping" : ""} ${coinResult === "Face" ? "face-result" : ""}`}>
                  <div className="cp-coin-side cp-coin-front"><span>P</span><small>PILE</small></div>
                  <div className="cp-coin-side cp-coin-back"><span>F</span><small>FACE</small></div>
                </div>
              </div>

              {coinResult && (
                <div className={`cp-coin-outcome ${coinResult === coinSide ? "won" : "lost"}`}>
                  <strong>{coinResult === coinSide ? "BRAVO, VOUS AVEZ GAGNÉ !" : "DOMMAGE, ESSAYEZ ENCORE !"}</strong>
                  <span>Résultat : {coinResult} · {coinResult === coinSide ? "+10 points" : "0 point"}</span>
                </div>
              )}

              <button className="cp-arcade-action cp-action-centered" onClick={tossCoin} disabled={!coinSide || coinFlipping}>
                <Zap size={20} /> {coinFlipping ? "LA PIÈCE TOURNE..." : "LANCER LA PIÈCE"}
              </button>
            </div>
          )}

          {game === "rps" && (
            <div className="cp-arcade-content cp-centered-game">
              <div className="cp-arcade-title">
                <span className="cp-arcade-title-icon"><Gamepad2 size={25} /></span>
                <div>
                  <h2>Pierre, feuille, ciseaux</h2>
                  <p>Choisissez votre coup. L'ordinateur garde son choix secret.</p>
                </div>
              </div>

              <div className="cp-rps-battle">
                <div className="cp-rps-player">
                  <span>VOUS</span>
                  <div className={`cp-rps-hand ${rpsPlaying ? "anticipation" : ""}`}>
                    {rpsPlaying ? "✊" : playerChoice ? rpsChoices.find((item) => item.name === playerChoice)?.emoji : "❔"}
                  </div>
                  <strong>{rpsPlaying ? "En attente..." : playerChoice || "Votre choix"}</strong>
                </div>

                <div className="cp-rps-versus">VS</div>

                <div className="cp-rps-player">
                  <span>ORDINATEUR</span>
                  <div className={`cp-rps-hand ${rpsPlaying ? "anticipation" : ""}`}>
                    {rpsPlaying ? "❔" : computerChoice ? rpsChoices.find((item) => item.name === computerChoice)?.emoji : "❔"}
                  </div>
                  <strong>{rpsPlaying ? "Choix secret" : computerChoice || "Adversaire"}</strong>
                </div>
              </div>

              {countdown && <div className="cp-rps-countdown">{countdown}</div>}

              {rpsMessage && (
                <div className={`cp-rps-outcome ${rpsMessage === "VICTOIRE !" ? "won" : ""}`}>
                  <Trophy size={26} />
                  <strong>{rpsMessage}</strong>
                  <span>{rpsMessage === "VICTOIRE !" ? "+10 points" : rpsMessage === "Égalité !" ? "+3 points" : "La prochaine sera la bonne !"}</span>
                </div>
              )}

              <p className="cp-rps-instruction">FAITES VOTRE CHOIX</p>
              <div className="cp-rps-choices">
                {rpsChoices.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className="cp-rps-button"
                    onClick={() => playRps(item.name)}
                    disabled={rpsPlaying}
                  >
                    <span>{item.emoji}</span>
                    <strong>{item.name}</strong>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="cp-arcade-footer">
          <Trophy size={19} />
          <span>Vos points et victoires sont comptabilisés pendant cette session de jeu.</span>
        </div>
      </div>
    </main>
  );
}

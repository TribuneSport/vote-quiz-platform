
"use client";

import Link from "next/link";
import {
  Gamepad2,
  Trophy,
  ChartNoAxesColumnIncreasing,
  Brain,
  Users,
  Clapperboard,
  Sparkles,
  Play,
  ArrowRight,
  Zap,
  ShieldCheck,
  PartyPopper,
  Crown,
  Vote,
} from "lucide-react";

const activities = [
  {
    title: "Votes & sondages",
    description: "Posez une question, recueillez les votes et consultez les résultats.",
    icon: Vote,
    color: "#ff83c5",
    glow: "#ff83c52c",
    href: "/votes",
    active: true,
  },
  {
    title: "Quiz",
    description: "Défiez vos amis et testez vos connaissances.",
    icon: Brain,
    color: "#55dcff",
    glow: "#55dcff2b",
  },
  {
    title: "Jeux",
    description: "Des jeux pour rire, réfléchir et s'amuser ensemble.",
    icon: Gamepad2,
    color: "#b58aff",
    glow: "#9b72ff30",
  },
  {
    title: "Loup-Garou",
    description: "Incarnez un rôle et tentez de démasquer les autres.",
    icon: Users,
    color: "#ffad75",
    glow: "#ffad552b",
  },
  {
    title: "Concours",
    description: "Organisez des compétitions et faites voter votre public.",
    icon: Trophy,
    color: "#ffdc83",
    glow: "#ffd45a2b",
  },
  {
    title: "Blind tests",
    description: "Reconnaissez les musiques et défiez vos proches.",
    icon: Clapperboard,
    color: "#75eac0",
    glow: "#5df0bb2b",
  },
  {
    title: "Animations",
    description: "Dynamisez vos événements et vos soirées.",
    icon: PartyPopper,
    color: "#ff9ac8",
    glow: "#ff75a82b",
  },
  {
    title: "Défis",
    description: "Créez des challenges et faites participer tout le monde.",
    icon: Zap,
    color: "#91b8ff",
    glow: "#70a5ff2b",
  },
];

export default function HomePage() {
  return (
    <main className="cp-shell">
      <header className="cp-header">
        <div className="cp-container cp-nav">
          <Link href="/" className="cp-logo">
            <span className="cp-logo-icon"><Gamepad2 size={25} /></span>
            <span>CODE <span>&</span> PLAY</span>
          </Link>

          <nav className="cp-nav-links">
            <Link href="/">Accueil</Link>
            <Link href="/activites">Activités</Link>
            <Link href="/votes">Votes & sondages</Link>
            <Link href="/professionnels">Espace Pro</Link>
          </nav>

          <div className="cp-nav-actions">
            <Link href="/connexion" className="cp-button cp-button-outline">Connexion</Link>
            <Link href="/inscription" className="cp-button cp-button-primary">S'inscrire</Link>
          </div>
        </div>
      </header>

      <section className="cp-container cp-hero">
        <div className="cp-hero-copy">
          <div className="cp-eyebrow">
            <span className="cp-pulse" />
            LE TERRAIN DE JEU DE VOS IDÉES
          </div>

          <h1>
            Le jeu
            <br />
            commence
            <br />
            <span className="cp-gradient-text">avec vous.</span>
          </h1>

          <p className="cp-hero-subtitle">
            Créez des votes, lancez des sondages, jouez et animez vos événements.
            Une plateforme où chaque moment devient une expérience interactive.
          </p>

          <div className="cp-hero-buttons">
            <Link href="/votes" className="cp-button cp-button-primary">
              <Vote size={18} />
              Découvrir les votes
              <ArrowRight size={17} />
            </Link>

            <Link href="/votes/nouveau" className="cp-button cp-button-outline">
              Créer un vote
            </Link>
          </div>

          <div className="cp-stats">
            <div className="cp-stat">
              <strong>∞</strong>
              <span>Possibilités</span>
            </div>
            <div className="cp-stat">
              <strong>01</strong>
              <span>Plateforme tout-en-un</span>
            </div>
            <div className="cp-stat">
              <strong>100%</strong>
              <span>Convivialité</span>
            </div>
          </div>
        </div>

        <div className="cp-hero-art" aria-hidden="true">
          <div className="cp-orbit" />
          <div className="cp-controller">🎮</div>
          <div className="cp-floating cp-floating-one">🏆</div>
          <div className="cp-floating cp-floating-two">🎯</div>
          <div className="cp-floating cp-floating-three">⚡</div>
        </div>
      </section>

      <section className="cp-section">
        <div className="cp-container">
          <div className="cp-section-heading">
            <div className="cp-eyebrow">
              <Sparkles size={14} />
              À VOUS DE JOUER
            </div>
            <h2>Choisissez votre <span className="cp-gradient-text">terrain.</span></h2>
            <p>Des activités pour jouer, partager et faire participer.</p>
          </div>

          <div className="cp-activities">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  className="cp-activity"
                  key={activity.title}
                  style={{
                    "--accent": activity.color,
                    "--glow": activity.glow,
                  } as React.CSSProperties}
                >
                  <div className="cp-activity-icon"><Icon size={28} /></div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  {activity.active ? (
                    <Link
                      href={activity.href!}
                      className="cp-activity-link"
                      aria-label={`Découvrir ${activity.title}`}
                    />
                  ) : (
                    <span className="cp-coming-soon">À venir</span>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cp-container">
        <div className="cp-feature">
          <div>
            <div className="cp-eyebrow">
              <Crown size={15} />
              POUR LES PARTICULIERS ET LES PROS
            </div>
            <h2>
              Vos événements méritent
              <span className="cp-gradient-text"> mieux qu'un simple écran.</span>
            </h2>
            <p>
              Anniversaire, soirée entre amis, mariage, entreprise, association
              ou événement professionnel : créez des expériences interactives
              qui rassemblent vos participants.
            </p>
            <Link href="/professionnels" className="cp-button cp-button-primary">
              Découvrir l'espace professionnel
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="cp-feature-visual" aria-hidden="true">🏆</div>
        </div>
      </section>

      <section className="cp-section">
        <div className="cp-container">
          <div className="cp-section-heading">
            <div className="cp-eyebrow">
              <ShieldCheck size={14} />
              SIMPLE ET ACCESSIBLE
            </div>
            <h2>Tout le monde peut participer.</h2>
            <p>Pas besoin d'être un expert pour lancer une activité et réunir vos participants.</p>
          </div>

          <div className="cp-activities">
            <article className="cp-activity" style={{ "--accent": "#55dcff", "--glow": "#55dcff25" } as React.CSSProperties}>
              <div className="cp-activity-icon"><Users size={28} /></div>
              <h3>Pour vos proches</h3>
              <p>Jouez en famille, entre amis ou pendant vos soirées.</p>
            </article>
            <article className="cp-activity" style={{ "--accent": "#ff83c5", "--glow": "#ff83c525" } as React.CSSProperties}>
              <div className="cp-activity-icon"><PartyPopper size={28} /></div>
              <h3>Pour vos événements</h3>
              <p>Faites participer votre public et créez des souvenirs.</p>
            </article>
            <article className="cp-activity" style={{ "--accent": "#ffdc83", "--glow": "#ffdc8325" } as React.CSSProperties}>
              <div className="cp-activity-icon"><Trophy size={28} /></div>
              <h3>Pour les professionnels</h3>
              <p>Animez vos équipes, vos clients et vos communautés.</p>
            </article>
            <article className="cp-activity" style={{ "--accent": "#b58aff", "--glow": "#b58aff25" } as React.CSSProperties}>
              <div className="cp-activity-icon"><Brain size={28} /></div>
              <h3>Pour apprendre</h3>
              <p>Transformez les connaissances en moments ludiques.</p>
            </article>
          </div>
        </div>
      </section>

      <footer className="cp-footer">
        <div className="cp-container cp-footer-inner">
          <div>
            <Link href="/" className="cp-logo">
              <span className="cp-logo-icon"><Gamepad2 size={23} /></span>
              <span>CODE <span>&</span> PLAY</span>
            </Link>
            <p>Jouez. Votez. Partagez.</p>
          </div>

          <div className="cp-footer-links">
            <Link href="/activites">Activités</Link>
            <Link href="/votes">Votes & sondages</Link>
            <Link href="/professionnels">Professionnels</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <p>© {new Date().getFullYear()} CODE & PLAY</p>
        </div>
      </footer>
    </main>
  );
}

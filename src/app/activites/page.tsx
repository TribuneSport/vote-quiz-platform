
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Vote,
  Brain,
  Gamepad2,
  Users,
  Music,
  Trophy,
  PartyPopper,
  Video,
} from "lucide-react";

const activities = [
  {
    icon: Vote,
    title: "Votes et sondages",
    description: "Créez des votes, recueillez les opinions et découvrez les résultats.",
    status: "Disponible",
    href: "/votes",
    active: true,
  },
  {
    icon: Gamepad2,
    title: "Jeux",
    description: "Roue de la fortune, dés, pile ou face et défis entre amis.",
    status: "Disponible",
    href: "/jeux",
    active: true,
  },
  {
    icon: Users,
    title: "Loup-Garou",
    description: "Une véritable partie avec rôles secrets, pouvoirs, nuits et votes.",
    status: "Disponible",
    href: "/loup-garou",
    active: true,
  },
  {
    icon: Brain,
    title: "Quiz",
    description: "Créez vos questions, jouez et défiez vos proches.",
    status: "En préparation",
    href: "/quiz",
    active: false,
  },
  {
    icon: Video,
    title: "Quiz depuis une vidéo",
    description: "Préparez des questions à partir d'une vidéo et de sa transcription.",
    status: "En préparation",
    href: "/quiz/atelier-video",
    active: false,
  },
  {
    icon: Music,
    title: "Blind tests",
    description: "Défiez vos amis autour de jeux musicaux.",
    status: "En préparation",
    active: false,
  },
  {
    icon: Trophy,
    title: "Concours",
    description: "Organisez des compétitions et des votes du public.",
    status: "Prochaine étape",
    active: false,
  },
  {
    icon: PartyPopper,
    title: "Animations",
    description: "Préparez des activités pour vos événements.",
    status: "En construction",
    active: false,
  },
];

export default function ActivitesPage() {
  return (
    <main className="cp-page">
      <div className="cp-page-container">
        <Link href="/" className="cp-back-link">
          <ArrowLeft size={17} /> Accueil
        </Link>

        <header className="cp-page-heading">
          <div>
            <div className="cp-eyebrow">
              <Gamepad2 size={15} /> CODE & PLAY
            </div>
            <h1>Découvrez les activités</h1>
            <p>
              Toutes vos activités ludiques réunies sur une seule plateforme.
            </p>
          </div>
        </header>

        <div className="cp-activity-directory">
          {activities.map((activity) => {
            const Icon = activity.icon;

            const content = (
              <>
                <span className="cp-directory-icon">
                  <Icon size={27} />
                </span>
                <div className="cp-directory-content">
                  <h2>{activity.title}</h2>
                  <p>{activity.description}</p>
                  <span className={`cp-directory-status ${activity.active ? "available" : ""}`}>
                    {activity.status}
                  </span>
                </div>
                {activity.active && <ArrowRight size={20} />}
              </>
            );

            return activity.active ? (
              <Link
                href={activity.href!}
                key={activity.title}
                className="cp-directory-card"
              >
                {content}
              </Link>
            ) : (
              <article
                key={activity.title}
                className="cp-directory-card upcoming"
              >
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}

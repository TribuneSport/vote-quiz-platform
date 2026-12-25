"use client";

import Link from "next/link";
import {
  ArrowRight,
  Gamepad2,
  Trophy,
  Users,
  Vote,
  Brain,
  Sparkles,
  Building2,
  ShieldCheck,
  Zap,
  Menu,
  Swords,
  GraduationCap,
  PartyPopper,
} from "lucide-react";

const activities = [
  {
    icon: Vote,
    title: "Votes & sondages",
    description:
      "Créez des votes interactifs, recueillez les avis et découvrez les résultats en direct.",
    color: "purple",
    tag: "Interactif",
  },
  {
    icon: Brain,
    title: "Quiz & défis",
    description:
      "Testez vos connaissances, défiez vos proches et organisez des quiz en équipe.",
    color: "blue",
    tag: "Populaire",
  },
  {
    icon: Swords,
    title: "Loup-Garou",
    description:
      "Entrez dans un village mystérieux avec des rôles, des pouvoirs et des parties automatisées.",
    color: "red",
    tag: "Entre amis",
  },
  {
    icon: Gamepad2,
    title: "Jeux de groupe",
    description:
      "Découvrez des jeux amusants pour animer vos soirées et partager de bons moments.",
    color: "green",
    tag: "À plusieurs",
  },
  {
    icon: Trophy,
    title: "Concours",
    description:
      "Organisez des compétitions, des élections et des classements avec votre communauté.",
    color: "orange",
    tag: "Compétition",
  },
  {
    icon: PartyPopper,
    title: "Animations",
    description:
      "Animez vos anniversaires, mariages, événements et soirées avec des activités originales.",
    color: "pink",
    tag: "Événementiel",
  },
];

const audiences = [
  {
    icon: Users,
    title: "Entre amis & en famille",
    description:
      "Des activités accessibles pour jouer, rire et partager des moments ensemble.",
  },
  {
    icon: GraduationCap,
    title: "Écoles & formations",
    description:
      "Des quiz et des votes pour apprendre, réviser et faire participer un groupe.",
  },
  {
    icon: Building2,
    title: "Entreprises & associations",
    description:
      "Des outils pour animer des réunions, événements, équipes et communautés.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-content">
          <Link href="/" className="brand">
            <span className="brand-icon">
              <Gamepad2 size={25} />
            </span>
            <span>
              CODE <span className="brand-amp">&</span> PLAY
              <small>VOTE. QUIZ. PLAY.</small>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Navigation principale">
            <Link href="#activites">Activités</Link>
            <Link href="#publics">Pour qui ?</Link>
            <Link href="#professionnels">Professionnels</Link>
          </nav>

          <div className="header-actions">
            <Link href="/connexion" className="login-link">
              Connexion
            </Link>
            <Link href="/inscription" className="header-button">
              Commencer <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-badge">
              <Sparkles size={15} />
              UNE PLATEFORME, DES POSSIBILITÉS INFINIES
            </div>

            <h1>
              Le jeu commence
              <br />
              <span>avec vous.</span>
            </h1>

            <p className="hero-description">
              Votes, quiz, jeux entre amis, Loup-Garou et animations
              événementielles : réunissez tout le monde autour du plaisir de
              jouer.
            </p>

            <div className="hero-actions">
              <Link href="/inscription" className="primary-button hero-button">
                Découvrir la plateforme <ArrowRight size={19} />
              </Link>
              <Link
                href="#activites"
                className="secondary-button hero-secondary"
              >
                Explorer les activités
              </Link>
            </div>

            <div className="hero-reassurance">
              <ShieldCheck size={17} />
              Gratuit pour les particuliers
              <span>•</span>
              Accessible sur mobile et ordinateur
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-card visual-main-card">
              <div className="visual-card-top">
                <span className="live-indicator" />
                <span>VOTRE ESPACE DE JEU</span>
                <Sparkles size={17} />
              </div>

              <div className="visual-game-icon">
                <Gamepad2 size={48} />
              </div>

              <h2>À vous de jouer !</h2>
              <p>Choisissez votre prochaine activité.</p>

              <div className="visual-choices">
                <div>
                  <Vote size={19} />
                  <span>Vote</span>
                </div>
                <div>
                  <Brain size={19} />
                  <span>Quiz</span>
                </div>
                <div>
                  <Swords size={19} />
                  <span>Jeu</span>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-icon floating-purple">
                <Users size={20} />
              </span>
              <span>
                <strong>Ensemble</strong>
                <small>Jouez à plusieurs</small>
              </span>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="floating-icon floating-orange">
                <Trophy size={20} />
              </span>
              <span>
                <strong>À vous la victoire !</strong>
                <small>Relevez les défis</small>
              </span>
            </div>
          </div>
        </div>

        <div className="container hero-bottom">
          <div>
            <strong>01</strong>
            <span>Créez votre activité</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Invitez vos participants</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Profitez du moment</span>
          </div>
        </div>
      </section>

      <section className="section activities-section" id="activites">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">UN UNIVERS À EXPLORER</span>
              <h2 className="section-title">
                Tout ce qu'il faut pour
                <br />
                <span className="gradient-text">jouer ensemble.</span>
              </h2>
            </div>

            <p className="section-description">
              Une collection d'activités pour tous les groupes, toutes les
              occasions et toutes les envies.
            </p>
          </div>

          <div className="activity-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article className="activity-card" key={activity.title}>
                  <div className={`activity-icon ${activity.color}`}>
                    <Icon size={25} />
                  </div>

                  <span className="activity-tag">{activity.tag}</span>

                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  <Link href="/activites" className="activity-link">
                    Découvrir <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section audiences-section" id="publics">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">POUR TOUT LE MONDE</span>
            <h2 className="section-title">
              Le plaisir de jouer
              <br />
              <span className="gradient-text">n'a pas de limites.</span>
            </h2>
            <p className="section-description">
              Que vous soyez entre amis ou dans un cadre professionnel,
              CODE & PLAY s'adapte à vos besoins.
            </p>
          </div>

          <div className="audience-grid">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <article className="audience-card" key={audience.title}>
                  <div className="audience-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section professional-section"
        id="professionnels"
      >
        <div className="container professional-panel">
          <div className="professional-copy">
            <span className="eyebrow professional-eyebrow">
              CODE & PLAY POUR LES PROS
            </span>
            <h2>
              Faites participer.
              <br />
              <span>Fédérez. Animez.</span>
            </h2>
            <p>
              Des outils simples pour les entreprises, CSE, associations,
              écoles et organisateurs d'événements.
            </p>

            <Link
              href="/professionnels"
              className="professional-button"
            >
              Découvrir l'espace professionnel{" "}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="professional-features">
            <div>
              <Zap size={21} />
              <span>
                <strong>Animations interactives</strong>
                <small>Faites participer votre public.</small>
              </span>
            </div>
            <div>
              <Users size={21} />
              <span>
                <strong>Gestion des participants</strong>
                <small>Organisez vos groupes et événements.</small>
              </span>
            </div>
            <div>
              <Trophy size={21} />
              <span>
                <strong>Résultats & statistiques</strong>
                <small>Suivez les participations et résultats.</small>
              </span>
            </div>
            <div>
              <ShieldCheck size={21} />
              <span>
                <strong>Un espace dédié</strong>
                <small>Retrouvez vos activités au même endroit.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-content">
          <span className="eyebrow">C'EST À VOUS DE JOUER</span>
          <h2>
            Prêts ? Le jeu
            <br />
            <span>peut commencer.</span>
          </h2>
          <p>Rejoignez CODE & PLAY et créez vos premiers moments de jeu.</p>
          <Link href="/inscription" className="primary-button final-button">
            Commencer gratuitement <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-content">
          <Link href="/" className="brand footer-brand">
            <span className="brand-icon">
              <Gamepad2 size={22} />
            </span>
            <span>
              CODE <span className="brand-amp">&</span> PLAY
              <small>VOTE. QUIZ. PLAY.</small>
            </span>
          </Link>

          <p>Le plaisir de jouer, ensemble.</p>

          <div className="footer-links">
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <span className="copyright">
            © {new Date().getFullYear()} CODE & PLAY
          </span>
        </div>
      </footer>

      <style jsx>{`
        .site-header {
          position: relative;
          z-index: 5;
          background: #10152b;
          color: white;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 82px;
          gap: 25px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          font-family: "Outfit", sans-serif;
          font-size: 19px;
          font-weight: 900;
          letter-spacing: -0.5px;
        }

        .brand-icon {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border-radius: 13px;
          background: linear-gradient(135deg, #766cff, #4b43df);
          color: white;
        }

        .brand-amp {
          color: #a69fff;
        }

        .brand small {
          display: block;
          margin-top: 2px;
          color: #9299b5;
          font-family: "DM Sans", sans-serif;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .main-nav,
        .header-actions {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .main-nav a,
        .login-link {
          color: #c4c9dc;
          font-size: 13px;
          font-weight: 600;
          transition: color 0.2s ease;
        }

        .main-nav a:hover,
        .login-link:hover {
          color: white;
        }

        .header-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 17px;
          border-radius: 10px;
          background: #635bff;
          color: white;
          font-size: 13px;
          font-weight: 700;
        }

        .hero {
          position: relative;
          overflow: hidden;
          background: #10152b;
          color: white;
        }

        .hero-glow {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.2;
          pointer-events: none;
        }

        .hero-glow-one {
          top: 0;
          right: 10%;
          background: #635bff;
        }

        .hero-glow-two {
          bottom: 0;
          left: 10%;
          background: #19c6a5;
          opacity: 0.1;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 50px;
          min-height: 580px;
          padding-top: 55px;
          padding-bottom: 65px;
        }

        .hero-badge,
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #aaa5ff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.7px;
        }

        .hero-badge {
          padding: 10px 13px;
          border: 1px solid rgba(166, 159, 255, 0.25);
          border-radius: 30px;
          background: rgba(99, 91, 255, 0.12);
          letter-spacing: 1px;
        }

        .hero h1,
        .professional-copy h2,
        .final-cta h2 {
          margin-top: 27px;
          font-family: "Outfit", sans-serif;
          font-size: clamp(3.2rem, 6vw, 5.3rem);
          font-weight: 900;
          line-height: 0.99;
          letter-spacing: -4px;
        }

        .hero h1 span,
        .professional-copy h2 span,
        .final-cta h2 span {
          color: #a69fff;
        }

        .hero-description {
          max-width: 530px;
          margin-top: 25px;
          color: #b7bdd1;
          font-size: 16px;
          line-height: 1.85;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 30px;
        }

        .hero-button {
          min-height: 54px;
          padding-inline: 21px;
          border-radius: 11px;
        }

        .hero-secondary {
          min-height: 54px;
          border-color: #3a415e;
          background: transparent;
          color: white;
        }

        .hero-secondary:hover {
          background: #202744;
        }

        .hero-reassurance {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 27px;
          color: #a8b0c9;
          font-size: 12px;
        }

        .hero-reassurance svg {
          color: #19c6a5;
        }

        .hero-visual {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 420px;
        }

        .visual-orbit {
          position: absolute;
          width: 370px;
          height: 370px;
          border: 1px solid rgba(166, 159, 255, 0.17);
          border-radius: 50%;
        }

        .orbit-two {
          width: 450px;
          height: 450px;
          border-style: dashed;
          opacity: 0.55;
        }

        .visual-main-card {
          position: relative;
          z-index: 1;
          width: min(100%, 350px);
          padding: 27px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 25px;
          background: linear-gradient(
            145deg,
            rgba(42, 51, 89, 0.97),
            rgba(27, 33, 62, 0.98)
          );
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.3);
          text-align: center;
        }

        .visual-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #aeb5d0;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .live-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #19c6a5;
          box-shadow: 0 0 12px #19c6a5;
        }

        .visual-game-icon {
          display: grid;
          place-items: center;
          width: 92px;
          height: 92px;
          margin: 35px auto 20px;
          border-radius: 27px;
          background: linear-gradient(135deg, #756cff, #4b43df);
          box-shadow: 0 15px 40px rgba(99, 91, 255, 0.35);
        }

        .visual-main-card h2 {
          font-family: "Outfit", sans-serif;
          font-size: 27px;
          font-weight: 800;
        }

        .visual-main-card > p {
          margin-top: 8px;
          color: #aeb5d0;
          font-size: 12px;
        }

        .visual-choices {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 28px;
        }

        .visual-choices div {
          display: grid;
          justify-items: center;
          gap: 9px;
          padding: 15px 5px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.04);
          color: #c7cbe0;
          font-size: 11px;
          font-weight: 700;
        }

        .visual-choices div:nth-child(1) svg {
          color: #a69fff;
        }

        .visual-choices div:nth-child(2) svg {
          color: #19c6a5;
        }

        .visual-choices div:nth-child(3) svg {
          color: #ffb84d;
        }

        .floating-card {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 15px;
          background: #252d4b;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
        }

        .floating-card strong,
        .floating-card small {
          display: block;
        }

        .floating-card strong {
          font-size: 12px;
        }

        .floating-card small {
          margin-top: 4px;
          color: #aeb5d0;
          font-size: 10px;
        }

        .floating-card-top {
          top: 48px;
          right: -15px;
        }

        .floating-card-bottom {
          bottom: 48px;
          left: -20px;
        }

        .floating-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 11px;
        }

        .floating-purple {
          background: rgba(166, 159, 255, 0.16);
          color: #aaa5ff;
        }

        .floating-orange {
          background: rgba(255, 184, 77, 0.15);
          color: #ffb84d;
        }

        .hero-bottom {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          padding-top: 22px;
          padding-bottom: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .hero-bottom div {
          display: flex;
          align-items: center;
          gap: 13px;
          color: #aeb5d0;
          font-size: 12px;
        }

        .hero-bottom strong {
          color: #a69fff;
          font-family: "Outfit", sans-serif;
          font-size: 21px;
        }

        .section {
          padding: 100px 0;
        }

        .section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 35px;
          margin-bottom: 48px;
        }

        .section-title {
          margin-top: 17px;
          font-family: "Outfit", sans-serif;
          font-size: clamp(2.4rem, 4vw, 3.6rem);
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: -2px;
        }

        .gradient-text {
          background: linear-gradient(100deg, #635bff, #19bda5);
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .section-description {
          max-width: 370px;
          color: #777e94;
          font-size: 14px;
          line-height: 1.8;
        }

        .activity-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .activity-card {
          position: relative;
          min-height: 260px;
          padding: 27px;
          border: 1px solid #e7e9f1;
          border-radius: 19px;
          background: white;
          box-shadow: 0 8px 30px rgba(30, 35, 75, 0.035);
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .activity-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 40px rgba(30, 35, 75, 0.09);
        }

        .activity-icon,
        .audience-icon {
          display: grid;
          place-items: center;
          width: 51px;
          height: 51px;
          border-radius: 15px;
        }

        .purple {
          background: #eeecff;
          color: #635bff;
        }

        .blue {
          background: #e7f2ff;
          color: #3986df;
        }

        .red {
          background: #ffe9eb;
          color: #e65d72;
        }

        .green {
          background: #e1f8f1;
          color: #159e82;
        }

        .orange {
          background: #fff1dc;
          color: #d98b22;
        }

        .pink {
          background: #ffe9f4;
          color: #df65a2;
        }

        .activity-tag {
          position: absolute;
          top: 31px;
          right: 25px;
          padding: 6px 9px;
          border-radius: 20px;
          background: #f3f4f9;
          color: #777e94;
          font-size: 9px;
          font-weight: 700;
        }

        .activity-card h3,
        .audience-card h3 {
          margin-top: 23px;
          font-family: "Outfit", sans-serif;
          font-size: 20px;
          font-weight: 800;
        }

        .activity-card p,
        .audience-card p {
          margin-top: 10px;
          color: #777e94;
          font-size: 13px;
          line-height: 1.75;
        }

        .activity-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          color: #635bff;
          font-size: 12px;
          font-weight: 800;
        }

        .audiences-section {
          background: #f0f2f9;
        }

        .center-heading {
          max-width: 700px;
          margin: 0 auto 50px;
          text-align: center;
        }

        .center-heading .section-description {
          max-width: 560px;
          margin: 17px auto 0;
        }

        .audience-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .audience-card {
          padding: 30px;
          border: 1px solid #e4e6f0;
          border-radius: 18px;
          background: white;
        }

        .audience-icon {
          background: #eeecff;
          color: #635bff;
        }

        .professional-section {
          background: white;
        }

        .professional-panel {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 65px;
          align-items: center;
          padding: 60px;
          border-radius: 25px;
          background: #10152b;
          color: white;
        }

        .professional-eyebrow {
          color: #19c6a5;
        }

        .professional-copy h2 {
          margin-top: 20px;
          font-size: clamp(2.6rem, 4vw, 4rem);
          letter-spacing: -2px;
        }

        .professional-copy h2 span {
          color: #19c6a5;
        }

        .professional-copy > p {
          max-width: 440px;
          margin-top: 20px;
          color: #b7bdd1;
          font-size: 14px;
          line-height: 1.8;
        }

        .professional-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
          padding: 15px 19px;
          border-radius: 11px;
          background: #19c6a5;
          color: #10152b;
          font-size: 12px;
          font-weight: 800;
        }

        .professional-features {
          display: grid;
          gap: 15px;
        }

        .professional-features > div {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          color: #19c6a5;
        }

        .professional-features strong,
        .professional-features small {
          display: block;
        }

        .professional-features strong {
          color: white;
          font-size: 13px;
        }

        .professional-features small {
          margin-top: 5px;
          color: #aeb5d0;
          font-size: 11px;
        }

        .final-cta {
          padding: 90px 0;
          background: linear-gradient(135deg, #635bff, #433bc4);
          color: white;
          text-align: center;
        }

        .final-cta .eyebrow {
          color: #d5d2ff;
        }

        .final-cta h2 {
          margin-top: 18px;
          font-size: clamp(3rem, 5vw, 4.5rem);
          letter-spacing: -2px;
        }

        .final-cta h2 span {
          color: #c4ffef;
        }

        .final-cta p {
          margin-top: 18px;
          color: #e0deff;
          font-size: 14px;
        }

        .final-button {
          min-height: 55px;
          margin-top: 27px;
          padding-inline: 23px;
          background: white;
          color: #5148dc;
        }

        .final-button:hover {
          background: #f0efff;
        }

        .site-footer {
          padding: 30px 0;
          background: #10152b;
          color: white;
        }

        .footer-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-brand {
          font-size: 16px;
        }

        .footer-brand .brand-icon {
          width: 38px;
          height: 38px;
        }

        .footer-content > p,
        .copyright {
          color: #9299b5;
          font-size: 11px;
        }

        .footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-links a {
          color: #b7bdd1;
          font-size: 11px;
        }

        @media (max-width: 900px) {
          .main-nav {
            gap: 15px;
          }

          .hero-content {
            grid-template-columns: 1fr 0.9fr;
            gap: 20px;
          }

          .hero h1 {
            font-size: 4rem;
          }

          .floating-card-top {
            right: -5px;
          }

          .floating-card-bottom {
            left: -5px;
          }

          .professional-panel {
            padding: 40px;
            gap: 35px;
          }
        }

        @media (max-width: 700px) {
          .header-content {
            min-height: 70px;
          }

          .main-nav {
            display: none;
          }

          .header-actions {
            gap: 12px;
          }

          .login-link {
            font-size: 12px;
          }

          .header-button {
            padding: 10px 12px;
            font-size: 11px;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 15px;
            padding-top: 65px;
          }

          .hero h1 {
            font-size: clamp(3.1rem, 13vw, 4.5rem);
            letter-spacing: -2.5px;
          }

          .hero-description {
            font-size: 14px;
          }

          .hero-visual {
            min-height: 400px;
          }

          .visual-orbit {
            width: 300px;
            height: 300px;
          }

          .orbit-two {
            width: 350px;
            height: 350px;
          }

          .floating-card-top {
            top: 20px;
            right: -3px;
          }

          .floating-card-bottom {
            bottom: 15px;
            left: -3px;
          }

          .hero-bottom {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .section {
            padding: 65px 0;
          }

          .section-heading {
            display: block;
          }

          .section-heading .section-description {
            margin-top: 18px;
          }

          .activity-grid,
          .audience-grid {
            grid-template-columns: 1fr;
          }

          .professional-panel {
            grid-template-columns: 1fr;
            padding: 30px 22px;
          }

          .footer-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .footer-links {
            gap: 15px;
          }
        }

        @media (max-width: 380px) {
          .brand {
            font-size: 15px;
          }

          .brand-icon {
            width: 36px;
            height: 36px;
          }

          .header-actions {
            gap: 8px;
          }

          .header-button {
            padding: 9px;
          }

          .hero-badge {
            font-size: 8px;
          }

          .floating-card {
            padding: 10px;
          }

          .floating-card strong {
            font-size: 10px;
          }
        }
      `}</style>
    </main>
  );
}

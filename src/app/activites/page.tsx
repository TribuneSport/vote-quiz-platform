import Link from "next/link";

const activities = [
  {
    icon: "🗳️",
    title: "Votes et sondages",
    description: "Crée des sondages et recueille les opinions.",
    status: "À venir",
  },
  {
    icon: "🧠",
    title: "Quiz",
    description: "Teste tes connaissances seul ou en groupe.",
    status: "À venir",
  },
  {
    icon: "🐺",
    title: "Loup-Garou",
    description: "Participe à des parties avec rôles et pouvoirs automatisés.",
    status: "À venir",
  },
  {
    icon: "🎵",
    title: "Blind tests",
    description: "Défie tes amis autour de jeux musicaux.",
    status: "À venir",
  },
  {
    icon: "🏆",
    title: "Concours",
    description: "Organise des compétitions et des votes du public.",
    status: "À venir",
  },
  {
    icon: "🎉",
    title: "Animations",
    description: "Prépare des activités pour tes événements.",
    status: "À venir",
  },
];

export default function ActivitesPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#10152b",
      color: "white",
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <Link href="/" style={{ color: "#67e8f9" }}>
          ← Accueil
        </Link>

        <h1 style={{ fontSize: "38px", marginTop: "35px" }}>
          Découvre les activités
        </h1>

        <p style={{ color: "#aab2cc", marginBottom: "35px" }}>
          Toutes tes activités ludiques réunies sur CODE & PLAY.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}>
          {activities.map((activity) => (
            <article
              key={activity.title}
              style={{
                background: "#151b35",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "18px",
                padding: "25px",
              }}
            >
              <div style={{ fontSize: "38px" }}>
                {activity.icon}
              </div>

              <h2>{activity.title}</h2>

              <p style={{
                color: "#aab2cc",
                lineHeight: 1.7,
                minHeight: "55px",
              }}>
                {activity.description}
              </p>

              <span style={{
                display: "inline-block",
                color: "#67e8f9",
                fontSize: "13px",
                fontWeight: "bold",
                marginTop: "10px",
              }}>
                {activity.status}
              </span>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "40px" }}>
          <Link
            href="/mon-espace"
            style={{ color: "#67e8f9" }}
          >
            Retour à mon espace personnel
          </Link>
        </div>
      </div>
    </main>
  );
}

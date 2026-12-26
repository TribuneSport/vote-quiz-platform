
"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft, Video, FileText, Upload, WandSparkles, Plus,
  Trash2, Save, CheckCircle2, AlertCircle, RefreshCw
} from "lucide-react";
import "./atelier-video.css";

type Question = {
  id: string;
  text: string;
  choices: string[];
  answer: number;
};

type Quiz = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  transcript: string;
  questions: Question[];
  createdAt: string;
};

const STORAGE_KEY = "codeplay-quizzes-v1";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const STOP_WORDS = new Set([
  "alors", "après", "avant", "avec", "avoir", "bien", "car", "cela",
  "comme", "dans", "depuis", "donc", "elle", "elles", "encore", "entre",
  "être", "fait", "faire", "fois", "grand", "ici", "leur", "leurs",
  "mais", "même", "moins", "notre", "nous", "parce", "parmi", "part",
  "pendant", "peut", "plus", "pour", "pourquoi", "quand", "quel",
  "quelle", "quelles", "quels", "qui", "quoi", "sans", "sera", "sont",
  "sous", "souvent", "tous", "tout", "toute", "toutes", "très",
  "votre", "vous", "dans", "cette", "ces", "comme", "dont", "leur",
  "leurs", "entre", "être", "avoir", "avait", "avait", "fait",
  "faire", "peu", "aussi", "ainsi", "cela", "celui", "celle",
  "ceux", "celles", "the", "that", "this", "with", "from", "have",
  "will", "were", "they", "them", "their", "then", "than", "what",
  "when", "where", "which", "would", "could", "should", "there",
  "about", "into", "your", "you", "are", "for", "and", "but",
  "not", "was", "has", "had", "his", "her", "its", "our"
]);

function cleanTranscript(raw: string): string {
  return raw
    .replace(/^\uFEFF/, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/^\s*WEBVTT.*$/gim, "")
    .replace(/^\s*NOTE.*$/gim, "")
    .replace(/^\s*\d+\s*$/gm, "")
    .replace(/^\s*(?:\d{2}:)?\d{2}:\d{2}[.,]\d{3}\s*-->\s*.*$/gm, "")
    .replace(/^\s*\d{2}:\d{2}[.,]\d{3}\s*-->\s*.*$/gm, "")
    .replace(/^\s*Kind:.*$/gim, "")
    .replace(/^\s*Language:.*$/gim, "")
    .replace(/\{\\an\d+\}/g, "")
    .replace(/\[[^\]]{1,50}\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 35 && sentence.length <= 260);
}

function getWords(text: string): string[] {
  return (text.match(/\b[\p{L}][\p{L}'’-]{4,}\b/gu) ?? [])
    .map((word) => word.replace(/[’'-]/g, "").trim())
    .filter((word) => word.length >= 5 && !STOP_WORDS.has(word.toLowerCase()));
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeQuestions(transcript: string, requested: number): Question[] {
  const sentences = splitSentences(transcript);
  const allWords = getWords(transcript);
  const uniqueWords = [...new Map(
    allWords.map((word) => [word.toLowerCase(), word])
  ).values()];

  if (sentences.length === 0 || uniqueWords.length < 4) return [];

  const frequency = new Map<string, number>();
  allWords.forEach((word) => {
    const key = word.toLowerCase();
    frequency.set(key, (frequency.get(key) ?? 0) + 1);
  });

  const candidates = sentences
    .map((sentence) => {
      const words = getWords(sentence);
      const target = words
        .filter((word) => uniqueWords.some(
          (candidate) => candidate.toLowerCase() === word.toLowerCase()
        ))
        .sort((a, b) => {
          const scoreA = (frequency.get(a.toLowerCase()) ?? 0) * 3 + a.length;
          const scoreB = (frequency.get(b.toLowerCase()) ?? 0) * 3 + b.length;
          return scoreB - scoreA;
        })[0];

      return { sentence, target };
    })
    .filter((item): item is { sentence: string; target: string } =>
      Boolean(item.target)
    );

  const questions: Question[] = [];
  const usedTargets = new Set<string>();

  for (const candidate of candidates) {
    if (questions.length >= requested) break;

    const targetKey = candidate.target.toLowerCase();
    if (usedTargets.has(targetKey)) continue;

    const distractors = shuffle(
      uniqueWords.filter((word) => word.toLowerCase() !== targetKey)
    ).slice(0, 3);

    if (distractors.length < 3) continue;

    const choices = shuffle([candidate.target, ...distractors]);
    const answer = choices.findIndex(
      (choice) => choice.toLowerCase() === targetKey
    );

    const escaped = candidate.target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const blankedSentence = candidate.sentence.replace(
      new RegExp(`\\b${escaped}\\b`, "i"),
      "________"
    );

    if (blankedSentence === candidate.sentence) continue;

    questions.push({
      id: crypto.randomUUID(),
      text: `Complète cet extrait : « ${blankedSentence} »`,
      choices,
      answer,
    });

    usedTargets.add(targetKey);
  }

  return questions;
}

function getYouTubeEmbed(url: string): string | null {
  try {
    const parsed = new URL(url);
    let id = "";

    if (parsed.hostname.includes("youtu.be")) {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (parsed.hostname.includes("youtube.com")) {
      id = parsed.searchParams.get("v") ?? "";
      if (!id && parsed.pathname.includes("/shorts/")) {
        id = parsed.pathname.split("/shorts/")[1]?.split("/")[0] ?? "";
      }
      if (!id && parsed.pathname.includes("/embed/")) {
        id = parsed.pathname.split("/embed/")[1]?.split("/")[0] ?? "";
      }
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}`
      : null;
  } catch {
    return null;
  }
}

export default function AtelierVideoPage() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionCount, setQuestionCount] = useState("5");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [saving, setSaving] = useState(false);

  const cleanedLength = transcript.trim().length;
  const embedUrl = getYouTubeEmbed(videoUrl);

  async function importFile(file?: File) {
    if (!file) return;

    if (!/\.(txt|srt|vtt)$/i.test(file.name)) {
      setError("Format non pris en charge. Choisis un fichier .txt, .srt ou .vtt.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Le fichier dépasse 5 Mo. Choisis une transcription plus légère.");
      return;
    }

    try {
      const raw = await file.text();
      const cleaned = cleanTranscript(raw);
      if (!cleaned) {
        setError("Aucun texte exploitable n'a été trouvé dans ce fichier.");
        return;
      }

      setTranscript(cleaned);
      setFileName(file.name);
      setQuestions([]);
      setError("");
      setMessage("Transcription importée et nettoyée.");
    } catch {
      setError("Impossible de lire ce fichier.");
    }
  }

  function generate() {
    setError("");
    setMessage("");

    const cleaned = cleanTranscript(transcript);
    if (cleaned.length < 120) {
      setError("Ajoute une transcription un peu plus longue (au moins 120 caractères).");
      return;
    }

    const generated = makeQuestions(cleaned, Number(questionCount));
    if (generated.length === 0) {
      setError("Le texte ne contient pas assez de phrases ou de mots exploitables. Essaie une transcription plus complète.");
      return;
    }

    setTranscript(cleaned);
    setQuestions(generated);
    setMessage(`${generated.length} proposition(s) de question créée(s). Relis-les avant l'enregistrement.`);
  }

  function updateQuestion(index: number, patch: Partial<Question>) {
    setQuestions((previous) =>
      previous.map((question, i) =>
        i === index ? { ...question, ...patch } : question
      )
    );
  }

  function updateChoice(questionIndex: number, choiceIndex: number, value: string) {
    setQuestions((previous) =>
      previous.map((question, i) => {
        if (i !== questionIndex) return question;
        const choices = [...question.choices];
        choices[choiceIndex] = value;
        return { ...question, choices };
      })
    );
  }

  function addQuestion() {
    setQuestions((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        text: "",
        choices: ["", "", "", ""],
        answer: 0,
      },
    ]);
  }

  function saveQuiz() {
    setError("");
    setMessage("");

    const validQuestions = questions.filter(
      (question) =>
        question.text.trim() &&
        question.choices.every((choice) => choice.trim()) &&
        new Set(question.choices.map((choice) => choice.trim().toLowerCase())).size === 4
    );

    if (!title.trim()) {
      setError("Donne un titre à ton quiz.");
      return;
    }

    if (validQuestions.length === 0) {
      setError("Il faut au moins une question complète avec quatre réponses différentes.");
      return;
    }

    setSaving(true);

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const quizzes = stored ? JSON.parse(stored) as Quiz[] : [];

      const quiz: Quiz = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim() || "Quiz créé à partir d'une transcription vidéo.",
        videoUrl: videoUrl.trim(),
        transcript: cleanTranscript(transcript),
        questions: validQuestions,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify([quiz, ...quizzes]));
      window.location.href = "/quiz";
    } catch {
      setSaving(false);
      setError("Impossible d'enregistrer le quiz dans ce navigateur.");
    }
  }

  return (
    <main className="cp-video-workshop">
      <div className="cp-video-container">
        <Link href="/quiz" className="cp-video-back">
          <ArrowLeft size={17} /> Retour aux quiz
        </Link>

        <header className="cp-video-hero">
          <div className="cp-video-hero-icon"><WandSparkles size={30} /></div>
          <div>
            <span className="cp-video-eyebrow">CODE & PLAY • ATELIER DE CRÉATION</span>
            <h1>Un quiz à partir <span>d'une vidéo</span></h1>
            <p>Importe une transcription, génère des questions et prépare ton quiz.</p>
          </div>
        </header>

        <section className="cp-video-panel">
          <div className="cp-video-section-title">
            <span className="cp-video-step">01</span>
            <div>
              <h2>Ta vidéo et ta transcription</h2>
              <p>Associe une vidéo et importe son texte ou ses sous-titres.</p>
            </div>
          </div>

          <label className="cp-video-label">
            Titre du quiz
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex. Les grandes étapes de l'histoire"
              maxLength={90}
            />
          </label>

          <label className="cp-video-label">
            Description (facultatif)
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={2}
              placeholder="Quelques mots pour présenter ton quiz..."
            />
          </label>

          <label className="cp-video-label">
            <span className="cp-video-label-heading"><Video size={17} /> Lien de la vidéo (facultatif)</span>
            <input
              type="url"
              value={videoUrl}
              onChange={(event) => setVideoUrl(event.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </label>

          {embedUrl && (
            <div className="cp-video-preview">
              <iframe
                src={embedUrl}
                title="Aperçu de la vidéo YouTube"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}

          <div className="cp-video-import-row">
            <div>
              <strong><FileText size={17} /> Importer une transcription</strong>
              <p>Fichiers acceptés : TXT, SRT et VTT. Taille maximale : 5 Mo.</p>
            </div>
            <button
              type="button"
              className="cp-video-secondary"
              onClick={() => fileInput.current?.click()}
            >
              <Upload size={17} /> Choisir un fichier
            </button>
            <input
              ref={fileInput}
              type="file"
              accept=".txt,.srt,.vtt,text/plain,text/vtt"
              hidden
              onChange={(event) => {
                void importFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </div>

          {fileName && <p className="cp-video-file"><CheckCircle2 size={15} /> Fichier importé : {fileName}</p>}

          <label className="cp-video-label">
            Transcription ou sous-titres
            <textarea
              className="cp-video-transcript"
              value={transcript}
              onChange={(event) => {
                setTranscript(event.target.value);
                setQuestions([]);
                setFileName("");
              }}
              rows={10}
              placeholder="Tu peux aussi coller ici le texte de la vidéo ou ses sous-titres..."
            />
          </label>

          <div className="cp-video-transcript-meta">
            <span>{cleanedLength.toLocaleString("fr-FR")} caractères</span>
            <button
              type="button"
              className="cp-video-text-button"
              onClick={() => {
                setTranscript(cleanTranscript(transcript));
                setFileName("");
                setMessage("Transcription nettoyée.");
                setError("");
              }}
              disabled={!transcript.trim()}
            >
              <RefreshCw size={14} /> Nettoyer le texte
            </button>
          </div>
          <p className="cp-video-note">
            L'atelier ne télécharge pas automatiquement les sous-titres de YouTube. Il utilise le texte que tu importes ou colles ici.
          </p>
        </section>

        <section className="cp-video-panel">
          <div className="cp-video-section-title">
            <span className="cp-video-step">02</span>
            <div>
              <h2>Générer des questions</h2>
              <p>Le générateur repère des phrases et crée des questions à trous avec quatre propositions.</p>
            </div>
          </div>

          <div className="cp-video-generate-row">
            <label className="cp-video-label">
              Nombre de questions souhaitées
              <select value={questionCount} onChange={(event) => setQuestionCount(event.target.value)}>
                <option value="3">3 questions</option>
                <option value="5">5 questions</option>
                <option value="8">8 questions</option>
                <option value="10">10 questions</option>
                <option value="15">15 questions</option>
              </select>
            </label>
            <button
              type="button"
              className="cp-video-primary"
              onClick={generate}
              disabled={!transcript.trim()}
            >
              <WandSparkles size={18} /> Générer les questions
            </button>
          </div>

          <p className="cp-video-note">
            La génération est automatique et gratuite, sans IA : les questions proposées sont des exercices à trous construits à partir des phrases de la transcription. Vérifie leur pertinence avant de les utiliser.
          </p>
        </section>

        {message && <div className="cp-video-message"><CheckCircle2 size={17} /> {message}</div>}
        {error && <div className="cp-video-error"><AlertCircle size={17} /> {error}</div>}

        {questions.length > 0 && (
          <section className="cp-video-panel">
            <div className="cp-video-section-title">
              <span className="cp-video-step">03</span>
              <div>
                <h2>Relire et modifier les questions</h2>
                <p>{questions.length} question(s) proposée(s). Tu peux tout modifier avant de sauvegarder.</p>
              </div>
            </div>

            {questions.map((question, index) => (
              <article className="cp-video-question" key={question.id}>
                <div className="cp-video-question-top">
                  <strong>Question {index + 1}</strong>
                  <button
                    type="button"
                    className="cp-video-delete"
                    onClick={() => setQuestions((previous) => previous.filter((item) => item.id !== question.id))}
                    aria-label="Supprimer la question"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <label className="cp-video-label">
                  Intitulé de la question
                  <textarea
                    rows={3}
                    value={question.text}
                    onChange={(event) => updateQuestion(index, { text: event.target.value })}
                  />
                </label>

                <div className="cp-video-choices">
                  {question.choices.map((choice, choiceIndex) => (
                    <label className={`cp-video-choice ${question.answer === choiceIndex ? "is-correct" : ""}`} key={choiceIndex}>
                      <span>{String.fromCharCode(65 + choiceIndex)}</span>
                      <input
                        value={choice}
                        onChange={(event) => updateChoice(index, choiceIndex, event.target.value)}
                        aria-label={`Réponse ${choiceIndex + 1}`}
                      />
                      <input
                        type="radio"
                        name={`answer-${question.id}`}
                        checked={question.answer === choiceIndex}
                        onChange={() => updateQuestion(index, { answer: choiceIndex })}
                        aria-label="Définir comme bonne réponse"
                      />
                    </label>
                  ))}
                </div>
                <p className="cp-video-correct-hint">La réponse sélectionnée est considérée comme correcte.</p>
              </article>
            ))}

            <div className="cp-video-bottom-actions">
              <button type="button" className="cp-video-secondary" onClick={addQuestion}>
                <Plus size={17} /> Ajouter une question
              </button>
              <button type="button" className="cp-video-primary cp-video-save" onClick={saveQuiz} disabled={saving}>
                <Save size={18} /> {saving ? "Enregistrement..." : "Enregistrer dans mes quiz"}
              </button>
            </div>
          </section>
        )}

        <footer className="cp-video-footer">
          <FileText size={16} />
          Les quiz sont enregistrés dans le navigateur, comme les autres quiz CODE & PLAY.
        </footer>
      </div>
    </main>
  );
}

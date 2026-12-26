"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft, Brain, Plus, Trash2, Play, Save, CheckCircle2,
  XCircle, Video, FileText, RotateCcw, Trophy
} from "lucide-react";
import "./quiz.css";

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

function emptyQuestion(): Question {
  return {
    id: crypto.randomUUID(),
    text: "",
    choices: ["", "", "", ""],
    answer: 0,
  };
}

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState<"library" | "editor" | "play">("library");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [questions, setQuestions] = useState<Question[]>([emptyQuestion()]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setQuizzes(JSON.parse(stored) as Quiz[]);
    } catch {
      setQuizzes([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
    }
  }, [quizzes, loaded]);

  function openNewQuiz() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setVideoUrl("");
    setTranscript("");
    setQuestions([emptyQuestion()]);
    setMessage("");
    setMode("editor");
  }

  function editQuiz(quiz: Quiz) {
    setEditingId(quiz.id);
    setTitle(quiz.title);
    setDescription(quiz.description);
    setVideoUrl(quiz.videoUrl);
    setTranscript(quiz.transcript);
    setQuestions(quiz.questions.map((q) => ({
      ...q,
      choices: [...q.choices],
    })));
    setMessage("");
    setMode("editor");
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

  function saveQuiz() {
    const cleanQuestions = questions.filter(
      (q) =>
        q.text.trim() &&
        q.choices.every((choice) => choice.trim()) &&
        q.answer >= 0 &&
        q.answer < 4
    );

    if (!title.trim()) {
      setMessage("Donne un titre à ton quiz.");
      return;
    }

    if (cleanQuestions.length === 0) {
      setMessage("Ajoute au moins une question complète avec quatre réponses.");
      return;
    }

    const quiz: Quiz = {
      id: editingId ?? crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      videoUrl: videoUrl.trim(),
      transcript: transcript.trim(),
      questions: cleanQuestions,
      createdAt: new Date().toISOString(),
    };

    setQuizzes((previous) => {
      if (editingId) {
        return previous.map((item) => item.id === editingId ? quiz : item);
      }
      return [quiz, ...previous];
    });

    setMessage("");
    setMode("library");
  }

  function deleteQuiz(id: string) {
    if (!window.confirm("Supprimer définitivement ce quiz de ce navigateur ?")) return;
    setQuizzes((previous) => previous.filter((quiz) => quiz.id !== id));
  }

  function startQuiz(quiz: Quiz) {
    setCurrentQuiz(quiz);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
    setAnswered(false);
    setMode("play");
  }

  function validateAnswer() {
    if (selectedAnswer === null || !currentQuiz || answered) return;

    const correct =
      selectedAnswer === currentQuiz.questions[questionIndex].answer;

    if (correct) setScore((previous) => previous + 1);
    setAnswered(true);
  }

  function nextQuestion() {
    if (!currentQuiz) return;

    if (questionIndex + 1 >= currentQuiz.questions.length) {
      setFinished(true);
      return;
    }

    setQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswered(false);
  }

  function backToLibrary() {
    setCurrentQuiz(null);
    setMode("library");
  }

  const activeQuestion = currentQuiz?.questions[questionIndex];
  const isCorrect =
    activeQuestion && selectedAnswer === activeQuestion.answer;

  return (
    <main className="cp-quiz-page">
      <div className="cp-quiz-container">
        <Link href="/activites" className="cp-quiz-back">
          <ArrowLeft size={17} /> Retour aux activités
        </Link>

        <header className="cp-quiz-hero">
          <div className="cp-quiz-icon"><Brain size={30} /></div>
          <div>
            <span className="cp-quiz-eyebrow">CODE & PLAY • DÉFI CERVEAU</span>
            <h1>Le coin des <span>Quiz</span></h1>
            <p>Crée tes propres quiz, joue et défie tes proches.</p>
          </div>
        </header>

        {mode === "library" && (
          <>
            <section className="cp-quiz-toolbar">
              <div>
                <h2>Mes quiz</h2>
                <p>{quizzes.length} quiz enregistré{quizzes.length > 1 ? "s" : ""} sur cet appareil</p>
              </div>
              <button className="cp-quiz-primary" onClick={openNewQuiz}>
                <Plus size={18} /> Créer un quiz
              </button>
            </section>

            {!loaded ? (
              <div className="cp-quiz-empty">Chargement de tes quiz...</div>
            ) : quizzes.length === 0 ? (
              <div className="cp-quiz-empty">
                <Brain size={42} />
                <h3>Ton premier quiz t'attend !</h3>
                <p>Crée des questions, ajoute des réponses et lance ta première partie.</p>
                <button className="cp-quiz-primary" onClick={openNewQuiz}>
                  <Plus size={18} /> Créer mon premier quiz
                </button>
              </div>
            ) : (
              <div className="cp-quiz-grid">
                {quizzes.map((quiz) => (
                  <article className="cp-quiz-card" key={quiz.id}>
                    <div className="cp-quiz-card-top">
                      <span className="cp-quiz-card-icon"><Brain size={22} /></span>
                      <span className="cp-quiz-count">
                        {quiz.questions.length} question{quiz.questions.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <h3>{quiz.title}</h3>
                    <p>{quiz.description || "Aucune description."}</p>
                    {quiz.videoUrl && (
                      <span className="cp-quiz-source"><Video size={14} /> Vidéo associée</span>
                    )}
                    <div className="cp-quiz-card-actions">
                      <button onClick={() => startQuiz(quiz)} className="cp-quiz-primary">
                        <Play size={16} /> Jouer
                      </button>
                      <button onClick={() => editQuiz(quiz)} className="cp-quiz-secondary">
                        Modifier
                      </button>
                      <button
                        onClick={() => deleteQuiz(quiz.id)}
                        className="cp-quiz-delete"
                        aria-label="Supprimer le quiz"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {mode === "editor" && (
          <section className="cp-quiz-editor">
            <div className="cp-quiz-toolbar">
              <div>
                <h2>{editingId ? "Modifier le quiz" : "Créer un quiz"}</h2>
                <p>Prépare tes questions et leurs réponses.</p>
              </div>
              <button className="cp-quiz-secondary" onClick={backToLibrary}>
                Annuler
              </button>
            </div>

            <label className="cp-quiz-label">
              Nom du quiz
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex. Culture générale, football..."
                maxLength={90}
              />
            </label>

            <label className="cp-quiz-label">
              Description
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Présente ton quiz en quelques mots..."
                rows={2}
              />
            </label>

            <div className="cp-quiz-video-box">
              <div className="cp-quiz-video-heading">
                <Video size={21} />
                <div>
                  <h3>Associer une vidéo</h3>
                  <p>YouTube ou autre lien vidéo accessible publiquement.</p>
                </div>
              </div>
              <input
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                type="url"
              />
              <div className="cp-quiz-transcript-heading">
                <FileText size={17} />
                <strong>Transcription ou sous-titres</strong>
              </div>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                rows={5}
                placeholder="Colle ici la transcription de la vidéo, ou le contenu d'un fichier .txt, .srt ou .vtt. Tu pourras t'en servir pour rédiger tes questions."
              />
              <p className="cp-quiz-hint">
                La vidéo est associée au quiz. Pour le moment, la transcription doit être collée ici ou récupérée depuis un fichier de sous-titres : l'extraction automatique YouTube sera ajoutée dans une prochaine étape.
              </p>
            </div>

            <div className="cp-quiz-questions-heading">
              <div>
                <h3>Questions</h3>
                <p>Quatre propositions, une seule bonne réponse.</p>
              </div>
              <button
                className="cp-quiz-secondary"
                onClick={() => setQuestions((previous) => [...previous, emptyQuestion()])}
              >
                <Plus size={16} /> Ajouter
              </button>
            </div>

            {questions.map((question, index) => (
              <article className="cp-quiz-question-editor" key={question.id}>
                <div className="cp-quiz-question-top">
                  <strong>Question {index + 1}</strong>
                  {questions.length > 1 && (
                    <button
                      className="cp-quiz-delete"
                      onClick={() => setQuestions((previous) => previous.filter((q) => q.id !== question.id))}
                      aria-label="Supprimer cette question"
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>

                <input
                  value={question.text}
                  onChange={(e) => updateQuestion(index, { text: e.target.value })}
                  placeholder="Écris ta question..."
                />

                <div className="cp-quiz-answer-grid">
                  {question.choices.map((choice, choiceIndex) => (
                    <label
                      className={`cp-quiz-answer-input ${question.answer === choiceIndex ? "correct" : ""}`}
                      key={choiceIndex}
                    >
                      <span>{String.fromCharCode(65 + choiceIndex)}</span>
                      <input
                        value={choice}
                        onChange={(e) => updateChoice(index, choiceIndex, e.target.value)}
                        placeholder={`Réponse ${choiceIndex + 1}`}
                      />
                      <input
                        type="radio"
                        name={`correct-${question.id}`}
                        checked={question.answer === choiceIndex}
                        onChange={() => updateQuestion(index, { answer: choiceIndex })}
                        aria-label={`Définir la réponse ${choiceIndex + 1} comme correcte`}
                      />
                    </label>
                  ))}
                </div>
                <p className="cp-quiz-hint">Sélectionne le petit cercle de la bonne réponse.</p>
              </article>
            ))}

            {message && <p className="cp-quiz-error">{message}</p>}

            <button className="cp-quiz-primary cp-quiz-save" onClick={saveQuiz}>
              <Save size={18} /> Enregistrer le quiz
            </button>
          </section>
        )}

        {mode === "play" && currentQuiz && activeQuestion && (
          <section className="cp-quiz-play">
            {!finished ? (
              <>
                <div className="cp-quiz-play-top">
                  <button className="cp-quiz-secondary" onClick={backToLibrary}>
                    <ArrowLeft size={16} /> Quitter
                  </button>
                  <span>Question {questionIndex + 1} / {currentQuiz.questions.length}</span>
                </div>

                <div className="cp-quiz-progress">
                  <span style={{ width: `${((questionIndex + 1) / currentQuiz.questions.length) * 100}%` }} />
                </div>

                <div className="cp-quiz-play-card">
                  <span className="cp-quiz-eyebrow">{currentQuiz.title}</span>
                  <h2>{activeQuestion.text}</h2>

                  <div className="cp-quiz-play-answers">
                    {activeQuestion.choices.map((choice, index) => (
                      <button
                        key={index}
                        disabled={answered}
                        className={[
                          "cp-quiz-play-answer",
                          selectedAnswer === index ? "selected" : "",
                          answered && index === activeQuestion.answer ? "correct" : "",
                          answered && selectedAnswer === index && !isCorrect ? "wrong" : "",
                        ].join(" ")}
                        onClick={() => setSelectedAnswer(index)}
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        {choice}
                        {answered && index === activeQuestion.answer && <CheckCircle2 size={19} />}
                        {answered && selectedAnswer === index && !isCorrect && <XCircle size={19} />}
                      </button>
                    ))}
                  </div>

                  {answered && (
                    <div className={`cp-quiz-feedback ${isCorrect ? "good" : "bad"}`}>
                      {isCorrect ? "Bonne réponse ! Bravo !" : "Pas tout à fait. La bonne réponse est affichée en vert."}
                    </div>
                  )}

                  {!answered ? (
                    <button
                      className="cp-quiz-primary cp-quiz-next"
                      disabled={selectedAnswer === null}
                      onClick={validateAnswer}
                    >
                      Valider ma réponse
                    </button>
                  ) : (
                    <button className="cp-quiz-primary cp-quiz-next" onClick={nextQuestion}>
                      {questionIndex + 1 === currentQuiz.questions.length ? "Voir mon résultat" : "Question suivante"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="cp-quiz-result">
                <div className="cp-quiz-result-icon"><Trophy size={38} /></div>
                <span className="cp-quiz-eyebrow">PARTIE TERMINÉE</span>
                <h2>{score === currentQuiz.questions.length ? "Sans faute !" : "Bien joué !"}</h2>
                <div className="cp-quiz-score">
                  {score}<span> / {currentQuiz.questions.length}</span>
                </div>
                <p>
                  {Math.round((score / currentQuiz.questions.length) * 100)} % de bonnes réponses
                </p>
                <div className="cp-quiz-result-actions">
                  <button className="cp-quiz-primary" onClick={() => startQuiz(currentQuiz)}>
                    <RotateCcw size={17} /> Rejouer
                  </button>
                  <button className="cp-quiz-secondary" onClick={backToLibrary}>
                    Mes quiz
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        <footer className="cp-quiz-footer">
          <Brain size={16} />
          Tes quiz sont sauvegardés dans le navigateur utilisé. La synchronisation entre appareils viendra avec les comptes.
        </footer>
      </div>
    </main>
  );
}

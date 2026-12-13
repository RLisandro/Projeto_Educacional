import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Unlock, Lightbulb } from "lucide-react";
import { useState } from "react";

interface Puzzle {
  id: string;
  title: string;
  description: string;
  hint: string;
  answer: string;
  solved: boolean;
}

interface EscapeRoomProps {
  title: string;
  narrative: string;
  puzzles: Puzzle[];
  onComplete: () => void;
}

export default function EscapeRoom({
  title,
  narrative,
  puzzles,
  onComplete,
}: EscapeRoomProps) {
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [solvedPuzzles, setSolvedPuzzles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentPuzzle = puzzles[currentPuzzleIndex];
  const isComplete = solvedPuzzles.length === puzzles.length;

  const handleSubmitAnswer = () => {
    if (isSubmitting || !userAnswer.trim() || solvedPuzzles.includes(currentPuzzle.id)) return;
    if (
      userAnswer.toLowerCase().trim() ===
      currentPuzzle.answer.toLowerCase().trim()
    ) {
      setIsSubmitting(true);
      setFeedback("✅ Correto! Você desbloqueou este enigma!");
      setSolvedPuzzles([...solvedPuzzles, currentPuzzle.id]);
      setUserAnswer("");

      // Move to next puzzle or complete
      setTimeout(() => {
        if (currentPuzzleIndex < puzzles.length - 1) {
          setCurrentPuzzleIndex(currentPuzzleIndex + 1);
          setFeedback(null);
          setShowHint(false);
          setIsSubmitting(false);
        } else {
          setFeedback("🎉 Parabéns! Você escapou da sala!");
          setTimeout(onComplete, 2000);
        }
      }, 1500);
    } else {
      setFeedback("❌ Incorreto. Tente novamente!");
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">{title}</h2>
        <p className="text-muted-foreground italic">{narrative}</p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold">Progresso</p>
          <p className="text-sm text-muted-foreground">
            {solvedPuzzles.length} de {puzzles.length} enigmas resolvidos
          </p>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{
              width: `${(solvedPuzzles.length / puzzles.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Puzzle Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {puzzles.map((puzzle, index) => (
          <button
            key={puzzle.id}
            onClick={() => {
              if (!isComplete) {
                setCurrentPuzzleIndex(index);
                setShowHint(false);
                setFeedback(null);
              }
            }}
            className={`p-4 rounded-lg border-2 transition-all ${
              solvedPuzzles.includes(puzzle.id)
                ? "bg-green-100 border-green-300"
                : index === currentPuzzleIndex
                ? "bg-primary/10 border-primary"
                : "bg-muted border-border hover:border-primary/50"
            }`}
          >
            <div className="text-2xl mb-2">
              {solvedPuzzles.includes(puzzle.id) ? (
                <Unlock className="w-5 h-5 text-green-600" />
              ) : (
                <Lock className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
            <p className="text-xs font-semibold text-center">Enigma {index + 1}</p>
          </button>
        ))}
      </div>

      {/* Current Puzzle */}
      {!isComplete && (
        <Card className="card-elegant mb-6">
          <h3 className="text-xl font-bold mb-3">{currentPuzzle.title}</h3>
          <p className="text-muted-foreground mb-6">{currentPuzzle.description}</p>

          {/* Hint Button */}
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 mb-4 transition-colors"
          >
            <Lightbulb className="w-4 h-4" />
            {showHint ? "Ocultar dica" : "Mostrar dica"}
          </button>

          {showHint && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-yellow-800">💡 Dica: {currentPuzzle.hint}</p>
            </div>
          )}

          {/* Answer Input */}
          <div className="flex gap-2">
          <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmitAnswer()}
              placeholder="Digite sua resposta..."
              className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button onClick={handleSubmitAnswer} disabled={isSubmitting} className="px-6">
              Enviar
            </Button>
          </div>

          {/* Feedback */}
          {feedback && (
            <div className="mt-4 p-3 rounded-lg bg-muted text-center font-semibold">
              {feedback}
            </div>
          )}
        </Card>
      )}

      {/* Completion Message */}
      {isComplete && (
        <Card className="card-elegant text-center bg-gradient-to-r from-green-50 to-emerald-50">
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-2">Você Escapou!</h3>
          <p className="text-muted-foreground">
            Todos os enigmas foram resolvidos. Você demonstrou excelente raciocínio lógico e
            conhecimento histórico!
          </p>
        </Card>
      )}
    </div>
  );
}

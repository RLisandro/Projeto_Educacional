import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Gift, CheckCircle } from "lucide-react";

interface DailyChallengeProps {
  title: string;
  description: string;
  reward: number;
  completed: boolean;
  streak: number;
  onAccept?: () => void;
}

export default function DailyChallenge({
  title,
  description,
  reward,
  completed,
  streak,
  onAccept,
}: DailyChallengeProps) {
  return (
    <Card className="card-elegant bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-orange-600" />
            <h3 className="font-bold text-lg">Desafio do Dia</h3>
            {streak > 0 && (
              <span className="ml-auto text-sm font-bold text-orange-600">
                🔥 {streak} dia{streak > 1 ? "s" : ""} seguido{streak > 1 ? "s" : ""}
              </span>
            )}
          </div>

          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-bold text-yellow-600">+{reward} pontos</span>
            </div>

            {completed ? (
              <div className="flex items-center gap-2 text-green-600 font-semibold">
                <CheckCircle className="w-4 h-4" />
                Completado!
              </div>
            ) : (
              <Button size="sm" onClick={onAccept} className="ml-auto">
                Aceitar Desafio
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4 pt-4 border-t border-orange-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold">Progresso</p>
          <p className="text-xs text-muted-foreground">
            {completed ? "100%" : "0%"}
          </p>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill bg-orange-500"
            style={{ width: completed ? "100%" : "0%" }}
          ></div>
        </div>
      </div>
    </Card>
  );
}

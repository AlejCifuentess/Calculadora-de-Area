import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CheckCircle, XCircle, RefreshCw, Trophy } from "lucide-react";
import type { Shape } from "@shared/schema";
import ShapeDiagram from "./ShapeDiagram";

const shapeLabels: Record<Shape, string> = {
  circle: "Círculo",
  triangle: "Triángulo",
  rectangle: "Rectángulo",
  trapezoid: "Trapecio Isósceles",
  parallelogram: "Paralelogramo",
  ellipse: "Elipse",
  pentagon: "Pentágono Regular",
  hexagon: "Hexágono Regular",
};

type QuizProblem = {
  shape: Shape;
  dimensions: Record<string, number>;
  correctArea: number;
  correctPerimeter: number;
};

function generateProblem(): QuizProblem {
  const shapes: Shape[] = ["circle", "triangle", "rectangle", "trapezoid", "parallelogram", "ellipse", "pentagon", "hexagon"];
  const shape = shapes[Math.floor(Math.random() * shapes.length)];
  
  const randomNum = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  let dimensions: Record<string, number> = {};
  let correctArea = 0;
  let correctPerimeter = 0;
  
  switch (shape) {
    case "circle":
      const radius = randomNum(3, 10);
      dimensions = { radius };
      correctArea = Math.PI * radius * radius;
      correctPerimeter = 2 * Math.PI * radius;
      break;
      
    case "triangle":
      const base = randomNum(5, 12);
      const height = randomNum(4, 10);
      dimensions = { base, height };
      correctArea = (base * height) / 2;
      correctPerimeter = 0;
      break;
      
    case "rectangle":
      const rectBase = randomNum(5, 12);
      const rectHeight = randomNum(4, 10);
      dimensions = { base: rectBase, height: rectHeight };
      correctArea = rectBase * rectHeight;
      correctPerimeter = 2 * (rectBase + rectHeight);
      break;
      
    case "trapezoid":
      const base1 = randomNum(8, 15);
      const base2 = randomNum(4, base1 - 2);
      const trapHeight = randomNum(4, 8);
      const trapSide = Math.sqrt(trapHeight * trapHeight + ((base1 - base2) / 2) ** 2);
      dimensions = { base1, base2, height: trapHeight, side: Math.round(trapSide * 10) / 10 };
      correctArea = ((base1 + base2) * trapHeight) / 2;
      correctPerimeter = base1 + base2 + 2 * trapSide;
      break;
      
    case "parallelogram":
      const paraBase = randomNum(6, 12);
      const paraHeight = randomNum(4, 8);
      const paraSide = randomNum(5, 10);
      dimensions = { base: paraBase, height: paraHeight, side: paraSide };
      correctArea = paraBase * paraHeight;
      correctPerimeter = 2 * (paraBase + paraSide);
      break;
      
    case "ellipse":
      const semiMajor = randomNum(5, 10);
      const semiMinor = randomNum(3, semiMajor - 1);
      dimensions = { semiMajor, semiMinor };
      correctArea = Math.PI * semiMajor * semiMinor;
      const h = ((semiMajor - semiMinor) ** 2) / ((semiMajor + semiMinor) ** 2);
      correctPerimeter = Math.PI * (semiMajor + semiMinor) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
      break;
      
    case "pentagon":
      const pentSide = randomNum(4, 10);
      dimensions = { sideLength: pentSide };
      const apothem5 = pentSide / (2 * Math.tan(Math.PI / 5));
      correctPerimeter = 5 * pentSide;
      correctArea = (correctPerimeter * apothem5) / 2;
      break;
      
    case "hexagon":
      const hexSide = randomNum(4, 10);
      dimensions = { sideLength: hexSide };
      correctArea = (3 * Math.sqrt(3) / 2) * hexSide * hexSide;
      correctPerimeter = 6 * hexSide;
      break;
  }
  
  return { shape, dimensions, correctArea, correctPerimeter };
}

export default function QuizTab() {
  const [problem, setProblem] = useState<QuizProblem>(generateProblem());
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const handleSubmit = () => {
    const answer = parseFloat(userAnswer);
    if (isNaN(answer)) {
      return;
    }
    
    const tolerance = 0.5;
    const isCorrect = Math.abs(answer - problem.correctArea) < tolerance;
    
    setResult(isCorrect ? "correct" : "incorrect");
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    setProblem(generateProblem());
    setUserAnswer("");
    setResult(null);
  };

  const handleReset = () => {
    setProblem(generateProblem());
    setUserAnswer("");
    setResult(null);
    setScore({ correct: 0, total: 0 });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Modo Práctica</h2>
            <p className="text-sm text-muted-foreground">
              Calcula el área de la figura mostrada
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            data-testid="button-reset-quiz"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reiniciar
          </Button>
        </div>

        <Card className="p-6 bg-primary/5">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-6 h-6 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Puntuación</p>
              <p className="text-2xl font-bold" data-testid="text-score">
                {score.correct} / {score.total}
              </p>
            </div>
          </div>
          {score.total > 0 && (
            <div className="text-sm text-muted-foreground">
              Precisión: {((score.correct / score.total) * 100).toFixed(0)}%
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4">Problema #{score.total + 1}</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Figura:</p>
              <p className="text-lg font-medium">{shapeLabels[problem.shape]}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">Dimensiones:</p>
              <div className="space-y-1">
                {Object.entries(problem.dimensions).map(([key, value]) => (
                  <p key={key} className="font-mono">
                    {key}: {value}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="answer" className="text-sm font-medium">
                Tu respuesta (área en unidades²):
              </Label>
              <Input
                id="answer"
                type="number"
                placeholder="Ingresa el área"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="h-12"
                step="0.01"
                disabled={result !== null}
                data-testid="input-quiz-answer"
              />
            </div>

            {result === null ? (
              <Button
                onClick={handleSubmit}
                className="w-full h-12"
                disabled={!userAnswer}
                data-testid="button-submit-answer"
              >
                Verificar Respuesta
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full h-12"
                data-testid="button-next-problem"
              >
                Siguiente Problema
              </Button>
            )}
          </div>
        </Card>

        {result && (
          <Card
            className={`p-6 ${
              result === "correct"
                ? "bg-green-500/10 border-green-500/30"
                : "bg-destructive/10 border-destructive/30"
            }`}
            data-testid="quiz-result"
          >
            <div className="flex items-start gap-3">
              {result === "correct" ? (
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
              )}
              <div className="space-y-2">
                <h3 className="font-bold text-lg">
                  {result === "correct" ? "¡Correcto!" : "Incorrecto"}
                </h3>
                <p className="text-sm">
                  {result === "correct"
                    ? "¡Excelente trabajo! Tu respuesta es correcta."
                    : `La respuesta correcta es ${problem.correctArea.toFixed(2)} unidades²`}
                </p>
                {result === "incorrect" && (
                  <p className="text-sm text-muted-foreground">
                    Tu respuesta: {parseFloat(userAnswer).toFixed(2)} unidades²
                  </p>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>

      <div className="h-96 md:h-auto">
        <ShapeDiagram shape={problem.shape} dimensions={problem.dimensions} />
      </div>
    </div>
  );
}

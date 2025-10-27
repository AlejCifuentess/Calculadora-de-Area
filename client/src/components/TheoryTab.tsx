import { Card } from "@/components/ui/card";
import { Circle, Triangle, Square } from "lucide-react";

const formulas = [
  {
    name: "CÍRCULO",
    icon: Circle,
    formula: "Área = π × radio²",
    example: "radio = 3 → Área = 3.1416 × 9 ≈ 28.27",
  },
  {
    name: "TRIÁNGULO",
    icon: Triangle,
    formula: "Área = (base × altura) / 2",
    example: "base = 4, altura = 5 → Área = (4 × 5) / 2 = 10",
  },
  {
    name: "RECTÁNGULO",
    icon: Square,
    formula: "Área = base × altura",
    example: "base = 6, altura = 3 → Área = 18",
  },
];

export default function TheoryTab() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-bold">Fórmulas de Áreas</h2>
        <p className="text-sm text-muted-foreground">
          Aprende las fórmulas básicas para calcular el área de diferentes figuras geométricas.
        </p>
      </div>

      {formulas.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.name} className="p-6 space-y-4" data-testid={`card-formula-${item.name.toLowerCase()}`}>
            <div className="flex items-center gap-3">
              <Icon className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-bold">{item.name}</h3>
            </div>

            <div className="space-y-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Fórmula:</p>
                <p className="text-lg font-mono">{item.formula}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Ejemplo:</p>
                <p className="text-base">{item.example}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

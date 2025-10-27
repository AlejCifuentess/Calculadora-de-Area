import { Card } from "@/components/ui/card";
import { Circle, Triangle, Square, Diamond, Hexagon, Pentagon } from "lucide-react";

const formulas = [
  {
    name: "CÍRCULO",
    icon: Circle,
    areaFormula: "Área = π × radio²",
    perimeterFormula: "Perímetro = 2π × radio",
    example: "radio = 3 → Área = 28.27, Perímetro = 18.85",
  },
  {
    name: "TRIÁNGULO",
    icon: Triangle,
    areaFormula: "Área = (base × altura) / 2",
    perimeterFormula: "Perímetro = lado1 + lado2 + lado3",
    example: "base = 4, altura = 5 → Área = 10",
  },
  {
    name: "RECTÁNGULO",
    icon: Square,
    areaFormula: "Área = base × altura",
    perimeterFormula: "Perímetro = 2(base + altura)",
    example: "base = 6, altura = 3 → Área = 18, Perímetro = 18",
  },
  {
    name: "TRAPECIO ISÓSCELES",
    icon: Diamond,
    areaFormula: "Área = ((base mayor + base menor) × altura) / 2",
    perimeterFormula: "Perímetro = base mayor + base menor + 2 × lado",
    example: "base mayor = 6, base menor = 4, altura = 3, lado = 4 → Área = 15",
  },
  {
    name: "PARALELOGRAMO",
    icon: Diamond,
    areaFormula: "Área = base × altura",
    perimeterFormula: "Perímetro = 2(base + lado)",
    example: "base = 5, altura = 4 → Área = 20",
  },
  {
    name: "ELIPSE",
    icon: Circle,
    areaFormula: "Área = π × semieje mayor × semieje menor",
    perimeterFormula: "Perímetro ≈ π(a + b) × [1 + 3h/(10 + √(4 - 3h))]",
    example: "semieje mayor = 5, semieje menor = 3 → Área ≈ 47.12",
  },
  {
    name: "PENTÁGONO REGULAR",
    icon: Pentagon,
    areaFormula: "Área = (perímetro × apotema) / 2",
    perimeterFormula: "Perímetro = 5 × lado",
    example: "lado = 4 → Área ≈ 27.53, Perímetro = 20",
  },
  {
    name: "HEXÁGONO REGULAR",
    icon: Hexagon,
    areaFormula: "Área = (3√3 / 2) × lado²",
    perimeterFormula: "Perímetro = 6 × lado",
    example: "lado = 4 → Área ≈ 41.57, Perímetro = 24",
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
                <p className="text-sm font-medium text-muted-foreground mb-1">Fórmula de Área:</p>
                <p className="text-lg font-mono">{item.areaFormula}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Fórmula de Perímetro:</p>
                <p className="text-base font-mono">{item.perimeterFormula}</p>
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

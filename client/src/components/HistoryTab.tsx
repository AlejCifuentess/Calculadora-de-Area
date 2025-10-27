import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Clock } from "lucide-react";
import type { CalculationHistory, Shape } from "@shared/schema";

type HistoryTabProps = {
  history: CalculationHistory[];
  onClear: () => void;
};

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

export default function HistoryTab({ history, onClear }: HistoryTabProps) {
  if (history.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <Clock className="w-16 h-16 mx-auto text-muted-foreground/50" />
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-muted-foreground">
            No hay cálculos en el historial
          </h3>
          <p className="text-sm text-muted-foreground">
            Los cálculos que realices aparecerán aquí
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold">Historial de Cálculos</h2>
          <p className="text-sm text-muted-foreground">
            {history.length} {history.length === 1 ? "cálculo" : "cálculos"} registrados
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          data-testid="button-clear-history"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Limpiar
        </Button>
      </div>

      <div className="space-y-4">
        {history.slice().reverse().map((item) => (
          <Card key={item.id} className="p-4" data-testid={`history-item-${item.id}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold">{shapeLabels[item.shape]}</h3>
                  <span className="text-xs text-muted-foreground">
                    {new Date(item.timestamp).toLocaleString("es-ES", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Dimensiones:</p>
                    <p className="font-mono">
                      {Object.entries(item.dimensions)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Resultados:</p>
                    <p className="font-mono">
                      Área: {item.area.toFixed(2)} u²
                    </p>
                    <p className="font-mono">
                      Perímetro: {item.perimeter.toFixed(2)} u
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

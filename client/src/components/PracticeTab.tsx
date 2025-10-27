import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ShapeDiagram from "./ShapeDiagram";
import { Calculator, CheckCircle, AlertCircle } from "lucide-react";

type Shape = "circle" | "triangle" | "rectangle";

const shapeLabels = {
  circle: "Círculo",
  triangle: "Triángulo",
  rectangle: "Rectángulo",
};

export default function PracticeTab() {
  const [shape, setShape] = useState<Shape>("circle");
  const [dimensions, setDimensions] = useState<Record<string, string>>({
    radius: "",
  });
  const [result, setResult] = useState<{ area: number; formula: string } | null>(null);
  const [error, setError] = useState<string>("");

  const handleShapeChange = (newShape: Shape) => {
    setShape(newShape);
    setResult(null);
    setError("");
    
    if (newShape === "circle") {
      setDimensions({ radius: "" });
    } else {
      setDimensions({ base: "", height: "" });
    }
  };

  const handleDimensionChange = (key: string, value: string) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const calculateArea = () => {
    setError("");
    
    try {
      if (shape === "circle") {
        const radius = parseFloat(dimensions.radius);
        if (isNaN(radius) || radius <= 0) {
          setError("Por favor, ingresa un radio válido mayor a 0");
          setResult(null);
          return;
        }
        const area = Math.PI * radius * radius;
        setResult({
          area,
          formula: `π × ${radius}² = ${area.toFixed(2)}`,
        });
      } else {
        const base = parseFloat(dimensions.base);
        const height = parseFloat(dimensions.height);
        
        if (isNaN(base) || base <= 0 || isNaN(height) || height <= 0) {
          setError("Por favor, ingresa valores válidos mayores a 0");
          setResult(null);
          return;
        }
        
        if (shape === "triangle") {
          const area = (base * height) / 2;
          setResult({
            area,
            formula: `(${base} × ${height}) / 2 = ${area.toFixed(2)}`,
          });
        } else {
          const area = base * height;
          setResult({
            area,
            formula: `${base} × ${height} = ${area.toFixed(2)}`,
          });
        }
      }
    } catch (err) {
      setError("¡Error! Ingresa valores numéricos válidos.");
      setResult(null);
    }
  };

  const getDimensionsForDiagram = (): Record<string, number> => {
    const dims: Record<string, number> = {};
    
    Object.entries(dimensions).forEach(([key, value]) => {
      const num = parseFloat(value);
      if (!isNaN(num) && num > 0) {
        dims[key] = num;
      }
    });
    
    if (shape === "circle" && !dims.radius) {
      dims.radius = 50;
    } else if (shape !== "circle") {
      if (!dims.base) dims.base = 80;
      if (!dims.height) dims.height = 60;
    }
    
    return dims;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="shape-select" className="text-sm font-medium">
            Selecciona una figura:
          </Label>
          <Select value={shape} onValueChange={(value) => handleShapeChange(value as Shape)}>
            <SelectTrigger id="shape-select" className="h-12" data-testid="select-shape">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="circle" data-testid="option-circle">Círculo</SelectItem>
              <SelectItem value="triangle" data-testid="option-triangle">Triángulo</SelectItem>
              <SelectItem value="rectangle" data-testid="option-rectangle">Rectángulo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {shape === "circle" ? (
            <div className="space-y-2">
              <Label htmlFor="radius" className="text-sm font-medium">
                Radio:
              </Label>
              <Input
                id="radius"
                type="number"
                placeholder="Ej: 5"
                value={dimensions.radius}
                onChange={(e) => handleDimensionChange("radius", e.target.value)}
                className="h-12"
                min="0"
                step="0.1"
                data-testid="input-radius"
              />
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="base" className="text-sm font-medium">
                  Base:
                </Label>
                <Input
                  id="base"
                  type="number"
                  placeholder="Ej: 8"
                  value={dimensions.base}
                  onChange={(e) => handleDimensionChange("base", e.target.value)}
                  className="h-12"
                  min="0"
                  step="0.1"
                  data-testid="input-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height" className="text-sm font-medium">
                  Altura:
                </Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="Ej: 6"
                  value={dimensions.height}
                  onChange={(e) => handleDimensionChange("height", e.target.value)}
                  className="h-12"
                  min="0"
                  step="0.1"
                  data-testid="input-height"
                />
              </div>
            </>
          )}
        </div>

        <Button
          onClick={calculateArea}
          className="w-full h-12 text-base font-medium"
          data-testid="button-calculate"
        >
          <Calculator className="w-4 h-4 mr-2" />
          Calcular Área
        </Button>

        {error && (
          <Card className="p-4 bg-destructive/10 border-destructive/30" data-testid="error-message">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          </Card>
        )}

        {result && (
          <Card className="p-6 bg-primary/5 border-primary/30" data-testid="result-card">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">Resultado</h3>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Cálculo:</p>
                <p className="font-mono text-base">{result.formula}</p>
              </div>
              
              <div className="pt-2 border-t">
                <p className="text-sm text-muted-foreground mb-1">
                  Área del {shapeLabels[shape].toLowerCase()}:
                </p>
                <p className="text-xl font-bold text-primary" data-testid="text-area-result">
                  {result.area.toFixed(2)} unidades²
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      <div className="h-96 md:h-auto">
        <ShapeDiagram shape={shape} dimensions={getDimensionsForDiagram()} />
      </div>
    </div>
  );
}

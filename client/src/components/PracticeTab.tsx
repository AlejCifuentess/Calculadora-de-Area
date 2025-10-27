import { useState, useEffect } from "react";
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
import UnitConverter from "./UnitConverter";
import { Calculator, CheckCircle, AlertCircle } from "lucide-react";
import type { Shape, CalculationHistory } from "@shared/schema";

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

const shapeInputs: Record<Shape, Array<{ key: string; label: string; placeholder: string }>> = {
  circle: [{ key: "radius", label: "Radio", placeholder: "Ej: 5" }],
  triangle: [
    { key: "base", label: "Base", placeholder: "Ej: 8" },
    { key: "height", label: "Altura", placeholder: "Ej: 6" },
  ],
  rectangle: [
    { key: "base", label: "Base", placeholder: "Ej: 8" },
    { key: "height", label: "Altura", placeholder: "Ej: 6" },
  ],
  trapezoid: [
    { key: "base1", label: "Base Mayor", placeholder: "Ej: 10" },
    { key: "base2", label: "Base Menor", placeholder: "Ej: 6" },
    { key: "height", label: "Altura", placeholder: "Ej: 4" },
    { key: "side", label: "Lado (para perímetro)", placeholder: "Ej: 5" },
  ],
  parallelogram: [
    { key: "base", label: "Base", placeholder: "Ej: 8" },
    { key: "height", label: "Altura", placeholder: "Ej: 5" },
    { key: "side", label: "Lado (para perímetro)", placeholder: "Ej: 6" },
  ],
  ellipse: [
    { key: "semiMajor", label: "Semieje Mayor", placeholder: "Ej: 7" },
    { key: "semiMinor", label: "Semieje Menor", placeholder: "Ej: 4" },
  ],
  pentagon: [{ key: "sideLength", label: "Lado", placeholder: "Ej: 5" }],
  hexagon: [{ key: "sideLength", label: "Lado", placeholder: "Ej: 5" }],
};

type PracticeTabProps = {
  onAddToHistory?: (calculation: CalculationHistory) => void;
};

export default function PracticeTab({ onAddToHistory }: PracticeTabProps) {
  const [shape, setShape] = useState<Shape>("circle");
  const [dimensions, setDimensions] = useState<Record<string, string>>({
    radius: "",
  });
  const [result, setResult] = useState<{ area: number; perimeter: number; areaFormula: string; perimeterFormula: string } | null>(null);
  const [error, setError] = useState<string>("");

  const handleShapeChange = (newShape: Shape) => {
    setShape(newShape);
    setResult(null);
    setError("");
    
    const newDimensions: Record<string, string> = {};
    shapeInputs[newShape].forEach((input) => {
      newDimensions[input.key] = "";
    });
    setDimensions(newDimensions);
  };

  const handleDimensionChange = (key: string, value: string) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const calculateArea = () => {
    setError("");
    
    try {
      const dims: Record<string, number> = {};
      let hasError = false;
      
      shapeInputs[shape].forEach((input) => {
        const value = parseFloat(dimensions[input.key]);
        if (!input.label.includes("para perímetro")) {
          if (isNaN(value) || value <= 0) {
            hasError = true;
          }
        }
        if (!isNaN(value) && value > 0) {
          dims[input.key] = value;
        }
      });
      
      if (hasError) {
        setError("Por favor, ingresa valores válidos mayores a 0 en todos los campos requeridos");
        setResult(null);
        return;
      }
      
      let area = 0;
      let perimeter = 0;
      let areaFormula = "";
      let perimeterFormula = "";
      
      switch (shape) {
        case "circle":
          area = Math.PI * dims.radius * dims.radius;
          perimeter = 2 * Math.PI * dims.radius;
          areaFormula = `π × ${dims.radius}² = ${area.toFixed(2)}`;
          perimeterFormula = `2π × ${dims.radius} = ${perimeter.toFixed(2)}`;
          break;
          
        case "triangle":
          area = (dims.base * dims.height) / 2;
          areaFormula = `(${dims.base} × ${dims.height}) / 2 = ${area.toFixed(2)}`;
          perimeter = 0;
          perimeterFormula = "Se requieren las medidas de los 3 lados";
          break;
          
        case "rectangle":
          area = dims.base * dims.height;
          perimeter = 2 * (dims.base + dims.height);
          areaFormula = `${dims.base} × ${dims.height} = ${area.toFixed(2)}`;
          perimeterFormula = `2(${dims.base} + ${dims.height}) = ${perimeter.toFixed(2)}`;
          break;
          
        case "trapezoid":
          area = ((dims.base1 + dims.base2) * dims.height) / 2;
          areaFormula = `((${dims.base1} + ${dims.base2}) × ${dims.height}) / 2 = ${area.toFixed(2)}`;
          if (dims.side) {
            perimeter = dims.base1 + dims.base2 + 2 * dims.side;
            perimeterFormula = `${dims.base1} + ${dims.base2} + 2(${dims.side}) = ${perimeter.toFixed(2)}`;
          } else {
            perimeter = 0;
            perimeterFormula = "Ingresa la medida del lado para calcular";
          }
          break;
          
        case "parallelogram":
          area = dims.base * dims.height;
          areaFormula = `${dims.base} × ${dims.height} = ${area.toFixed(2)}`;
          if (dims.side) {
            perimeter = 2 * (dims.base + dims.side);
            perimeterFormula = `2(${dims.base} + ${dims.side}) = ${perimeter.toFixed(2)}`;
          } else {
            perimeter = 0;
            perimeterFormula = "Ingresa la medida del lado para calcular";
          }
          break;
          
        case "ellipse":
          area = Math.PI * dims.semiMajor * dims.semiMinor;
          areaFormula = `π × ${dims.semiMajor} × ${dims.semiMinor} = ${area.toFixed(2)}`;
          const h = ((dims.semiMajor - dims.semiMinor) ** 2) / ((dims.semiMajor + dims.semiMinor) ** 2);
          perimeter = Math.PI * (dims.semiMajor + dims.semiMinor) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
          perimeterFormula = `Aproximado = ${perimeter.toFixed(2)}`;
          break;
          
        case "pentagon":
          const apothem5 = dims.sideLength / (2 * Math.tan(Math.PI / 5));
          perimeter = 5 * dims.sideLength;
          area = (perimeter * apothem5) / 2;
          areaFormula = `(5 × ${dims.sideLength} × ${apothem5.toFixed(2)}) / 2 = ${area.toFixed(2)}`;
          perimeterFormula = `5 × ${dims.sideLength} = ${perimeter.toFixed(2)}`;
          break;
          
        case "hexagon":
          area = (3 * Math.sqrt(3) / 2) * dims.sideLength * dims.sideLength;
          perimeter = 6 * dims.sideLength;
          areaFormula = `(3√3 / 2) × ${dims.sideLength}² = ${area.toFixed(2)}`;
          perimeterFormula = `6 × ${dims.sideLength} = ${perimeter.toFixed(2)}`;
          break;
      }
      
      setResult({ area, perimeter, areaFormula, perimeterFormula });
      
      if (onAddToHistory) {
        onAddToHistory({
          id: Date.now().toString(),
          shape,
          dimensions: dims,
          area,
          perimeter,
          timestamp: Date.now(),
        });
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
    } else if (shape === "triangle" || shape === "rectangle") {
      if (!dims.base) dims.base = 80;
      if (!dims.height) dims.height = 60;
    } else if (shape === "trapezoid") {
      if (!dims.base1) dims.base1 = 80;
      if (!dims.base2) dims.base2 = 50;
      if (!dims.height) dims.height = 60;
    } else if (shape === "parallelogram") {
      if (!dims.base) dims.base = 80;
      if (!dims.height) dims.height = 60;
      if (!dims.side) dims.side = 70;
    } else if (shape === "ellipse") {
      if (!dims.semiMajor) dims.semiMajor = 70;
      if (!dims.semiMinor) dims.semiMinor = 40;
    } else if (shape === "pentagon" || shape === "hexagon") {
      if (!dims.sideLength) dims.sideLength = 60;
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
              {Object.entries(shapeLabels).map(([key, label]) => (
                <SelectItem key={key} value={key} data-testid={`option-${key}`}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {shapeInputs[shape].map((input) => (
            <div key={input.key} className="space-y-2">
              <Label htmlFor={input.key} className="text-sm font-medium">
                {input.label}:
              </Label>
              <Input
                id={input.key}
                type="number"
                placeholder={input.placeholder}
                value={dimensions[input.key] || ""}
                onChange={(e) => handleDimensionChange(input.key, e.target.value)}
                className="h-12"
                min="0"
                step="0.1"
                data-testid={`input-${input.key}`}
              />
            </div>
          ))}
        </div>

        <Button
          onClick={calculateArea}
          className="w-full h-12 text-base font-medium"
          data-testid="button-calculate"
        >
          <Calculator className="w-4 h-4 mr-2" />
          Calcular Área y Perímetro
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
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">Resultado</h3>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Área - Cálculo:</p>
                  <p className="font-mono text-base">{result.areaFormula}</p>
                </div>
                
                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground mb-1">
                    Área del {shapeLabels[shape].toLowerCase()}:
                  </p>
                  <p className="text-xl font-bold text-primary" data-testid="text-area-result">
                    {result.area.toFixed(2)} unidades²
                  </p>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground mb-1">Perímetro - Cálculo:</p>
                  <p className="font-mono text-base">{result.perimeterFormula}</p>
                </div>
                
                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground mb-1">
                    Perímetro del {shapeLabels[shape].toLowerCase()}:
                  </p>
                  {result.perimeter > 0 ? (
                    <p className="text-xl font-bold text-primary" data-testid="text-perimeter-result">
                      {result.perimeter.toFixed(2)} unidades
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground italic" data-testid="text-perimeter-unavailable">
                      {result.perimeterFormula}
                    </p>
                  )}
                </div>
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

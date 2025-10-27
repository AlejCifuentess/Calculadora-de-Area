import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type Unit = "m2" | "cm2" | "mm2" | "km2" | "in2" | "ft2" | "yd2";

const unitLabels: Record<Unit, string> = {
  m2: "Metros cuadrados (m²)",
  cm2: "Centímetros cuadrados (cm²)",
  mm2: "Milímetros cuadrados (mm²)",
  km2: "Kilómetros cuadrados (km²)",
  in2: "Pulgadas cuadradas (in²)",
  ft2: "Pies cuadrados (ft²)",
  yd2: "Yardas cuadradas (yd²)",
};

const conversionFactors: Record<Unit, number> = {
  m2: 1,
  cm2: 10000,
  mm2: 1000000,
  km2: 0.000001,
  in2: 1550.0031,
  ft2: 10.7639,
  yd2: 1.19599,
};

type UnitConverterProps = {
  area: number;
  perimeter: number;
};

export default function UnitConverter({ area, perimeter }: UnitConverterProps) {
  const [selectedUnit, setSelectedUnit] = useState<Unit>("m2");

  const convertArea = (value: number, unit: Unit): number => {
    return value * conversionFactors[unit];
  };

  const convertPerimeter = (value: number, unit: Unit): number => {
    return value * Math.sqrt(conversionFactors[unit]);
  };

  return (
    <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
      <div className="space-y-2">
        <Label htmlFor="unit-select" className="text-sm font-medium">
          Convertir a:
        </Label>
        <Select value={selectedUnit} onValueChange={(value) => setSelectedUnit(value as Unit)}>
          <SelectTrigger id="unit-select" className="h-10" data-testid="select-unit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(unitLabels).map(([key, label]) => (
              <SelectItem key={key} value={key} data-testid={`option-unit-${key}`}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Área:</p>
          <p className="font-mono text-sm" data-testid="text-converted-area">
            {convertArea(area, selectedUnit).toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {selectedUnit === "m2" && "m²"}
            {selectedUnit === "cm2" && "cm²"}
            {selectedUnit === "mm2" && "mm²"}
            {selectedUnit === "km2" && "km²"}
            {selectedUnit === "in2" && "in²"}
            {selectedUnit === "ft2" && "ft²"}
            {selectedUnit === "yd2" && "yd²"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Perímetro:</p>
          <p className="font-mono text-sm" data-testid="text-converted-perimeter">
            {convertPerimeter(perimeter, selectedUnit).toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {selectedUnit === "m2" && "m"}
            {selectedUnit === "cm2" && "cm"}
            {selectedUnit === "mm2" && "mm"}
            {selectedUnit === "km2" && "km"}
            {selectedUnit === "in2" && "in"}
            {selectedUnit === "ft2" && "ft"}
            {selectedUnit === "yd2" && "yd"}
          </p>
        </div>
      </div>
    </div>
  );
}

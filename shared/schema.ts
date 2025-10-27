import { z } from "zod";

export const calculateAreaSchema = z.object({
  shape: z.enum(["circle", "triangle", "rectangle", "trapezoid", "parallelogram", "ellipse", "pentagon", "hexagon"]),
  dimensions: z.record(z.string(), z.number().positive()),
});

export type CalculateAreaRequest = z.infer<typeof calculateAreaSchema>;
export type CalculateAreaResponse = {
  area: number;
  perimeter: number;
  formula: string;
  perimeterFormula: string;
};

export type Shape = "circle" | "triangle" | "rectangle" | "trapezoid" | "parallelogram" | "ellipse" | "pentagon" | "hexagon";

export type CalculationHistory = {
  id: string;
  shape: Shape;
  dimensions: Record<string, number>;
  area: number;
  perimeter: number;
  timestamp: number;
};

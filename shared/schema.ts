import { z } from "zod";

export const calculateAreaSchema = z.object({
  shape: z.enum(["circle", "triangle", "rectangle"]),
  dimensions: z.record(z.string(), z.number().positive()),
});

export type CalculateAreaRequest = z.infer<typeof calculateAreaSchema>;
export type CalculateAreaResponse = {
  area: number;
  formula: string;
};

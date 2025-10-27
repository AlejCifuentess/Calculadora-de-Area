import type { Shape } from "@shared/schema";

type ShapeDiagramProps = {
  shape: Shape;
  dimensions: Record<string, number>;
};

export default function ShapeDiagram({ shape, dimensions }: ShapeDiagramProps) {
  const radius = dimensions.radius || 50;
  const base = dimensions.base || 80;
  const height = dimensions.height || 60;
  const base1 = dimensions.base1 || 80;
  const base2 = dimensions.base2 || 50;
  const side = dimensions.side || 70;
  const sideLength = dimensions.sideLength || 60;
  const semiMajor = dimensions.semiMajor || 70;
  const semiMinor = dimensions.semiMinor || 40;

  const scaleCircle = Math.min(100 / radius, 3);
  const scaledRadius = radius * scaleCircle;

  const scaleRect = Math.min(150 / Math.max(base, height), 2);
  const scaledBase = base * scaleRect;
  const scaledHeight = height * scaleRect;

  const scaleTrap = Math.min(150 / Math.max(base1, base2, height), 2);
  const scaledBase1 = base1 * scaleTrap;
  const scaledBase2 = base2 * scaleTrap;
  const scaledTrapHeight = height * scaleTrap;

  const scaleEllipse = Math.min(100 / Math.max(semiMajor, semiMinor), 2);
  const scaledSemiMajor = semiMajor * scaleEllipse;
  const scaledSemiMinor = semiMinor * scaleEllipse;

  const scalePoly = Math.min(100 / sideLength, 2);
  const scaledSide = sideLength * scalePoly;

  return (
    <div className="w-full h-full flex items-center justify-center bg-muted/30 rounded-lg p-8" data-testid="diagram-container">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full max-w-md max-h-md"
        style={{ maxHeight: "400px" }}
      >
        {shape === "circle" && (
          <g>
            <circle
              cx="150"
              cy="150"
              r={scaledRadius}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-circle"
            />
            <line
              x1="150"
              y1="150"
              x2={150 + scaledRadius}
              y2="150"
              stroke="hsl(var(--foreground))"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text
              x={150 + scaledRadius / 2}
              y="140"
              textAnchor="middle"
              fontSize="14"
              fontWeight="500"
              fill="hsl(var(--foreground))"
            >
              r = {radius}
            </text>
            <circle cx="150" cy="150" r="3" fill="hsl(var(--foreground))" />
          </g>
        )}

        {shape === "triangle" && (
          <g>
            <polygon
              points={`${150 - scaledBase / 2},${150 + scaledHeight / 2} ${150 + scaledBase / 2},${150 + scaledHeight / 2} ${150 - scaledBase / 2},${150 - scaledHeight / 2}`}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-triangle"
            />
            <line
              x1={150 - scaledBase / 2}
              y1={150 + scaledHeight / 2 + 15}
              x2={150 + scaledBase / 2}
              y2={150 + scaledHeight / 2 + 15}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2}
              y1={150 + scaledHeight / 2 + 12}
              x2={150 - scaledBase / 2}
              y2={150 + scaledHeight / 2 + 18}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 + scaledBase / 2}
              y1={150 + scaledHeight / 2 + 12}
              x2={150 + scaledBase / 2}
              y2={150 + scaledHeight / 2 + 18}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <text
              x="150"
              y={150 + scaledHeight / 2 + 32}
              textAnchor="middle"
              fontSize="14"
              fontWeight="500"
              fill="hsl(var(--foreground))"
            >
              base = {base}
            </text>
            <line
              x1={150 - scaledBase / 2 - 15}
              y1={150 - scaledHeight / 2}
              x2={150 - scaledBase / 2 - 15}
              y2={150 + scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2 - 18}
              y1={150 - scaledHeight / 2}
              x2={150 - scaledBase / 2 - 12}
              y2={150 - scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2 - 18}
              y1={150 + scaledHeight / 2}
              x2={150 - scaledBase / 2 - 12}
              y2={150 + scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <text
              x={150 - scaledBase / 2 - 35}
              y="155"
              textAnchor="middle"
              fontSize="14"
              fontWeight="500"
              fill="hsl(var(--foreground))"
            >
              h = {height}
            </text>
          </g>
        )}

        {shape === "rectangle" && (
          <g>
            <rect
              x={150 - scaledBase / 2}
              y={150 - scaledHeight / 2}
              width={scaledBase}
              height={scaledHeight}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-rectangle"
            />
            <line
              x1={150 - scaledBase / 2}
              y1={150 + scaledHeight / 2 + 15}
              x2={150 + scaledBase / 2}
              y2={150 + scaledHeight / 2 + 15}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2}
              y1={150 + scaledHeight / 2 + 12}
              x2={150 - scaledBase / 2}
              y2={150 + scaledHeight / 2 + 18}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 + scaledBase / 2}
              y1={150 + scaledHeight / 2 + 12}
              x2={150 + scaledBase / 2}
              y2={150 + scaledHeight / 2 + 18}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <text
              x="150"
              y={150 + scaledHeight / 2 + 32}
              textAnchor="middle"
              fontSize="14"
              fontWeight="500"
              fill="hsl(var(--foreground))"
            >
              base = {base}
            </text>
            <line
              x1={150 - scaledBase / 2 - 15}
              y1={150 - scaledHeight / 2}
              x2={150 - scaledBase / 2 - 15}
              y2={150 + scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2 - 18}
              y1={150 - scaledHeight / 2}
              x2={150 - scaledBase / 2 - 12}
              y2={150 - scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <line
              x1={150 - scaledBase / 2 - 18}
              y1={150 + scaledHeight / 2}
              x2={150 - scaledBase / 2 - 12}
              y2={150 + scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
            />
            <text
              x={150 - scaledBase / 2 - 35}
              y="155"
              textAnchor="middle"
              fontSize="14"
              fontWeight="500"
              fill="hsl(var(--foreground))"
            >
              h = {height}
            </text>
          </g>
        )}

        {shape === "trapezoid" && (
          <g>
            <polygon
              points={`${150 - scaledBase1 / 2},${150 + scaledTrapHeight / 2} ${150 + scaledBase1 / 2},${150 + scaledTrapHeight / 2} ${150 + scaledBase2 / 2},${150 - scaledTrapHeight / 2} ${150 - scaledBase2 / 2},${150 - scaledTrapHeight / 2}`}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-trapezoid"
            />
            <text x="150" y={150 + scaledTrapHeight / 2 + 25} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              b1 = {base1}
            </text>
            <text x="150" y={150 - scaledTrapHeight / 2 - 10} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              b2 = {base2}
            </text>
            <text x={150 - Math.max(scaledBase1, scaledBase2) / 2 - 25} y="155" textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              h = {height}
            </text>
          </g>
        )}

        {shape === "parallelogram" && (
          <g>
            <polygon
              points={`${150 - scaledBase / 2},${150 + scaledHeight / 2} ${150 + scaledBase / 2},${150 + scaledHeight / 2} ${150 + scaledBase / 2 + 20},${150 - scaledHeight / 2} ${150 - scaledBase / 2 + 20},${150 - scaledHeight / 2}`}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-parallelogram"
            />
            <line
              x1={150 - scaledBase / 2 + 20}
              y1={150 - scaledHeight / 2}
              x2={150 - scaledBase / 2 + 20}
              y2={150 + scaledHeight / 2}
              stroke="hsl(var(--foreground))"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            <text x="150" y={150 + scaledHeight / 2 + 25} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              base = {base}
            </text>
            <text x={150 - scaledBase / 2} y="155" textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              h = {height}
            </text>
          </g>
        )}

        {shape === "ellipse" && (
          <g>
            <ellipse
              cx="150"
              cy="150"
              rx={scaledSemiMajor}
              ry={scaledSemiMinor}
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-ellipse"
            />
            <line
              x1="150"
              y1="150"
              x2={150 + scaledSemiMajor}
              y2="150"
              stroke="hsl(var(--foreground))"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <line
              x1="150"
              y1="150"
              x2="150"
              y2={150 + scaledSemiMinor}
              stroke="hsl(var(--foreground))"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text x={150 + scaledSemiMajor / 2} y="140" textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              a = {semiMajor}
            </text>
            <text x="165" y={150 + scaledSemiMinor / 2} textAnchor="start" fontSize="12" fill="hsl(var(--foreground))">
              b = {semiMinor}
            </text>
          </g>
        )}

        {shape === "pentagon" && (
          <g>
            <polygon
              points={
                Array.from({ length: 5 }, (_, i) => {
                  const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                  return `${150 + scaledSide * Math.cos(angle)},${150 + scaledSide * Math.sin(angle)}`;
                }).join(" ")
              }
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-pentagon"
            />
            <text x="150" y={150 + scaledSide + 25} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              lado = {sideLength}
            </text>
          </g>
        )}

        {shape === "hexagon" && (
          <g>
            <polygon
              points={
                Array.from({ length: 6 }, (_, i) => {
                  const angle = (i * 2 * Math.PI) / 6;
                  return `${150 + scaledSide * Math.cos(angle)},${150 + scaledSide * Math.sin(angle)}`;
                }).join(" ")
              }
              fill="hsl(var(--primary) / 0.2)"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              data-testid="shape-hexagon"
            />
            <text x="150" y={150 + scaledSide + 25} textAnchor="middle" fontSize="12" fill="hsl(var(--foreground))">
              lado = {sideLength}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

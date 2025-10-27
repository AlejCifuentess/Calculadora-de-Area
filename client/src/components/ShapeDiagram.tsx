type ShapeDiagramProps = {
  shape: "circle" | "triangle" | "rectangle";
  dimensions: Record<string, number>;
};

export default function ShapeDiagram({ shape, dimensions }: ShapeDiagramProps) {
  const radius = dimensions.radius || 50;
  const base = dimensions.base || 80;
  const height = dimensions.height || 60;

  const scaleCircle = Math.min(100 / radius, 3);
  const scaledRadius = radius * scaleCircle;

  const scaleRect = Math.min(150 / Math.max(base, height), 2);
  const scaledBase = base * scaleRect;
  const scaledHeight = height * scaleRect;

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
      </svg>
    </div>
  );
}

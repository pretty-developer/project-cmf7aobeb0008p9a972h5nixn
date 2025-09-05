interface PipeProps {
  x: number
  gapY: number
  gapSize: number
  width: number
}

export function Pipe({ x, gapY, gapSize, width }: PipeProps) {
  return (
    <div className="absolute z-10">
      {/* Top pipe */}
      <div
        className="absolute rounded-b-lg shadow-lg border-2 border-green-700"
        style={{
          left: x,
          top: 0,
          width: width,
          height: gapY,
          backgroundColor: 'hsl(var(--pipe))',
          background: 'linear-gradient(90deg, hsl(var(--pipe)), hsl(120 60% 40%))',
        }}
      >
        {/* Pipe cap */}
        <div
          className="absolute bottom-0 -left-1 rounded-b-lg border-2 border-green-700"
          style={{
            width: width + 8,
            height: 30,
            backgroundColor: 'hsl(120 60% 30%)',
            background: 'linear-gradient(90deg, hsl(120 60% 30%), hsl(120 60% 35%))',
          }}
        />
      </div>

      {/* Bottom pipe */}
      <div
        className="absolute rounded-t-lg shadow-lg border-2 border-green-700"
        style={{
          left: x,
          top: gapY + gapSize,
          width: width,
          height: 500 - (gapY + gapSize),
          backgroundColor: 'hsl(var(--pipe))',
          background: 'linear-gradient(90deg, hsl(var(--pipe)), hsl(120 60% 40%))',
        }}
      >
        {/* Pipe cap */}
        <div
          className="absolute top-0 -left-1 rounded-t-lg border-2 border-green-700"
          style={{
            width: width + 8,
            height: 30,
            backgroundColor: 'hsl(120 60% 30%)',
            background: 'linear-gradient(90deg, hsl(120 60% 30%), hsl(120 60% 35%))',
          }}
        />
      </div>
    </div>
  )
}
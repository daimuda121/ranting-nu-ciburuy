export function NuStarIcon({ className }: { className?: string }) {
  const stars = [
    { x: 50, y: 8, r: 4.2 },
    { x: 28, y: 14, r: 3.2 },
    { x: 12, y: 28, r: 3 },
    { x: 6, y: 48, r: 2.8 },
    { x: 12, y: 68, r: 3 },
    { x: 28, y: 82, r: 3.2 },
    { x: 72, y: 82, r: 3.2 },
    { x: 88, y: 68, r: 3 },
    { x: 94, y: 48, r: 2.8 },
  ];
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="4" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="currentColor" />
      ))}
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <NuStarIcon className={`h-11 w-11 shrink-0 ${light ? "text-white" : "text-nu-green"}`} />
      <div className="leading-tight text-left">
        <div className={`text-sm font-extrabold tracking-wide ${light ? "text-white" : "text-nu-green"}`}>
          RANTING NU
        </div>
        <div className={`text-xs font-semibold tracking-wide ${light ? "text-white/85" : "text-gray-600"}`}>
          DESA CIBURUY
        </div>
      </div>
    </div>
  );
}

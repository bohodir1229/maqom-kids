/** Adras/xonatlas uslubidagi to'lqinli naqsh tasmasi */
export default function IkatBand({ flip = false }: { flip?: boolean }) {
  const colors = ["#cf3b45", "#eaa030", "#1f9e96", "#1e63b0", "#b5408a"];
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className={`block h-6 w-full sm:h-8 ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      {colors.map((c, i) => (
        <path
          key={c}
          d={`M${i * 80} 0 h80 v40 h-80 Q${i * 80 + 22} 20 ${i * 80} 0Z`}
          fill={c}
        />
      ))}
      {colors.map((_, i) => (
        <path
          key={`f-${i}`}
          d={`M${i * 80 + 40} 8 l10 12 l-10 12 l-10 -12Z`}
          fill="#fbf4e6"
          opacity="0.85"
        />
      ))}
    </svg>
  );
}

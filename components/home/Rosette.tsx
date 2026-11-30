/** So'zana uslubidagi gul (rozetka) */
export default function Rosette({ className, color = "#cf3b45" }: { className?: string; color?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {petals.map((deg) => (
        <ellipse key={deg} cx="50" cy="22" rx="11" ry="20" fill={color} opacity="0.85" transform={`rotate(${deg} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="18" fill="#eaa030" />
      <circle cx="50" cy="50" r="9" fill="#fbf4e6" />
    </svg>
  );
}

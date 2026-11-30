import Tanbur from "@/components/mascots/Tanbur";
import Doiracha from "@/components/mascots/Doiracha";
import Nay from "@/components/mascots/Nay";

const MASCOTS = [
  { name: "Donishmand Tanbur", role: "Ustoz", Art: Tanbur, size: "h-32 sm:h-56", anim: "animate-bob-slow" },
  { name: "Sho‘x Doiracha", role: "Ritm murabbiyi", Art: Doiracha, size: "h-28 sm:h-52", anim: "animate-bob" },
  { name: "Nozik Nay", role: "Yo‘lko‘rsatuvchi", Art: Nay, size: "h-32 sm:h-56", anim: "animate-bob-late" },
];

export default function MascotTrio() {
  return (
    <ul className="flex items-end justify-center gap-1 sm:gap-10">
      {MASCOTS.map(({ name, role, Art, size, anim }) => (
        <li key={name} className="flex w-1/3 max-w-52 flex-col items-center">
          <Art className={`${size} w-auto drop-shadow-md ${anim}`} />
          <span className="mt-2 text-center text-[0.8rem] font-black leading-tight sm:text-lg">{name}</span>
          <span className="text-center text-[0.7rem] font-semibold opacity-70 sm:text-sm">{role}</span>
        </li>
      ))}
    </ul>
  );
}

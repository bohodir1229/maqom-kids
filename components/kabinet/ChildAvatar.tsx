import Tanbur from "@/components/mascots/Tanbur";
import Doiracha from "@/components/mascots/Doiracha";
import Nay from "@/components/mascots/Nay";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";
import { AVATARS, isAvatar } from "@/lib/children";

type Props = { avatar: string; className?: string };

/** Bolaning rasmi — maskot yoki cholg‘u (haqiqiy surat emas). */
export default function ChildAvatar({ avatar, className = "h-16 w-16" }: Props) {
  const id = isAvatar(avatar) ? avatar : "doiracha";
  const color = AVATARS.find((a) => a.id === id)?.color ?? "#eaa030";
  const inner = "h-[80%] w-[80%]";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white ${className}`}
      style={{ backgroundColor: `${color}33` }}
    >
      {id === "tanbur" && <Tanbur className={inner} />}
      {id === "doiracha" && <Doiracha className={inner} />}
      {id === "nay" && <Nay className={inner} />}
      {(id === "dutor" || id === "chang" || id === "karnay") && <InstrumentIcon id={id} className={inner} />}
    </span>
  );
}

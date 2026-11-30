"use client";

import { useActionState, useState } from "react";
import { addChild, type FormState } from "@/app/kabinet/actions";
import { AVATARS, NICK_MAX } from "@/lib/children";
import ChildAvatar from "./ChildAvatar";

export default function AddChildForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addChild, {});
  const [avatar, setAvatar] = useState<string>(AVATARS[1].id);
  const [formKey, setFormKey] = useState(0);
  const [seenOk, setSeenOk] = useState<FormState | null>(null);

  // Muvaffaqiyatli qo'shilgach formani tozalash (render paytida, effektsiz)
  if (state.ok && seenOk !== state) {
    setSeenOk(state);
    setFormKey((k) => k + 1);
  }

  return (
    <form key={formKey} action={action} className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 className="text-xl font-black">Bola qo‘shish</h2>
      <label className="flex flex-col gap-1 font-bold">
        Taxallus (haqiqiy ism shart emas)
        <input
          name="nickname"
          required
          maxLength={NICK_MAX}
          placeholder="Masalan: Quyoshcha"
          className="rounded-2xl border-4 border-cream-deep bg-cream px-4 py-3 text-lg font-bold outline-none focus:border-turquoise"
        />
      </label>
      <fieldset>
        <legend className="mb-2 font-bold">Rasm tanlang</legend>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {AVATARS.map((a) => (
            <label key={a.id} className="flex cursor-pointer flex-col items-center gap-1 text-sm font-bold">
              <input
                type="radio"
                name="avatar"
                value={a.id}
                checked={avatar === a.id}
                onChange={() => setAvatar(a.id)}
                className="peer sr-only"
              />
              <span className="rounded-full ring-turquoise ring-offset-2 peer-checked:ring-4 peer-focus-visible:ring-4">
                <ChildAvatar avatar={a.id} className="h-16 w-16" />
              </span>
              {a.label}
            </label>
          ))}
        </div>
      </fieldset>
      {state.error && <p className="font-bold text-pomegranate">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-full bg-turquoise px-6 py-3 text-lg font-black text-white shadow-[0_5px_0_rgba(42,35,80,0.2)] disabled:opacity-50"
      >
        {pending ? "Saqlanmoqda…" : "+ Qo‘shish"}
      </button>
    </form>
  );
}

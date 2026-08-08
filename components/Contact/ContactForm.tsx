"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage, type ContactFormState } from "./actions";
import SubmitButton from "./SubmitButton";
import StickerPanel from "./StickerPanel";

const initialState: ContactFormState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      revealRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [state]);

  return (
    <>
      <div className="max-w-[560px] mx-auto mt-24 border border-line rounded-[10px] overflow-hidden bg-charcoal">
        <form ref={formRef} action={formAction} className="p-11 text-left">
          <div className="mb-8">
            <label className="block font-mono text-[10.5px] tracking-[0.18em] uppercase text-muted mb-2.5">
              Name
            </label>
            <input type="text" name="name" required className="field-input" />
          </div>
          <div className="mb-8">
            <label className="block font-mono text-[10.5px] tracking-[0.18em] uppercase text-muted mb-2.5">
              Email
            </label>
            <input type="email" name="email" required className="field-input" />
          </div>
          <div className="mb-8">
            <label className="block font-mono text-[10.5px] tracking-[0.18em] uppercase text-muted mb-2.5">
              Message
            </label>
            <textarea name="message" rows={3} required className="field-input" />
          </div>

          <SubmitButton />

          {state.status !== "idle" && (
            <p
              role="status"
              className={`mt-4 font-mono text-xs min-h-4 ${
                state.status === "success" ? "text-cyan" : "text-orange"
              }`}
            >
              {state.message}
            </p>
          )}
        </form>
      </div>

      <div ref={revealRef} className={state.status === "success" ? "block reveal-in" : "hidden"}>
        <StickerPanel />
      </div>
    </>
  );
}

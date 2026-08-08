"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="submit-btn" disabled={pending} data-cursor="Send it">
      <span className="fill" />
      <span className="label">{pending ? "Sending…" : "Send Message"}</span>
    </button>
  );
}

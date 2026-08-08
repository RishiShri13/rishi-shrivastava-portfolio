"use server";

import { Resend } from "resend";
import { portfolio } from "@/data/portfolio";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in every field." };
  }
  if (!emailPattern.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (message.length > 5000) {
    return { status: "error", message: "Message is too long — please shorten it." };
  }

  const apiKey = process.env.RESEND_API_KEY;

  // No API key configured yet — let the form work in a friendly "demo mode"
  // instead of failing, so `npm run dev` works out of the box. See README.md
  // for how to enable real email delivery.
  if (!apiKey) {
    console.warn(
      "[contact form] RESEND_API_KEY is not set — running in demo mode, no email was sent."
    );
    return {
      status: "success",
      message:
        "Message received! (Demo mode: set RESEND_API_KEY in .env.local to enable real email delivery.)",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
      to: process.env.CONTACT_EMAIL || portfolio.contact.email,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("[contact form] Resend error:", error);
      return {
        status: "error",
        message: "Something went wrong sending your message. Please try emailing directly.",
      };
    }

    return { status: "success", message: "Message sent — thanks for reaching out!" };
  } catch (err) {
    console.error("[contact form] Unexpected error:", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try emailing directly.",
    };
  }
}

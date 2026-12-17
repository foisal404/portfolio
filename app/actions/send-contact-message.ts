"use server";

import nodemailer from "nodemailer";

const recipient = "foisalahmmed2@gmail.com";

export type ContactResult = { ok: boolean; message: string };

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(formData: FormData): Promise<ContactResult> {
  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const subject = readField(formData, "subject");
  const message = readField(formData, "message");

  if (!name || name.length > 100 || !subject || subject.length > 150 || /[\r\n]/.test(subject)
    || !message || message.length > 3000 || email.length > 254 || !/^[^\s@<>(),;]+@[^\s@<>(),;]+\.[^\s@<>(),;]+$/.test(email)) {
    return { ok: false, message: "Please enter your name, a valid email, a subject, and a message." };
  }

  const user = process.env.GMAIL_SMTP_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) {
    return { ok: false, message: "Email is currently unavailable. Please try again later." };
  }

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const delivery = await transport.sendMail({
      from: { name: "Portfolio contact", address: user },
      to: recipient,
      replyTo: { address: email, name: "" },
      subject,
      text: ["Name: " + name, "Email: " + email, "", message].join("\n"),
    });
    if (delivery.accepted.includes(recipient)) {
      return { ok: true, message: "Your message was sent." };
    }
  } catch {
    return { ok: false, message: "Your message could not be sent. Please try again." };
  }

  return { ok: false, message: "Your message could not be sent. Please try again." };
}

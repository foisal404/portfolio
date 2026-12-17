"use server";

import nodemailer from "nodemailer";
import contactData from "../../data/contact.json";

const { recipient, senderName, nameLabel, emailLabel } = contactData.delivery;
const { fields, messages } = contactData.ui.form;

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

  if (!name || name.length > fields.name.maxLength || !subject || subject.length > fields.subject.maxLength || /[\r\n]/.test(subject)
    || !message || message.length > fields.message.maxLength || email.length > fields.email.maxLength || !/^[^\s@<>(),;]+@[^\s@<>(),;]+\.[^\s@<>(),;]+$/.test(email)) {
    return { ok: false, message: messages.invalid };
  }

  const user = process.env.GMAIL_SMTP_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) {
    return { ok: false, message: messages.unavailable };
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
      from: { name: senderName, address: user },
      to: recipient,
      replyTo: { address: email, name: "" },
      subject,
      text: [nameLabel + ": " + name, emailLabel + ": " + email, "", message].join("\n"),
    });
    if (delivery.accepted.includes(recipient)) {
      return { ok: true, message: messages.success };
    }
  } catch {
    return { ok: false, message: messages.failure };
  }

  return { ok: false, message: messages.failure };
}

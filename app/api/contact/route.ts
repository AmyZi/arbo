import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
});

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const safeName = escapeHtml(name);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  // 1. Notification to you
  await transporter.sendMail({
    from: `"ArboWeb Website" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    replyTo: email, // hitting Reply goes to the visitor
    subject: `New inquiry from ${name}`,
    html: `<p><strong>${safeName}</strong> (${escapeHtml(email)})</p><p>${safeMessage}</p>`,
  });

  // 2. Auto-reply to the visitor
  await transporter.sendMail({
    from: `"ArboWeb" <${process.env.GMAIL_USER}>`,
    to: email,
    replyTo: process.env.GMAIL_USER,
    subject: `Tack ${name}, vi har tagit emot ditt meddelande`,
    text: `Hej ${name},\n\nTack för att du hörde av dig. Vi svarar inom 24 timmar.\n\nVänliga hälsningar,\nArboWeb`,
    html: autoReplyHtml(safeName, safeMessage),
  });

  return NextResponse.json({ ok: true });
}

function autoReplyHtml(name: string, message: string) {
  return `
<!DOCTYPE html>
<html lang="sv">
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;">
        <tr>
          <td style="padding:24px 32px;background:#111827;border-radius:8px 8px 0 0;">
            <span style="color:#ffffff;font-size:20px;font-weight:bold;">ArboWeb</span>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;color:#111827;font-size:16px;line-height:1.6;">
            <h1 style="margin:0 0 16px;font-size:22px;">Hej ${name}!</h1>
            <p style="margin:0 0 16px;">Tack för att du hörde av dig. Vi har tagit emot ditt meddelande och återkommer inom 24 timmar.</p>
            <p style="margin:0 0 8px;color:#6b7280;font-size:14px;">Ditt meddelande:</p>
            <blockquote style="margin:0 0 24px;padding:12px 16px;background:#f9fafb;border-left:4px solid #2563eb;">${message}</blockquote>
            <a href="https://www.arboweb.com/get-started"
               style="display:inline-block;padding:12px 24px;background:#2563eb;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:bold;">
              Boka en gratis genomgång
            </a>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 32px;color:#9ca3af;font-size:12px;">
            ArboWeb · Göteborg · <a href="https://www.arboweb.com" style="color:#9ca3af;">arboweb.com</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
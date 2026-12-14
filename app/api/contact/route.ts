import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (b.company) return NextResponse.json({ ok: true }); // honeypot: bots fill this field

  const d = { name: clip(b.name, 120), business: clip(b.business, 160), email: clip(b.email, 200), whatsapp: clip(b.whatsapp, 40), service: clip(b.service, 120), message: clip(b.message, 3000) };
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !d.service)
    return NextResponse.json({ error: 'Please enter your name, a valid email and choose a service.' }, { status: 400 });

  const text = `Name: ${d.name}\nBusiness: ${d.business}\nEmail: ${d.email}\nWhatsApp: ${d.whatsapp}\nService: ${d.service}\n\n${d.message}`;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO_EMAIL } = process.env;

  if (!SMTP_HOST || !CONTACT_TO_EMAIL) {
    console.log('[contact] SMTP not configured. New enquiry:\n' + text);
    return NextResponse.json({ ok: true, delivered: false });
  }
  try {
    const tx = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 587), secure: SMTP_PORT === '465', auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined });
    await tx.sendMail({ from: `RO Agency <${SMTP_FROM || SMTP_USER}>`, to: CONTACT_TO_EMAIL, replyTo: d.email, subject: `New enquiry: ${d.service}`, text });
    return NextResponse.json({ ok: true, delivered: true });
  } catch (e) {
    console.error('[contact] send failed', e);
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 });
  }
}

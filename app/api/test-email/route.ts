import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function GET() {
  await resend.emails.send({
    from: "Your App <contact@yourdomain.com>",
    to: "yourpersonalemail@gmail.com",
    subject: "Test Email",
    html: "<p>This is a test email from Resend.</p>",
  });

  return Response.json({ ok: true });
}
import { getResend } from "@/lib/resend-server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(5000),
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  try {
    const resend = getResend();
    if (!resend) {
      return Response.json({ error: "Email service not configured" }, { status: 500 });
    }

    const parsed = contactSchema.safeParse(await req.json());
    if (!parsed.success) {
      return Response.json({ error: "Please check the submitted information" }, { status: 400 });
    }

    const { name, email, subject, message } = parsed.data;
    const from = process.env.RESEND_FROM?.trim() || "Contact Form <contact@wangtraining.com>";
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const { error } = await resend.emails.send({
        from,
        to: ["wangtrainingsystems@gmail.com"],
        subject: subject || "New Contact Form Message",
        replyTo: email,
        html: `
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
      });
  
      if (error) {
        console.error(error);
        return Response.json({ error: "Email failed to send" }, { status: 500 });
      }
  
      return Response.json({ success: true });
    } catch {
      return Response.json({ error: "Invalid request" }, { status: 400 });
    }
  }
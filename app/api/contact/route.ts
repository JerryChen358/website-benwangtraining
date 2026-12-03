import { getResend } from "@/lib/resend-server";

export async function POST(req: Request) {
  try {
    const resend = getResend();
    if (!resend) {
      return Response.json({ error: "Email service not configured" }, { status: 500 });
    }

    const { name, email, subject, message } = await req.json();
    const from = process.env.RESEND_FROM?.trim() || "Contact Form <contact@wangtraining.com>";

    const { error } = await resend.emails.send({
        from,
        to: ["wangtrainingsystems@gmail.com"],
        subject: subject || "New Contact Form Message",
        html: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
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
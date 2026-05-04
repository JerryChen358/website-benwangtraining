import path from "path";

import { PROGRAM_ITEMS } from "@/app/programs/program-data";

import { getProgramDeliveryFilePath, programDeliveryFileExists } from "./program-delivery-files";
import { getResend } from "./resend-server";

const defaultFrom = "Wang Training Systems <contact@wangtraining.com>";

export async function sendPurchaseFulfillmentEmail(params: {
  to: string;
  programSlug: string;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const { to, programSlug } = params;
  const resend = getResend();
  if (!resend) {
    return { ok: false, message: "RESEND_API_KEY is not set" };
  }

  const program = PROGRAM_ITEMS.find((p) => p.slug === programSlug);
  const title = program?.title ?? "Your program";

  const from = process.env.RESEND_FROM?.trim() || defaultFrom;
  const filePath = getProgramDeliveryFilePath(programSlug);
  const hasFile = programDeliveryFileExists(programSlug);

  const attachments = hasFile
    ? [
        {
          filename: path.basename(filePath),
          path: filePath,
        },
      ]
    : undefined;

  if (!hasFile) {
    console.warn(
      `Purchase fulfillment: no file at private/program-files for slug "${programSlug}". Email sends without attachment.`,
    );
  }


  console.log("ABOUT TO SEND EMAIL:", {
    to,
    programSlug,
  });
  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    subject: `Your download: ${title}`,
    html: `
      <p>Thanks for your purchase.</p>
      <p><strong>${title}</strong></p>
      ${
        hasFile
          ? "<p>Your PDF is attached to this email.</p>"
          : "<p>We could not attach your file automatically. Please reply to this email and we will send it shortly.</p>"
      }
      <p>— Wang Training</p>
    `,
    attachments,
  });

  console.log("RESEND RESPONSE:", { data, error });

  if (error) {
    console.error("Resend fulfillment error:", error);
    return { ok: false, message: error.message };
  }

  if (!data) {
    return { ok: false, message: "Resend returned no data" };
  }

  return { ok: true };
}

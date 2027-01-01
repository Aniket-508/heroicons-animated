import { createTransport } from "nodemailer";
import type { SendMailOptions } from "nodemailer";

/**
 * Sends a message to our inbox through Gmail SMTP. Gmail only sends as the
 * signed-in account, so visitors belong in `replyTo`.
 */
const sendToInbox = async ({
  senderName,
  ...mail
}: Pick<SendMailOptions, "replyTo" | "subject" | "text"> & {
  senderName: string;
}) => {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!(user && pass)) {
    throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
  }

  const transport = createTransport({
    auth: { pass, user },
    connectionTimeout: 10_000,
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    socketTimeout: 20_000,
  });
  await transport.sendMail({
    ...mail,
    from: { address: user, name: senderName },
    to: process.env.CONTACT_EMAIL_TO || user,
  });
};

export { sendToInbox };

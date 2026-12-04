import { Resend } from "resend";

import { env } from "@/lib/env";

type MailInput = {
  to: string;
  subject: string;
  text: string;
};

/**
 * Resend solo se puede usar cuando el dominio y `RESEND_API_KEY` están listos.
 * Mientras tanto el correo se imprime en la consola de desarrollo para poder
 * copiar el link a mano (ver docs/PLAN.md, "Autenticación y acceso por rol").
 */
export async function sendMail({
  to,
  subject,
  text,
}: MailInput): Promise<void> {
  if (!env.RESEND_API_KEY) {
    if (env.NODE_ENV === "production") {
      console.warn(
        `[mail] Sin RESEND_API_KEY: no se envió "${subject}" a ${to}.`,
      );
      return;
    }

    console.info(
      [
        "",
        "──────── CORREO DE DESARROLLO ────────",
        `Para: ${to}`,
        `Asunto: ${subject}`,
        "",
        text,
        "─────────────────────────────────────",
        "",
      ].join("\n"),
    );
    return;
  }

  if (!env.MAIL_FROM) {
    throw new Error(
      "MAIL_FROM es obligatorio cuando RESEND_API_KEY está definida",
    );
  }

  const resend = new Resend(env.RESEND_API_KEY);
  const result = await resend.emails.send({
    from: env.MAIL_FROM,
    to,
    subject,
    text,
  });

  if (result.error) {
    throw new Error(`Resend no pudo enviar el correo: ${result.error.message}`);
  }
}

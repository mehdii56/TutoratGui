import { Resend } from "resend";
import type { Inquiry } from "@shared/schema";
import type { TeacherApplicationInput } from "@shared/routes";

const BRAND_PRIMARY = "#409eff";
const BRAND_DARK = "#0f172a";
const BRAND_BG = "#f5f7fb";
const BRAND_LOGO = process.env.BRAND_LOGO_URL || "";

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY manquante");
  return new Resend(apiKey);
}

function renderBrandMark() {
  if (BRAND_LOGO) {
    return `<img src="${BRAND_LOGO}" alt="TutoratGui" style="height:40px; display:block;" />`;
  }
  return `
    <div style="display:inline-block; padding:8px 12px; background:#ffffff; border:1px solid #e6ebf1; border-radius:12px; font-size:26px; font-weight:800; letter-spacing:-0.02em; font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;">
      <span style="color:${BRAND_DARK};">Tutorat</span><span style="color:${BRAND_PRIMARY};">Gui</span>
    </div>
  `;
}

type SummaryRow = { label: string; value: string };

function buildHtmlEmail(options: {
  title: string;
  intro: string;
  rows: SummaryRow[];
  footer?: string;
}) {
  const { title, intro, rows, footer } = options;
  const tableRows = rows
    .map(
      (row) => `
        <tr>
          <td style="padding:8px 12px; font-weight:600; color:${BRAND_DARK}; background:#ffffff; border-bottom:1px solid #e6ebf1;">${row.label}</td>
          <td style="padding:8px 12px; color:#243b53; background:#ffffff; border-bottom:1px solid #e6ebf1;">${row.value}</td>
        </tr>`
    )
    .join("");
  return `
  <div style="margin:0; padding:0; background:${BRAND_BG}; font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND_BG}; padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 10px 35px rgba(15,23,42,0.12);">
            <tr>
              <td style="padding:24px; background:#f8fafc; border-bottom:1px solid #e6ebf1;">
                ${renderBrandMark()}
              </td>
            </tr>
            <tr>
              <td style="padding:24px 24px 8px 24px;">
                <h1 style="margin:0 0 8px 0; color:${BRAND_DARK}; font-size:22px;">${title}</h1>
                <p style="margin:0; color:#243b53; line-height:1.6;">${intro}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 24px 24px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6ebf1; border-radius:12px; overflow:hidden; background:#fff;">
                  <tbody>${tableRows}</tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 24px 24px;">
                <a href="https://tutoratgui.com" style="display:inline-block; padding:12px 18px; background:${BRAND_PRIMARY}; color:#fff; text-decoration:none; border-radius:12px; font-weight:600;">Visiter TutoratGui</a>
              </td>
            </tr>
            ${footer ? `<tr><td style="padding:0 24px 24px 24px; color:#52606d; font-size:13px; line-height:1.6;">${footer}</td></tr>` : ""}
          </table>
        </td>
      </tr>
    </table>
  </div>`;
}

export async function sendInquiryEmails(inquiry: Inquiry) {
  const resend = getResend();
  const from = `TutoratGui <${process.env.SMTP_FROM}>`;
  const admin = process.env.ADMIN_EMAIL as string;

  const rows: SummaryRow[] = [
    { label: "Nom", value: `${inquiry.lastName} ${inquiry.firstName}` },
    { label: "Genre", value: inquiry.gender ?? "" },
    { label: "Email", value: inquiry.email },
    { label: "Téléphone", value: inquiry.phone },
    { label: "Ville", value: inquiry.city ?? "" },
    { label: "Niveau", value: inquiry.currentClass ?? "" },
    { label: "Matières", value: inquiry.subject },
    { label: "Type d'accompagnement", value: inquiry.supportType ?? "" },
    { label: "Objectif", value: inquiry.mainObjective ?? "" },
    { label: "Jours", value: inquiry.availableDays.join(", ") },
    { label: "Créneaux", value: inquiry.preferredTimeSlots.join(", ") },
    { label: "Format préféré", value: inquiry.formatPreference },
  ];

  await resend.emails.send({
    from,
    to: inquiry.email,
    subject: "Candidature élève TutoratGui",
    html: buildHtmlEmail({
      title: "Merci pour votre demande !",
      intro: "Nous revenons vers vous sous 24h avec un tuteur adapté.",
      rows,
      footer: "Besoin d'aide ? Répondez simplement à cet email.",
    }),
  });

  await resend.emails.send({
    from,
    to: admin,
    subject: "Nouvelle demande élève",
    html: buildHtmlEmail({
      title: "Nouvelle demande élève",
      intro: "Un nouvel élève a rempli le formulaire TutoratGui.",
      rows,
    }),
  });
}

export async function sendTeacherApplicationEmails(application: TeacherApplicationInput) {
  const resend = getResend();
  const from = `TutoratGui <${process.env.SMTP_FROM}>`;
  const admin = process.env.ADMIN_EMAIL as string;

  const rows: SummaryRow[] = [
    { label: "Nom", value: `${application.lastName} ${application.firstName}` },
    { label: "Genre", value: application.gender ?? "" },
    { label: "Email", value: application.email },
    { label: "Téléphone", value: application.phone },
    { label: "À l'aise en ligne", value: application.onlineComfort },
    { label: "Équipement en ligne", value: application.equipment },
    { label: "Matières", value: application.subjects.join(", ") },
    { label: "Niveaux", value: application.levels.join(", ") },
    { label: "Disponibilités", value: application.availableDays.join(", ") },
  ];

  await resend.emails.send({
    from,
    to: application.email,
    subject: "Candidature enseignant TutoratGui",
    html: buildHtmlEmail({
      title: "Merci pour votre candidature !",
      intro: "Nous vous contactons sous 24h pour faire connaissance.",
      rows,
      footer: "Vous pouvez répondre à cet email si vous souhaitez ajouter des précisions.",
    }),
  });

  await resend.emails.send({
    from,
    to: admin,
    subject: "Nouvelle candidature enseignant",
    html: buildHtmlEmail({
      title: "Nouvelle candidature enseignant",
      intro: "Un enseignant a rempli le formulaire TutoratGui.",
      rows,
    }),
  });
}
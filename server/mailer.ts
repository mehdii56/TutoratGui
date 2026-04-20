import nodemailer from "nodemailer";
import type { Inquiry } from "@shared/schema";
import type { TeacherApplicationInput } from "@shared/routes";

const requiredEnv = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM",
  "ADMIN_EMAIL",
] as const;

const BRAND_PRIMARY = "#409eff";
const BRAND_DARK = "#0f172a";
const BRAND_BG = "#f5f7fb";
const BRAND_LOGO = process.env.BRAND_LOGO_URL || "";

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

function assertEnv() {
  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) {
    throw new Error(`SMTP configuration missing: ${missing.join(", ")}`);
  }
}

function buildTransport() {
  assertEnv();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true";
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
}

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = buildTransport();
  }
  return transporter;
}

function buildInquirySummary(inquiry: Inquiry) {
  return [
    `Nom: ${inquiry.lastName} ${inquiry.firstName}`,
    `Genre: ${inquiry.gender ?? ""}`,
    `Email: ${inquiry.email}`,
    `Téléphone: ${inquiry.phone}`,
    `Ville: ${inquiry.city ?? ""}`,
    `Niveau: ${inquiry.currentClass ?? ""}`,
    `Matières: ${inquiry.subject}`,
    `Type d'accompagnement: ${inquiry.supportType ?? ""}`,
    `Objectif: ${inquiry.mainObjective ?? ""}`,
    `Jours: ${inquiry.availableDays.join(", ")}`,
    `Créneaux: ${inquiry.preferredTimeSlots.join(", ")}`,
    `Format préféré: ${inquiry.formatPreference}`,
  ].join("\n");
}

function buildTeacherSummary(app: TeacherApplicationInput) {
  return [
    `Nom: ${app.lastName} ${app.firstName}`,
    `Genre: ${app.gender ?? ""}`,
    `Email: ${app.email}`,
    `Téléphone: ${app.phone}`,
    `À l'aise en ligne: ${app.onlineComfort}`,
    `Équipement en ligne: ${app.equipment}`,
    `Matières: ${app.subjects.join(", ")}`,
    `Niveaux: ${app.levels.join(", ")}`,
    `Disponibilités: ${app.availableDays.join(", ")}`,
  ].join("\n");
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
  const summary = buildInquirySummary(inquiry);
  const from = process.env.SMTP_FROM as string;
  const admin = process.env.ADMIN_EMAIL as string;
  const tx = getTransporter();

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

  await tx.sendMail({
    from,
    to: inquiry.email,
    subject: "Votre demande TutoratGui",
    text: `Merci pour votre demande !\n\nVoici le récapitulatif :\n${summary}\n\nNous revenons vers vous sous 24h.`,
    html: buildHtmlEmail({
      title: "Merci pour votre demande !",
      intro: "Nous revenons vers vous sous 24h avec un tuteur adapté.",
      rows,
      footer: "Besoin d'aide ? Répondez simplement à cet email.",
    }),
  });

  await tx.sendMail({
    from,
    to: admin,
    subject: "Nouvelle demande élève",
    text: summary,
    html: buildHtmlEmail({
      title: "Nouvelle demande élève",
      intro: "Un nouvel élève a rempli le formulaire TutoratGui.",
      rows,
    }),
  });
}

export async function sendTeacherApplicationEmails(application: TeacherApplicationInput) {
  const summary = buildTeacherSummary(application);
  const from = process.env.SMTP_FROM as string;
  const admin = process.env.ADMIN_EMAIL as string;
  const tx = getTransporter();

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

  await tx.sendMail({
    from,
    to: application.email,
    subject: "Candidature enseignant TutoratGui",
    text: `Merci pour votre candidature !\n\nRécapitulatif :\n${summary}\n\nNous vous contactons sous 24h.`,
    html: buildHtmlEmail({
      title: "Merci pour votre candidature !",
      intro: "Nous vous contactons sous 24h pour faire connaissance.",
      rows,
      footer: "Vous pouvez répondre à cet email si vous souhaitez ajouter des précisions.",
    }),
  });

  await tx.sendMail({
    from,
    to: admin,
    subject: "Nouvelle candidature enseignant",
    text: summary,
    html: buildHtmlEmail({
      title: "Nouvelle candidature enseignant",
      intro: "Un enseignant a rempli le formulaire TutoratGui.",
      rows,
    }),
  });
}

import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Please submit a valid enquiry." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ success: false, message: "Please submit a valid enquiry." }, { status: 400 });
  }
  const fields = {};
  for (const [key, limit] of Object.entries({ name: 120, email: 254, phone: 30, location: 150, requirement: 5000 })) {
    const value = body[key] ?? "";
    if (typeof value !== "string" || value.length > limit) {
      return Response.json({ success: false, message: "Please check your form details and field lengths." }, { status: 400 });
    }
    fields[key] = value.trim();
  }
  const { name, email, phone, location, requirement } = fields;
  if (!name || !location || /[\r\n]/.test(name + location) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[+\d() .-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
    return Response.json({ success: false, message: "Please enter your name, valid business email, phone number and location." }, { status: 400 });
  }

  const smtpEmail = process.env.CRM_SMTP_EMAIL || process.env.SMTP_EMAIL;
  const smtpPassword = process.env.CRM_SMTP_PASSWORD || process.env.SMTP_PASSWORD;
  if (!smtpEmail || !smtpPassword) {
    return Response.json({ success: false, message: "Enquiries are temporarily unavailable. Please email mail@accoladesintegrated.com." }, { status: 503 });
  }
  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: { user: smtpEmail, pass: smtpPassword },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
    const rows = [["Name", name], ["Business email", email], ["Phone number", phone], ["Location", location], ["Requirement", requirement || "Not provided"]];
    await transporter.sendMail({
      from: { name: "Accolades CRM Website", address: smtpEmail },
      to: process.env.CRM_ENQUIRY_TO || "leadsaccolades@gmail.com",
      cc: process.env.CRM_ENQUIRY_CC || "mail@accoladesintegrated.com",
      replyTo: { name, address: email },
      subject: "New CRM Consultation Request",
      text: `New consultation request from the CRM page\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")}`,
      html: `<h2>CRM Consultation Request</h2>${rows.map(([label, value]) => `<p><strong>${label}:</strong><br />${escapeHtml(value).replace(/\r?\n/g, "<br />")}</p>`).join("")}`,
    });
    return Response.json({ success: true, message: "Your CRM consultation request has been sent." });
  } catch (error) {
    console.error("CRM enquiry delivery failed:", error.code || "MAIL_DELIVERY_FAILED");
    return Response.json({ success: false, message: "Unable to send your enquiry. Please try again or email mail@accoladesintegrated.com." }, { status: 500 });
  }
}

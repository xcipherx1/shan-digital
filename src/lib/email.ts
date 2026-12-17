import { site } from "@/config/site";
import { leadEmail, type Lead } from "@/lib/validation";

/** Minimal inline-styled HTML emails that render well in every client. */

const wrap = (body: string) => `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#0a0b10;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0b10;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#11131c;border-radius:16px;border:1px solid #23263a;">
          <tr><td style="padding:32px 32px 0;">
            <p style="margin:0;font-size:20px;font-weight:700;color:#edede6;">Shan<span style="color:#c9f73a;">.</span>
              <span style="font-size:10px;letter-spacing:2px;color:#9da3b4;text-transform:uppercase;"> Digital Marketing</span>
            </p>
          </td></tr>
          <tr><td style="padding:24px 32px 32px;">${body}</td></tr>
          <tr><td style="padding:0 32px 28px;">
            <p style="margin:0;font-size:11px;line-height:1.6;color:#9da3b4;">
              ${site.name} · ${site.address.street}, ${site.address.postcode}, ${site.address.city}, ${site.address.country}<br/>
              <a href="mailto:${site.email}" style="color:#c9f73a;">${site.email}</a>
            </p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:8px 12px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#9da3b4;white-space:nowrap;vertical-align:top;">${label}</td>
    <td style="padding:8px 12px;font-size:14px;color:#edede6;">${value}</td>
  </tr>`;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const what: Record<Lead["type"], string> = {
  audit: "free audit",
  call: "strategy call",
  check: "Google visibility check",
  callback: "call-back",
};

function details(lead: Lead) {
  switch (lead.type) {
    case "audit":
      return row("Name", esc(lead.name)) + row("Email", esc(lead.email)) + row("Business", esc(lead.business)) + row("Area", esc(lead.location)) + row("Website", lead.website ? esc(lead.website) : "—");
    case "call":
      return row("Name", esc(lead.name)) + row("Email", esc(lead.email)) + row("Phone", esc(lead.phone)) + row("Goal", esc(lead.goal));
    case "check":
      return (
        row("Contact", esc(lead.contact)) +
        row("Business", lead.business ? esc(lead.business) : "—") +
        row("Trade", esc(lead.trade)) +
        row("Town", esc(lead.town)) +
        row("Score", `${lead.score}/100`) +
        row("Gaps", lead.gaps.length ? lead.gaps.map(esc).join("<br/>") : "None ticked")
      );
    case "callback":
      return row("Phone", esc(lead.phone)) + row("Name", lead.name ? esc(lead.name) : "—") + row("When", esc(lead.when)) + row("About", lead.about ? esc(lead.about) : "—");
  }
}

function who(lead: Lead) {
  if (lead.type === "audit" || lead.type === "call") return `${lead.name}${lead.type === "audit" ? ` (${lead.business})` : ""}`;
  if (lead.type === "check") return `${lead.trade}, ${lead.town}`;
  return `${lead.phone}, ${lead.when}`;
}

export function leadNotificationEmail(lead: Lead) {
  const email = leadEmail(lead);
  const phone = lead.type === "callback" ? lead.phone : lead.type === "check" && !email ? lead.contact : undefined;
  const action = email
    ? `<a href="mailto:${esc(email)}" style="display:inline-block;background:#c9f73a;color:#14150f;font-size:14px;font-weight:700;padding:12px 24px;border-radius:12px;text-decoration:none;">Reply by email</a>`
    : phone
      ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}" style="display:inline-block;background:#c9f73a;color:#14150f;font-size:14px;font-weight:700;padding:12px 24px;border-radius:12px;text-decoration:none;">Call ${esc(phone)}</a>`
      : "";

  return {
    subject: `New ${what[lead.type]}: ${who(lead)}`,
    html: wrap(`
      <h1 style="margin:0 0 8px;font-size:22px;color:#edede6;">New ${what[lead.type]} lead</h1>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#9da3b4;">Sent from the website just now.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0b10;border-radius:12px;border:1px solid #23263a;">
        ${details(lead)}
      </table>
      <p style="margin:20px 0 0;">${action}</p>`),
  };
}

export function leadConfirmationEmail(lead: Lead) {
  const hello = "name" in lead && lead.name ? `Thanks, ${esc(lead.name.split(" ")[0])}.` : "Thanks, we've got it.";
  const body =
    lead.type === "check"
      ? `You scored <strong style="color:#c9f73a;">${lead.score}/100</strong> on our Google visibility check for ${esc(lead.trade.toLowerCase())} in ${esc(lead.town)}. A person, not a robot, will now look at where you actually rank there and send you the three fixes that would move you most, within 1 working day.`
      : lead.type === "call"
        ? "We've received your call request and will reply within one working day to find a time that suits you."
        : `We've received your audit request${lead.type === "audit" ? ` for <strong style="color:#edede6;">${esc(lead.business)}</strong>` : ""}. Expect it within <strong style="color:#c9f73a;">1 working day</strong>, with the fixes we'd do first.`;

  return {
    subject: lead.type === "check" ? `Your Google visibility score: ${lead.score}/100` : lead.type === "call" ? "Your call request: received" : "Your free local SEO audit is underway",
    html: wrap(`
      <h1 style="margin:0 0 8px;font-size:22px;color:#edede6;">${hello}</h1>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#9da3b4;">${body}</p>
      <p style="margin:0;font-size:14px;line-height:1.7;color:#9da3b4;">
        Want it sooner? Call <a href="tel:${site.phoneHref}" style="color:#c9f73a;">${site.phone}</a>.<br/><br/>
        <strong style="color:#edede6;">The ${site.name} team</strong><br/>${site.address.city}
      </p>`),
  };
}

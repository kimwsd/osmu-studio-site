import process from 'node:process';

// lib/attribution.ts
function safeLabel(value) {
  return typeof value === "string" && /^[a-zA-Z0-9가-힣._ -]{1,100}$/.test(value) && !/(?:[0-9]{7,}|[0-9]{3}[ ._-][0-9]{3,4}[ ._-][0-9]{4})/.test(value) ? value : "";
}
function safeSitePath(value) {
  if (value === '/') return value;
  if (typeof value !== "string" || value.length > 200) return "";
  return /^\/(?:services(?:\/[a-z0-9-]+)?|work(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?|insights(?:\/[a-z0-9-]+|\/category\/(?:seo|aeo-geo|website|content|performance|analytics))?|solutions(?:\/[a-z0-9-]+|\/industries\/(?:fitness|beauty|fashion|wedding|dining|hospitality|professional-care|industrial|ecommerce))?|contact|free-audit|about|pricing|process|cases|resources|faq|tools(?:\/[a-z0-9-]+)?)\/?$/.test(value) ? value : "";
}
const sources = new Map([
  ['chatgpt.com','chatgpt'], ['chat.openai.com','chatgpt'],
  ['perplexity.ai','perplexity'], ['www.perplexity.ai','perplexity'],
  ['claude.ai','claude'], ['gemini.google.com','gemini'],
  ['copilot.microsoft.com','copilot']
]);
const tags = new Set(sources.values());

// Only exact, known origins and explicit source labels. A click is not proof of a citation.
function aiReferral(utm, host) {
  const tagged = typeof utm === 'string' && !!utm.trim();
  const value = (tagged ? String(utm) : typeof host === 'string' ? host : '').trim().toLowerCase();
  const name = sources.get(value) || (tagged && tags.has(value) ? value : '');
  return name ? {ai_source:name, ai_source_basis:tagged ? 'utm' : 'referrer'} : {};
}

// lib/lead-server.ts
import { createClient } from "npm:@supabase/supabase-js@2.119.0";

// lib/funnel-catalog.ts
var services = [
  ["3eo", "3EO \uCD5C\uC801\uD654 (AEO \xB7 GEO \xB7 SEO)", "\uACE0\uAC1D\uC774 \uBB3B\uB294 \uC9C8\uBB38\uC5D0 \uC6B0\uB9AC \uC0AC\uC774\uD2B8\uAC00 \uC5B4\uB5A4 \uB2F5\uC744 \uC81C\uACF5\uD558\uB294\uC9C0 \uAC80\uC0C9 \uACB0\uACFC\uC640 AI \uB2F5\uBCC0\uC5D0\uC11C \uD655\uC778\uD569\uB2C8\uB2E4.", "\uC9C8\uBB38\uBCC4 \uB178\uCD9C\xB7\uC778\uC6A9 \uBE44\uAD50\uD45C, \uC6B0\uC120 \uC218\uC815\uD560 \uD398\uC774\uC9C0 \uBAA9\uB85D"],
  ["onpage", "\uC628\uD398\uC774\uC9C0 \uCD5C\uC801\uD654", "\uC81C\uBAA9\uACFC \uBCF8\uBB38\uC774 \uAC80\uC0C9 \uC758\uB3C4\uC5D0 \uB9DE\uB294\uC9C0, \uAC80\uC0C9\uC5D4\uC9C4\uC774 \uB300\uD45C \uC8FC\uC18C\uB97C \uC81C\uB300\uB85C \uC77D\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4.", "URL\uBCC4 \uC81C\uBAA9\xB7\uB300\uD45C \uC8FC\uC18C \uC218\uC815\uD45C, \uAD6C\uC870\uD654 \uB370\uC774\uD130 \uAC80\uC218\uD45C"],
  ["journey", "\uACE0\uAC1D\uAC80\uC0C9\uC5EC\uC815 \uCD5C\uC801\uD654", "\uCCAB \uAC80\uC0C9\uBD80\uD130 \uBE44\uAD50\uC640 \uC0C1\uB2F4\uAE4C\uC9C0 \uACE0\uAC1D\uC758 \uC9C8\uBB38\uC774 \uB2EC\uB77C\uC9C0\uB294 \uC9C0\uC810\uC744 \uCC3E\uC2B5\uB2C8\uB2E4.", "\uB2E8\uACC4\uBCC4 \uC9C8\uBB38 \uC9C0\uB3C4, \uCF58\uD150\uCE20\uC640 \uBB38\uC758 \uD398\uC774\uC9C0 \uC5F0\uACB0\uC548"],
  ["website", "\uC804\uD658\uD615 \uD648\uD398\uC774\uC9C0 \uC81C\uC791", "\uBC29\uBB38\uC790\uAC00 \uBE44\uC6A9\uACFC \uC758\uB8B0 \uC870\uAC74\uC744 \uD655\uC778\uD55C \uC790\uB9AC\uC5D0\uC11C \uC0C1\uB2F4\uC744 \uC2E0\uCCAD\uD558\uB3C4\uB85D \uD398\uC774\uC9C0\uB97C \uAD6C\uC131\uD569\uB2C8\uB2E4.", "\uBC18\uC751\uD615 \uD648\uD398\uC774\uC9C0, \uBB38\uC758 \uD3FC, \uC811\uC218\xB7\uCE21\uC815 \uAC80\uC218 \uAE30\uB85D"],
  ["content", "\uBA40\uD2F0\uD3EC\uB9F7 \uCF58\uD150\uCE20 \uC81C\uC791", "\uAC19\uC740 \uAD6C\uB9E4 \uC9C8\uBB38\uC5D0 \uAE00\xB7\uC774\uBBF8\uC9C0\xB7\uC601\uC0C1\uC73C\uB85C \uB2F5\uD558\uACE0 \uAC01 \uB9E4\uCCB4\uC5D0 \uB9DE\uCDB0 \uBC1C\uD589\uD569\uB2C8\uB2E4.", "\uBC1C\uD589 \uC77C\uC815\uD45C, \uCC44\uB110\uBCC4 \uC6D0\uACE0\xB7\uC774\uBBF8\uC9C0\xB7\uC601\uC0C1"],
  ["performance", "5\uB300 \uB9E4\uCCB4 \uD37C\uD3EC\uBA3C\uC2A4 \uB9C8\uCF00\uD305", "\uB124\uC774\uBC84\xB7\uCE74\uCE74\uC624\xB7\uAD6C\uAE00\xB7\uBA54\uD0C0\xB7\uC720\uD29C\uBE0C\uC5D0\uC11C \uC720\uC785\uB41C \uBC29\uBB38\uC774 \uC2E4\uC81C \uBB38\uC758\uC640 \uAD6C\uB9E4\uB85C \uC774\uC5B4\uC84C\uB294\uC9C0 \uBE44\uAD50\uD569\uB2C8\uB2E4.", "\uB9E4\uCCB4\uBCC4 \uC608\uC0B0\uC548, \uC18C\uC7AC\xB7\uB79C\uB529 \uC2E4\uD5D8\uC548, \uBB38\uC758\xB7\uAD6C\uB9E4 \uB300\uC870\uD45C"],
  ["ax", "AX \xB7 \uC5C5\uBB34\uC640 \uB9C8\uCF00\uD305 \uC790\uB3D9\uD654", "\uC811\uC218\uB41C \uBB38\uC758\uB97C \uBD84\uB958\uD558\uACE0 \uB2F4\uB2F9\uC790\uC5D0\uAC8C \uC804\uB2EC\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uC774 \uD655\uC778\uD560 \uC608\uC678\uC640 \uC7AC\uCC98\uB9AC \uAE30\uC900\uB3C4 \uC815\uD569\uB2C8\uB2E4.", "\uC5C5\uBB34 \uD750\uB984\uB3C4, \uC790\uB3D9\uD654 \uC124\uC815, \uAC80\uC218 \uAE30\uC900\uACFC \uC6B4\uC601 \uC548\uB0B4\uC11C"]
];
var topics = ["AEO\xB7GEO\xB7SEO \uB178\uCD9C \uD655\uBCF4", "\uC804\uD658\uD615 \uD648\uD398\uC774\uC9C0 \uC81C\uC791\xB7\uB9AC\uB274\uC5BC", "\uC628\uD398\uC774\uC9C0\xB7\uACE0\uAC1D\uAC80\uC0C9\uC5EC\uC815 \uC7AC\uC124\uACC4", "\uCF58\uD150\uCE20 \uC81C\uC791(\uAE00\xB7\uC774\uBBF8\uC9C0\xB7\uC601\uC0C1)", "5\uB300 \uB9E4\uCCB4 \uD37C\uD3EC\uBA3C\uC2A4 \uB9C8\uCF00\uD305", "AX \uC5C5\uBB34\xB7\uB9AC\uD3EC\uD305 \uC790\uB3D9\uD654", "\uC804\uCCB4 \uC9C4\uB2E8 \uD544\uC694"];
var resources = {
  checklist: { title: "2026 3EO\xB7\uACE0\uAC1D\uAC80\uC0C9\uC5EC\uC815 \uBCD1\uBAA9 \uC790\uAC00\uC9C4\uB2E8 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8", rows: [
    ["\uBC1C\uACAC", "\uB300\uD45C \uC0C1\uD488\uBA85\uACFC \uACE0\uAC1D \uC9C8\uBB38\uC744 \uAC80\uC0C9\uD558\uACE0 \uACB0\uACFC\uC5D0 \uD45C\uC2DC\uB418\uB294 \uC8FC\uC18C\xB7\uC81C\uBAA9\uC744 \uC801\uC73C\uC138\uC694. \uC624\uB798\uB41C \uC815\uBCF4\uBD80\uD130 \uC218\uC815\uD569\uB2C8\uB2E4."],
    ["\uC774\uD574", "\uD398\uC774\uC9C0 \uCCAB \uD654\uBA74\uC5D0\uC11C \uB300\uC0C1, \uD574\uACB0\uD558\uB294 \uBB38\uC81C, \uC81C\uACF5\uBB3C\uC744 \uAC01\uAC01 \uD55C \uBB38\uC7A5\uC73C\uB85C \uCC3E\uC744 \uC218 \uC788\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694."],
    ["\uBE44\uAD50", "\uAC00\uACA9 \uAE30\uC900\xB7\uC791\uC5C5 \uBC94\uC704\xB7\uB0A9\uD488\uBB3C\uC744 \uACBD\uC7C1 \uB300\uC548\uACFC \uBE44\uAD50\uD560 \uC790\uB8CC\uAC00 \uC788\uB294\uC9C0 \uD45C\uC2DC\uD558\uC138\uC694."],
    ["\uC2E0\uCCAD", "\uD734\uB300\uC804\uD654\uB85C \uBB38\uC758\uAE4C\uC9C0 \uC774\uB3D9\uD574 \uD544\uC218 \uC785\uB825 \uC218, \uC624\uB958 \uC548\uB0B4, \uC644\uB8CC \uD654\uBA74\uC744 \uD655\uC778\uD558\uC138\uC694."],
    ["\uC811\uC218", "\uB3D9\uC758\uBC1B\uC740 \uD14C\uC2A4\uD2B8 \uBB38\uC758\uC758 \uC81C\uCD9C \uC2DC\uAC01\uACFC \uB2F4\uB2F9\uC790 \uC811\uC218 \uAE30\uB85D\uC744 \uB300\uC870\uD558\uC138\uC694."],
    ["\uAC1C\uC120 \uC21C\uC11C", "\uAC80\uC0C9\uC774 \uB9C9\uD78C \uC8FC\uC18C, \uACB0\uC815\uC744 \uBC29\uD574\uD558\uB294 \uC815\uBCF4 \uACF5\uBC31, \uC811\uC218 \uB204\uB77D \uC21C\uC73C\uB85C \uB2F4\uB2F9\uC790\uC640 \uC218\uC815 \uAE30\uD55C\uC744 \uC815\uD558\uC138\uC694."]
  ] },
  deck: { title: "\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624 \uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC11C & \uAC80\uC0C9\uC5EC\uC815 \uAD6C\uCD95 \uAC00\uC774\uB4DC", rows: services.map((s) => [s[1], s[2] + " \uB0A9\uD488\uBB3C\uC740 " + s[3] + "\uC785\uB2C8\uB2E4."]) }
};

// lib/lead-contact.ts
var phonePattern = String.raw`(?=(?:\D*\d){8,})\+?[0-9 \(\)\-]{8,20}`;
var phoneNumber = new RegExp("^" + phonePattern + "$");
function validPhone(value) {
  return phoneNumber.test(value.trim());
}
function validEmail(value) {
  const contact = value.trim();
  if (!contact || contact.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
}

// lib/lead-server.ts
function validateLead(p) {
  const kind = p.lead_type;
  if (!["checklist", "deck", "contact", "project_inquiry", "tool_audit"].includes(String(kind)) || (p.consent !== true || p.transfer_consent !== true)) throw Error("\uC811\uC218 \uC720\uD615\uACFC \uD544\uC218 \uB3D9\uC758\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  if (typeof p.request_id !== "string" || !/^\w{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(p.request_id) || !/^[a-f\d-]+$/i.test(p.request_id)) throw Error("\uC694\uCCAD \uBC88\uD638\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
  const contact = String(p.contact_value || "").trim(), site = String(p.website_url || "").trim();
  if (!validEmail(contact)) throw Error("\uD68C\uC2E0\uBC1B\uC744 \uC774\uBA54\uC77C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  let memo = String(p.memo || "");
  if (kind === "deck" || kind === "contact") {
    const person = typeof p.person === "string" ? p.person.trim() : "";
    const company = typeof p.company === "string" ? p.company.trim() : "";
    const phone = typeof p.phone === "string" ? p.phone.trim() : "";
    if (!person || person.length > 50 || /[\r\n]/.test(person)) throw Error("\uC774\uB984\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    if (!company || company.length > 150 || /[\r\n]/.test(company)) throw Error("\uD68C\uC0AC\uBA85\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    if (!validPhone(phone)) throw Error("\uC5F0\uB77D\uCC98\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    memo = ["\uC774\uB984 \xB7 " + person, "\uD68C\uC0AC\uBA85 \xB7 " + company, "\uC5F0\uB77D\uCC98 \xB7 " + phone, kind === "contact" ? memo.trim() : ""].filter(Boolean).join("\n");
  }
  const needsBrand = kind === "contact" || kind === "project_inquiry";
  if (kind === "project_inquiry" && (typeof p.memo !== "string" || !p.memo.trim())) throw Error("\uBB38\uC758 \uB0B4\uC6A9\uC744 \uC801\uC5B4\uC8FC\uC138\uC694.");
  if (site.length > 500 || needsBrand && !site || !needsBrand && site && !/^https?:\/\//i.test(site)) throw Error("\uC6F9\uC0AC\uC774\uD2B8 \uC8FC\uC18C \uB610\uB294 \uBE0C\uB79C\uB4DC\uBA85\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  const tags = p.selected_topics || [];
  if (!Array.isArray(tags) || tags.length > 7 || tags.some((v) => !topics.includes(v))) throw Error("\uC120\uD0DD\uD55C \uACFC\uC81C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  if (typeof p.source_path !== "string" || !/^\/(?!\/)[\w/-]{0,200}$/.test(p.source_path) || String(p.memo || "").length > 2e3) throw Error("\uC785\uB825 \uB0B4\uC6A9\uC774 \uB108\uBB34 \uAE38\uAC70\uB098 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
  let context = null;
  if (kind === "tool_audit") {
    const a = p.audit_context;
    if (!site || a?.url !== site || !Array.isArray(a.checks) || !a.checks.length || a.checks.length > 12 || a.checks.some((c) => !c || !["\uD655\uC778", "\uC8FC\uC758", "\uB204\uB77D"].includes(c.state) || typeof c.name !== "string" || c.name.length > 50 || typeof c.detail !== "string" || c.detail.length > 600)) throw Error("\uC810\uAC80 \uACB0\uACFC\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    context = { url: site, checks: a.checks.map(({ name, state, detail }) => ({ name, state, detail })) };
  }
  const attribution = {};
  const source = p.attribution;
  if (source?.consent === "session-v1") {
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const value = safeLabel(source[k]);
      if (value) attribution[k] = value;
    }
    for (const k of ["landing_path", "content_path"]) {
      const value = safeSitePath(source[k]);
      if (value) attribution[k] = value;
    }
    Object.assign(attribution, aiReferral(source.utm_source, source.referrer_host));
    attribution.consent = "session-v1";
  }
  return { attribution, request_id: p.request_id, lead_type: kind, contact_value: contact, website_url: site, selected_topics: tags, memo, source_path: p.source_path, audit_context: context };
}
function leadDb() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || !process.env.RESEND_API_KEY || false) throw Error("config");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
async function deliver(target) {
  const db = leadDb();
  const { data, error } = await db.rpc("claim_lead_deliveries", { target });
  if (error) throw Error("queue");
  let failed = 0;
  await Promise.all((data || []).map(async ({ lead, kind, attempt }) => {
    try {
      const key = lead.id + "/" + kind, admin = process.env.LEAD_OPERATOR_EMAIL || "osmu_studio@naver.com";
      const labels = { project_inquiry: "\uD504\uB85C\uC81D\uD2B8 \uBB38\uC758", contact: "\uBB34\uB8CC 1\uCC28 \uC9C4\uB2E8", deck: "\uC18C\uAC1C\uC11C", checklist: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8", tool_audit: "\uC9C4\uB2E8 \uB9AC\uD3EC\uD2B8" };
      const label = labels[String(lead.lead_type)] || "\uD648\uD398\uC774\uC9C0 \uC2E0\uCCAD";
      const receipt = lead.id.slice(-8);
      const text = [lead.lead_type, lead.website_url, lead.contact_value, lead.selected_topics.join(", "), lead.source_path, lead.memo, lead.audit_context && JSON.stringify(lead.audit_context)].filter(Boolean).join("\n");
      const isHook = kind === "webhook", resource = kind === "resource";
      let bcc = [];
      if (kind === "operator") {
        const copies = await db.from("lead_alert_mailboxes").select("email");
        if (copies.error) throw Error("operator mailboxes unavailable");
        bcc = (copies.data || []).map((row) => String(row.email)).filter((email) => email !== admin);
      }
      const body = isHook ? { event: "lead.created", id: lead.id, text } : {
        from: process.env.LEAD_EMAIL_FROM || "OSMU STUDIO <notifications@notify.osmu-studio.com>",
        to: [resource ? lead.contact_value : admin],
        ...bcc.length ? { bcc } : {},
        subject: resource ? resources[lead.lead_type].title : "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] " + label + " \uC811\uC218 \xB7 " + receipt,
        text: resource ? "\uC2E0\uCCAD\uD558\uC2E0 \uC790\uB8CC\uC785\uB2C8\uB2E4.\n" + new URL("/guides/" + lead.lead_type + "/", "https://www.osmu-studio.com").href : label + " 1\uAC74\uC774 \uC811\uC218\uB410\uC2B5\uB2C8\uB2E4.\n\uC811\uC218\uBC88\uD638 " + receipt + "\n\uC5F0\uB77D\uCC98\uC640 \uC694\uCCAD \uB0B4\uC6A9\uC740 \uAD00\uB9AC\uC790 \uC811\uC218\uD568\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.\n" + new URL("/admin/#inquiries", "https://www.osmu-studio.com").href
      };
      const headers = { "Content-Type": "application/json", "Idempotency-Key": key };
      if (!isHook) headers.Authorization = "Bearer " + process.env.RESEND_API_KEY;
      const response = await fetch(isHook ? process.env.ADMIN_WEBHOOK_URL : "https://api.resend.com/emails", { method: "POST", headers, body: JSON.stringify(body), redirect: "error", signal: AbortSignal.timeout(7e3) });
      if (!response.ok) throw Error("delivery");
      const { error: save } = await db.from("lead_deliveries").update({ sent_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("lead_id", lead.id).eq("channel", kind).eq("attempts", attempt);
      if (save) throw Error("receipt");
    } catch {
      failed++;
    }
  }));
  return { claimed: data?.length || 0, failed };
}

// lib/lead-intake.ts
async function acceptLead(input) {
  const payload = validateLead(input);
  const { data, error } = await leadDb().rpc("record_conversion_lead", { p: payload, webhook: Boolean(process.env.ADMIN_WEBHOOK_URL) });
  if (error || !data) throw Error("storage unavailable");
  if (data === "limit") return Response.json({ error: "\uC811\uC218 \uC694\uCCAD\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694." }, { status: 429 });
  try {
    await deliver(payload.request_id);
  } catch {
    console.error("lead_delivery_queued");
  }
  return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
export {
  acceptLead,
  deliver
};

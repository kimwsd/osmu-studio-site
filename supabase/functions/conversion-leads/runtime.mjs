import process from 'node:process';

// lib/attribution.ts
function safeLabel(value) {
  return typeof value === "string" && /^[a-zA-Z0-9가-힣._ -]{1,100}$/.test(value) && !/(?:[0-9]{7,}|[0-9]{3}[ ._-][0-9]{3,4}[ ._-][0-9]{4})/.test(value) ? value : "";
}
function safeSitePath(value) {
  if (value === "/") return value;
  if (typeof value !== "string" || value.length > 200) return "";
  return /^\/(?:services(?:\/[a-z0-9-]+)?|work(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?|insights(?:\/[a-z0-9-]+|\/category\/(?:seo|aeo-geo|website|content|performance|analytics))?|solutions(?:\/[a-z0-9-]+|\/industries\/(?:fitness|beauty|fashion|wedding|dining|hospitality|professional-care|industrial|ecommerce))?|contact|free-audit|about|pricing|process|cases|resources|faq|tools(?:\/[a-z0-9-]+)?)\/?$/.test(value) ? value : "";
}
var sources = /* @__PURE__ */ new Map([
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["www.perplexity.ai", "perplexity"],
  ["claude.ai", "claude"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"]
]);
var tags = new Set(sources.values());
function aiReferral(utm, host) {
  const tagged = typeof utm === "string" && !!utm.trim();
  const value = (tagged ? String(utm) : typeof host === "string" ? host : "").trim().toLowerCase();
  const name = sources.get(value) || (tagged && tags.has(value) ? value : "");
  return name ? { ai_source: name, ai_source_basis: tagged ? "utm" : "referrer" } : {};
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
  deck: { title: "\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624 \uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC11C", rows: services.map((s) => [s[1], s[2] + " \uB0A9\uD488\uBB3C\uC740 " + s[3] + "\uC785\uB2C8\uB2E4."]) }
};

// lib/lead-reply.ts
var mailbox = "osmu_studio@naver.com";
var site = "https://www.osmu-studio.com";
var greeting = "\uC548\uB155\uD558\uC138\uC694.\n\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624 \uB300\uD45C \uAE40\uC2DC\uC6B0\uC785\uB2C8\uB2E4.";
var signature = "\uAE40\uC2DC\uC6B0 | OSMU STUDIO \uB300\uD45C";
var motto = "\uBC1C\uACAC\uB418\uB294 \uBC29\uC2DD, \uC77C\uD558\uB294 \uBC29\uC2DD, \uBCF4\uC5EC\uC8FC\uB294 \uBC29\uC2DD.";
var replies = {
  checklist: {
    subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] 2026 3EO\xB7\uACE0\uAC1D\uAC80\uC0C9\uC5EC\uC815 \uBCD1\uBAA9 \uC790\uAC00\uC9C4\uB2E8 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8\uB97C \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4",
    intro: "\uBA3C\uC800 \u300C2026 3EO\xB7\uACE0\uAC1D\uAC80\uC0C9\uC5EC\uC815 \uBCD1\uBAA9 \uC790\uAC00\uC9C4\uB2E8 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8\u300D\uB97C \uC2E0\uCCAD\uD574 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4.",
    button: "\uC790\uAC00\uC9C4\uB2E8 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC5F4\uAE30",
    details: "\uD734\uB300\uD3F0\uC774\uB098 PC\uC5D0\uC11C 18\uAC1C \uBB38\uD56D\uC5D0 \uB2F5\uD558\uC2DC\uBA74 \uAC80\uC0C9\uBD80\uD130 \uBB38\uC758 \uC811\uC218\uAE4C\uC9C0 \uC5B4\uB290 \uB2E8\uACC4\uC5D0\uC11C \uACE0\uAC1D\uC774 \uB9C9\uD788\uB294\uC9C0, \uBB34\uC5C7\uBD80\uD130 \uAC1C\uC120\uD558\uBA74 \uC88B\uC744\uC9C0 \uD655\uC778\uD558\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4.\n\n\uD604\uC7AC \uC6B4\uC601 \uC911\uC778 \uBE0C\uB79C\uB4DC\uB098 \uD648\uD398\uC774\uC9C0\uC5D0\uC11C \uC5B4\uB5A4 \uC5B4\uB824\uC6C0\uC744 \uACAA\uACE0 \uACC4\uC2E0\uAC00\uC694?",
    list: ["\uAD6C\uAE00\uC774\uB098 \uB124\uC774\uBC84 \uAC80\uC0C9\uC5D0\uC11C \uD648\uD398\uC774\uC9C0\uAC00 \uC798 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694.", "ChatGPT\uB098 Gemini\uC5D0\uC11C \uBE0C\uB79C\uB4DC\uAC00 \uC5B8\uAE09\uB418\uAC70\uB098 \uCD94\uCC9C\uB418\uC9C0 \uC54A\uC544\uC694.", "\uD648\uD398\uC774\uC9C0 \uBC29\uBB38\uC790\uB294 \uC788\uC9C0\uB9CC \uBB38\uC758\uB098 \uAD6C\uB9E4\uB85C \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC544\uC694.", "\uAC80\uC0C9 \uCD5C\uC801\uD654\uB97C \uC5B4\uB514\uC11C\uBD80\uD130 \uC2DC\uC791\uD574\uC57C \uD560\uC9C0 \uBAA8\uB974\uACA0\uC5B4\uC694.", "\uADF8 \uBC16\uC5D0 \uD648\uD398\uC774\uC9C0 \uC6B4\uC601\uC774\uB098 \uB514\uC9C0\uD138 \uB9C8\uCF00\uD305\uC5D0 \uAD00\uD55C \uACE0\uBBFC\uC774 \uC788\uC5B4\uC694."],
    invitation: "\uACAA\uACE0 \uACC4\uC2E0 \uC5B4\uB824\uC6C0\uC774\uB098 \uAD81\uAE08\uD55C \uC810\uC744 \uC774 \uBA54\uC77C\uC5D0 \uD3B8\uD558\uAC8C \uB2F5\uC7A5\uD574 \uC8FC\uC138\uC694. \uB0B4\uC6A9\uC744 \uC9C1\uC811 \uAC80\uD1A0\uD574 \uC6D0\uC778\uACFC \uAC1C\uC120 \uBC29\uD5A5\uC744 \uC774\uBA54\uC77C\uB85C \uC548\uB0B4\uD574 \uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.",
    closing: "\uD648\uD398\uC774\uC9C0 \uC8FC\uC18C\uB098 \uBE0C\uB79C\uB4DC\uBA85\uC744 \uD568\uAED8 \uBCF4\uB0B4\uC8FC\uC2DC\uBA74 \uB354\uC6B1 \uAD6C\uCCB4\uC801\uC73C\uB85C \uB2F5\uBCC0\uB4DC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBCC4\uB3C4\uC758 \uC0C1\uB2F4 \uC2E0\uCCAD\uC740 \uD544\uC694\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
  },
  deck: {
    subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] \uC694\uCCAD\uD558\uC2E0 \uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC11C\uB97C \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4",
    intro: "\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624 \uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC11C\uB97C \uC2E0\uCCAD\uD574 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4.",
    button: "\uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC11C \uC5F4\uAE30 (PDF)",
    details: "\uC18C\uAC1C\uC11C\uB97C \uBCF4\uC2DC\uBA74\uC11C \uC6B0\uB9AC \uBE0C\uB79C\uB4DC\uC5D0 \uC5B4\uB5A4 \uC11C\uBE44\uC2A4\uAC00 \uB9DE\uC744\uC9C0, \uC5B4\uB514\uC11C\uBD80\uD130 \uC2DC\uC791\uD558\uBA74 \uC88B\uC744\uC9C0 \uAD81\uAE08\uD558\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uB0B4\uC6A9 \uC911 \uD3B8\uD55C \uAC83\uB9CC \uC54C\uB824\uC8FC\uC138\uC694.",
    list: ["\uD604\uC7AC \uC6B4\uC601 \uC911\uC778 \uBE0C\uB79C\uB4DC\uBA85\uC774\uB098 \uD648\uD398\uC774\uC9C0 \uC8FC\uC18C", "\uAC00\uC7A5 \uBA3C\uC800 \uD574\uACB0\uD558\uACE0 \uC2F6\uC740 \uBB38\uC81C\uB098 \uAE30\uB300\uD558\uB294 \uBCC0\uD654", "\uC0DD\uAC01 \uC911\uC778 \uC77C\uC815\uC774\uB098 \uC608\uC0B0 \uBC94\uC704\uAC00 \uC788\uB2E4\uBA74 \uD574\uB2F9 \uB0B4\uC6A9"],
    invitation: "\uC774 \uBA54\uC77C\uC5D0 \uB2F5\uC7A5\uD574 \uC8FC\uC2DC\uBA74 \uC9C1\uC811 \uAC80\uD1A0\uD574 \uD544\uC694\uD55C \uC791\uC5C5\uACFC \uC6B0\uC120\uC21C\uC704\uB97C \uC548\uB0B4\uD574 \uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.",
    closing: "\uC544\uC9C1 \uC758\uB8B0 \uBC94\uC704\uAC00 \uC815\uD574\uC9C0\uC9C0 \uC54A\uC544\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4. \uBCC4\uB3C4\uC758 \uC0C1\uB2F4 \uC2E0\uCCAD \uC5C6\uC774 \uD3B8\uD558\uAC8C \uBB38\uC758\uD574 \uC8FC\uC138\uC694."
  },
  project_inquiry: {
    subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] \uD504\uB85C\uC81D\uD2B8 \uC0C1\uB2F4 \uBB38\uC758\uAC00 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
    intro: "\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624\uC5D0 \uD504\uB85C\uC81D\uD2B8 \uC0C1\uB2F4\uC744 \uC694\uCCAD\uD574 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4. \uBCF4\uB0B4\uC8FC\uC2E0 \uBB38\uC758\uB97C \uC798 \uBC1B\uC558\uC2B5\uB2C8\uB2E4.",
    details: "\uB0A8\uACA8\uC8FC\uC2E0 \uB0B4\uC6A9\uC744 \uC9C1\uC811 \uAC80\uD1A0\uD574 \uC694\uCCAD\uD558\uC2E0 \uC791\uC5C5\uC758 \uC9C4\uD589 \uAC00\uB2A5 \uC5EC\uBD80\uC640 \uB2E4\uC74C \uB2E8\uACC4\uB97C \uC774\uBA54\uC77C\uB85C \uC548\uB0B4\uD574 \uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.",
    invitation: "\uAE30\uC874 \uD648\uD398\uC774\uC9C0\uB098 \uCC38\uACE0\uD558\uACE0 \uC2F6\uC740 \uC0AC\uB840, \uAF2D \uB9DE\uCDB0\uC57C \uD558\uB294 \uC77C\uC815\uC774 \uC788\uB2E4\uBA74 \uC774 \uBA54\uC77C\uC5D0 \uB2F5\uC7A5\uC73C\uB85C \uBCF4\uB0B4\uC8FC\uC138\uC694.",
    closing: "\uC774\uBBF8 \uC801\uC5B4\uC8FC\uC2E0 \uB0B4\uC6A9\uC740 \uB2E4\uC2DC \uBCF4\uB0B4\uC9C0 \uC54A\uC73C\uC154\uB3C4 \uB429\uB2C8\uB2E4. \uCD94\uAC00\uD558\uC2E4 \uB0B4\uC6A9\uC774 \uC5C6\uB2E4\uBA74 \uB2F5\uBCC0\uC744 \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694."
  },
  contact: {
    subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] \uBB34\uB8CC 1\uCC28 \uC9C4\uB2E8 \uC2E0\uCCAD\uC774 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
    intro: "\uBB34\uB8CC 1\uCC28 \uC9C4\uB2E8\uC744 \uC2E0\uCCAD\uD574 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4.",
    details: "\uC601\uC5C5\uC77C \uAE30\uC900 24\uC2DC\uAC04 \uC774\uB0B4\uC5D0 \uC544\uB798 \uB0B4\uC6A9\uC744 \uC9C1\uC811 \uD655\uC778\uD574 \uC9C4\uB2E8 \uACB0\uACFC\uB97C \uC774\uBA54\uC77C\uB85C \uBCF4\uB0B4\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.",
    list: ["\uC9C0\uC5ED\uBA85\uACFC \uC8FC\uC694 \uAC80\uC0C9\uC5B4\uC5D0 \uB530\uB77C \uB124\uC774\uBC84\xB7\uAD6C\uAE00\uC5D0\uC11C \uC6B0\uB9AC \uBE0C\uB79C\uB4DC\uC640 \uACBD\uC7C1\uC0AC\uAC00 \uBCF4\uC774\uB294 \uC704\uCE58", "ChatGPT\xB7Gemini\uC758 \uBE0C\uB79C\uB4DC \uC5B8\uAE09\uACFC \uC2E4\uC81C \uC778\uC6A9 \uCD9C\uCC98 \uBE44\uAD50 \uBC0F \uD655\uC778 \uAC00\uB2A5\uD55C \uB9C1\uD06C", "\uB300\uD45C \uD398\uC774\uC9C0\uC5D0\uC11C \uACE0\uAC1D\uC5D0\uAC8C \uBD80\uC871\uD55C \uC815\uBCF4\uC640 \uBAA8\uBC14\uC77C \uBB38\uC758 \uACBD\uB85C", "\uBA3C\uC800 \uACE0\uCE60 \uD55C \uAC00\uC9C0\uC640 \uC9C1\uC811 \uC218\uC815\uD558\uB294 \uBC29\uBC95, \uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624\uAC00 \uB3C4\uC640\uB4DC\uB9B4 \uC218 \uC788\uB294 \uC791\uC5C5"],
    invitation: "\uD2B9\uC815 \uC9C0\uC5ED\uC774\uB098 \uAC80\uC0C9\uC5B4, \uBE44\uAD50\uD560 \uACBD\uC7C1\uC0AC\uB97C \uCD94\uAC00\uD558\uACE0 \uC2F6\uC73C\uC2DC\uBA74 \uC774 \uBA54\uC77C\uC5D0 \uB2F5\uC7A5\uD574 \uC8FC\uC138\uC694. \uC774\uBBF8 \uC801\uC5B4\uC8FC\uC2E0 \uB0B4\uC6A9\uC740 \uB2E4\uC2DC \uBCF4\uB0B4\uC9C0 \uC54A\uC73C\uC154\uB3C4 \uB429\uB2C8\uB2E4.",
    closing: "\uBE44\uAD50 \uC870\uAC74\uC744 \uC801\uC9C0 \uC54A\uC73C\uC168\uB2E4\uBA74 \uACF5\uAC1C\uB41C \uBE0C\uB79C\uB4DC \uC815\uBCF4\uB97C \uBC14\uD0D5\uC73C\uB85C \uC8FC\uC694 \uAC80\uC0C9\uC5B4\uC640 \uBE44\uAD50 \uB300\uC0C1\uC744 \uC815\uD558\uACA0\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8 \uACB0\uACFC \uC548\uB0B4\uAE4C\uC9C0 \uBB34\uB8CC\uC785\uB2C8\uB2E4."
  },
  tool_audit: {
    subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] \uD648\uD398\uC774\uC9C0 \uC9C4\uB2E8 \uB9AC\uD3EC\uD2B8 \uC2E0\uCCAD\uC774 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
    intro: "\uD648\uD398\uC774\uC9C0 \uC9C4\uB2E8 \uB9AC\uD3EC\uD2B8\uB97C \uC2E0\uCCAD\uD574 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4. \uC810\uAC80\uD558\uC2E0 \uD398\uC774\uC9C0 \uC8FC\uC18C\uC640 \uC790\uB3D9 \uC810\uAC80 \uACB0\uACFC\uB97C \uC798 \uBC1B\uC558\uC2B5\uB2C8\uB2E4.",
    details: "\uC790\uB3D9 \uC810\uAC80 \uACB0\uACFC\uC640 \uC2E4\uC81C \uD398\uC774\uC9C0\uB97C \uD568\uAED8 \uAC80\uD1A0\uD55C \uB4A4, \uBA3C\uC800 \uD655\uC778\uD558\uBA74 \uC88B\uC744 \uC138 \uAC00\uC9C0\uB97C \uC6B0\uC120\uC21C\uC704\uC5D0 \uB530\uB77C \uC815\uB9AC\uD574 \uC774\uBA54\uC77C\uB85C \uBCF4\uB0B4\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.",
    invitation: "\uAC80\uC0C9 \uB178\uCD9C, AI \uB2F5\uBCC0, \uBB38\uC758 \uC804\uD658 \uC911 \uD2B9\uD788 \uAD81\uAE08\uD55C \uBD80\uBD84\uC774 \uC788\uB2E4\uBA74 \uC774 \uBA54\uC77C\uC5D0 \uB2F5\uC7A5\uD574 \uC8FC\uC138\uC694.",
    closing: "\uC774\uBBF8 \uC81C\uCD9C\uD558\uC2E0 \uC8FC\uC18C\uC640 \uC810\uAC80 \uACB0\uACFC\uB294 \uB2E4\uC2DC \uBCF4\uB0B4\uC9C0 \uC54A\uC73C\uC154\uB3C4 \uB429\uB2C8\uB2E4."
  }
};
function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("\n", "<br>");
}
function customerReply(kind, phone, origin) {
  const copy = Object.hasOwn(replies, kind) ? replies[kind] : void 0;
  if (!copy || !/^0\d{1,2}-\d{3,4}-\d{4}$/.test(phone)) throw Error("Missing reply settings");
  const link = copy.button ? new URL("/guides/" + kind + "/", origin).href : "";
  const text = [
    greeting,
    copy.intro,
    link && copy.button + "\n" + link,
    copy.details,
    copy.list?.map((s) => "\u2022 " + s).join("\n"),
    copy.invitation,
    copy.closing,
    "\uAC10\uC0AC\uD569\uB2C8\uB2E4.",
    signature,
    motto,
    "M. " + phone + "\nE. " + mailbox + "\nW. " + site
  ].filter(Boolean).join("\n\n");
  const paragraph = (value) => '<p style="margin:0 0 18px">' + escape(value) + "</p>";
  const anchor = (url, label) => '<a href="' + escape(url) + '" style="color:#48397f;text-decoration:underline">' + escape(label) + "</a>";
  const button = copy.button ? '<p style="margin:22px 0"><a href="' + escape(link) + '" style="display:inline-block;background:#40356f;border-radius:9px;padding:14px 20px;font-size:16px;font-weight:700;color:#fff;text-decoration:none">' + escape(copy.button) + ' \u2197</a><br><span style="font-size:13px;overflow-wrap:anywhere">' + anchor(link, link) + "</span></p>" : "";
  const list = copy.list ? '<ul style="margin:0 0 22px;padding:16px 18px 12px 34px;background:#f4f3fb;border-radius:10px">' + copy.list.map((item) => '<li style="margin-bottom:7px">' + escape(item) + "</li>").join("") + "</ul>" : "";
  const html = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#f5f5fa;color:#232139"><div style="max-width:600px;margin:auto;background:white;border-top:5px solid #40356f;padding:26px 22px;font:16px/1.75 Arial,Malgun Gothic,sans-serif;word-break:keep-all;overflow-wrap:anywhere"><div style="font-weight:bold;letter-spacing:2px;font-size:13px;color:#504480;margin-bottom:22px">OSMU STUDIO</div>' + paragraph(greeting) + paragraph(copy.intro) + button + paragraph(copy.details) + list + paragraph(copy.invitation) + paragraph(copy.closing) + paragraph("\uAC10\uC0AC\uD569\uB2C8\uB2E4.") + '<div style="border-top:1px solid #dedceb;padding-top:18px;font-size:14px;line-height:1.85"><strong style="font-size:16px">' + signature + "</strong><br>" + motto + "<br><br>M. " + anchor("tel:" + phone.replaceAll("-", ""), phone) + "<br>E. " + anchor("mailto:" + mailbox, mailbox) + "<br>W. " + anchor(site, site) + "</div></div></body></html>";
  return { subject: copy.subject, reply_to: mailbox, text, html };
}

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

// lib/journey-checklist.ts
var stages = [
  { name: "\uAC80\uC0C9", title: "\uAC80\uC0C9 \uACB0\uACFC\uC5D0\uC11C \uCC3E\uC744 \uC218 \uC788\uB098\uC694?", items: [
    {
      id: "brand",
      question: "\uBE0C\uB79C\uB4DC\uBA85\uC744 \uAC80\uC0C9\uD558\uBA74 \uACF5\uC2DD \uD648\uD398\uC774\uC9C0\uAC00 \uBCF4\uC774\uB098\uC694?",
      hint: "\uB124\uC774\uBC84\uC640 \uAD6C\uAE00\uC5D0\uC11C \uAC80\uC0C9\uD574 \uACF5\uC2DD \uC8FC\uC18C\uAC00 \uB9DE\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
      action: "\uD648\uD398\uC774\uC9C0 \uC81C\uBAA9\uC5D0 \uACF5\uC2DD \uBE0C\uB79C\uB4DC\uBA85\uC744 \uB123\uACE0 \uAC80\uC0C9 \uB3C4\uAD6C\uC5D0\uC11C \uB300\uD45C \uC8FC\uC18C\uC758 \uC0C9\uC778 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."
    },
    {
      id: "service",
      question: "\uBE0C\uB79C\uB4DC\uBA85 \uC5C6\uC774 \uC11C\uBE44\uC2A4 \uC774\uB984\uC73C\uB85C\uB3C4 \uACE0\uAC1D\uC774 \uCC3E\uC744 \uC218 \uC788\uB098\uC694?",
      hint: "\uACE0\uAC1D\uC774 \uC2E4\uC81C\uB85C \uC4F0\uB294 \uAC80\uC0C9\uC5B4\uB85C \uC11C\uBE44\uC2A4 \uC0C1\uC138 \uD398\uC774\uC9C0\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.",
      action: "\uACE0\uAC1D\uC774 \uC790\uC8FC \uC4F0\uB294 \uC11C\uBE44\uC2A4\uBA85\uC73C\uB85C \uC0C1\uC138 \uD398\uC774\uC9C0 \uC81C\uBAA9\uACFC \uCCAB \uBB38\uB2E8\uC744 \uB2E4\uB4EC\uACE0 \uAD00\uB828 \uAE00\uC5D0\uC11C \uC5F0\uACB0\uD558\uC138\uC694."
    },
    {
      id: "landing",
      question: "\uAC80\uC0C9 \uACB0\uACFC\uB97C \uB204\uB974\uBA74 \uC6D0\uD558\uB294 \uD398\uC774\uC9C0\uAC00 \uBC14\uB85C \uC5F4\uB9AC\uB098\uC694?",
      hint: "\uC624\uB958 \uD654\uBA74\uC774\uB098 \uC5C9\uB6B1\uD55C \uD398\uC774\uC9C0\uB85C \uC774\uB3D9\uD558\uC9C0 \uC54A\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
      action: "\uC624\uB958\uAC00 \uB09C \uAC80\uC0C9 \uC8FC\uC18C\uB97C \uBAA9\uB85D\uC73C\uB85C \uB9CC\uB4E4\uACE0 \uAC01\uAC01 \uC54C\uB9DE\uC740 \uCD5C\uC2E0 \uD398\uC774\uC9C0\uB85C \uC5F0\uACB0\uD558\uC138\uC694.",
      critical: true
    }
  ] },
  { name: "\uB2F5\uBCC0", title: "\uACE0\uAC1D\uC774 \uB2F5\uC744 \uBC14\uB85C \uCC3E\uC744 \uC218 \uC788\uB098\uC694?", items: [
    {
      id: "offer",
      question: "\uCCAB \uD654\uBA74\uC5D0\uC11C \uB204\uAD6C\uC5D0\uAC8C \uC5B4\uB5A4 \uB3C4\uC6C0\uC744 \uC8FC\uB294\uC9C0 \uC54C \uC218 \uC788\uB098\uC694?",
      hint: "\uCC98\uC74C \uBCF8 \uC0AC\uB78C\uC774 \uC11C\uBE44\uC2A4 \uB300\uC0C1\uC744 \uD55C \uBB38\uC7A5\uC73C\uB85C \uC124\uBA85\uD560 \uC218 \uC788\uB098\uC694?",
      action: "\uCCAB \uD654\uBA74\uC5D0 \uACE0\uAC1D\uC758 \uC0C1\uD669\uACFC \uC81C\uACF5\uD558\uB294 \uACB0\uACFC\uB97C \uD55C \uBB38\uC7A5\uC73C\uB85C \uC801\uC73C\uC138\uC694."
    },
    {
      id: "faq",
      question: "\uBC18\uBCF5\uD574\uC11C \uBC1B\uB294 \uC9C8\uBB38\uC5D0 \uAD6C\uCCB4\uC801\uC778 \uB2F5\uC774 \uC788\uB098\uC694?",
      hint: "\uC608\uB97C \uB4E4\uC5B4 \u201C\uC900\uBE44\uBB3C\uC740 \uBB34\uC5C7\uC778\uAC00\uC694?\u201D \uBC14\uB85C \uC544\uB798\uC5D0 \uB2F5\uC774 \uC788\uB098\uC694?",
      action: "\uCD5C\uADFC \uC0C1\uB2F4\uC5D0\uC11C \uBC18\uBCF5\uB41C \uC9C8\uBB38 \uC138 \uAC00\uC9C0\uB97C \uACE8\uB77C \uC9C8\uBB38 \uC544\uB798\uC5D0 \uACB0\uB860\uBD80\uD130 \uC801\uC73C\uC138\uC694."
    },
    {
      id: "text",
      question: "\uC911\uC694\uD55C \uC815\uBCF4\uAC00 \uC120\uD0DD\uD558\uAC70\uB098 \uBCF5\uC0AC\uD560 \uC218 \uC788\uB294 \uAE00\uB85C \uC81C\uACF5\uB418\uB098\uC694?",
      hint: "\uC774\uBBF8\uC9C0\uC5D0 \uC801\uD78C \uC870\uAC74\uACFC \uAC00\uACA9\uC744 \uD398\uC774\uC9C0 \uC548\uC5D0\uC11C\uB3C4 \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.",
      action: "\uC774\uBBF8\uC9C0\uC5D0\uB9CC \uC788\uB294 \uAC00\uACA9, \uC774\uC6A9 \uC870\uAC74, \uC791\uC5C5 \uBC94\uC704\uB97C \uBCF8\uBB38\uC5D0\uB3C4 \uD14D\uC2A4\uD2B8\uB85C \uC801\uC73C\uC138\uC694."
    }
  ] },
  { name: "AI", title: "AI\uAC00 \uC815\uD655\uD55C \uC815\uBCF4\uB97C \uC778\uC6A9\uD558\uB098\uC694?", items: [
    {
      id: "facts",
      question: "\uD648\uD398\uC774\uC9C0\uC640 \uC678\uBD80 \uCC44\uB110\uC758 \uC5C5\uCCB4 \uC815\uBCF4\uAC00 \uC77C\uCE58\uD558\uB098\uC694?",
      hint: "\uC9C0\uB3C4, \uBE14\uB85C\uADF8, \uD648\uD398\uC774\uC9C0\uC5D0\uC11C \uC0C1\uD638\uC640 \uC11C\uBE44\uC2A4, \uC5F0\uB77D\uCC98\uB97C \uBE44\uAD50\uD558\uC138\uC694.",
      action: "\uB300\uD45C \uC0C1\uD638, \uC5F0\uB77D\uCC98, \uC11C\uBE44\uC2A4 \uBC94\uC704\uB97C \uD55C \uACF3\uC5D0 \uC815\uB9AC\uD558\uACE0 \uC624\uB798\uB41C \uCC44\uB110\uBD80\uD130 \uC218\uC815\uD558\uC138\uC694."
    },
    {
      id: "proof",
      question: "\uC11C\uBE44\uC2A4\uC758 \uAC15\uC810\uC744 \uB4B7\uBC1B\uCE68\uD558\uB294 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC788\uB098\uC694?",
      hint: "\uC791\uC5C5 \uBC94\uC704, \uAE30\uAC04, \uACB0\uACFC\uAC00 \uC801\uD78C \uC0AC\uB840 \uD398\uC774\uC9C0\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.",
      action: "\uACF5\uAC1C \uAC00\uB2A5\uD55C \uC0AC\uB840 \uD558\uB098\uC5D0 \uC791\uC5C5 \uAE30\uAC04\uACFC \uBC94\uC704, \uACB0\uACFC\uC758 \uCE21\uC815 \uAE30\uC900\uC744 \uD568\uAED8 \uAE30\uB85D\uD558\uC138\uC694."
    },
    {
      id: "citation",
      question: "AI \uB2F5\uBCC0\uC5D0\uC11C \uC6B0\uB9AC \uC11C\uBE44\uC2A4\uB97C \uC815\uD655\uD788 \uC124\uBA85\uD558\uACE0 \uACF5\uC2DD \uCD9C\uCC98\uB97C \uC5F0\uACB0\uD558\uB098\uC694?",
      hint: "ChatGPT\uB098 Gemini\uC5D0 \uBE0C\uB79C\uB4DC\uC640 \uC11C\uBE44\uC2A4\uB97C \uBB3B\uACE0 \uCD9C\uCC98 \uB9C1\uD06C\uB97C \uC9C1\uC811 \uC5F4\uC5B4\uBCF4\uC138\uC694.",
      action: "\uC9C8\uBB38\uACFC \uB0A0\uC9DC, \uB2F5\uBCC0\uC758 \uCD9C\uCC98\uB97C \uAE30\uB85D\uD558\uC138\uC694. \uC124\uBA85\uC774 \uD2C0\uB838\uB2E4\uBA74 \uACF5\uC2DD \uD398\uC774\uC9C0\uC758 \uD574\uB2F9 \uBB38\uC7A5\uC744 \uBA85\uD655\uD788 \uACE0\uCE58\uACE0 \uB2E4\uC2DC \uBE44\uAD50\uD558\uC138\uC694."
    }
  ] },
  { name: "\uBE44\uAD50", title: "\uC120\uD0DD\uC5D0 \uD544\uC694\uD55C \uC815\uBCF4\uAC00 \uC788\uB098\uC694?", items: [
    {
      id: "scope",
      question: "\uC11C\uBE44\uC2A4\uC5D0 \uD3EC\uD568\uB418\uB294 \uC77C\uACFC \uC81C\uC678\uB418\uB294 \uC77C\uC774 \uAD6C\uBD84\uB418\uB098\uC694?",
      hint: "\uC2E0\uCCAD\uD558\uBA74 \uBB34\uC5C7\uC744 \uBC1B\uB294\uC9C0, \uBB34\uC5C7\uC774 \uBCC4\uB3C4\uC778\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
      action: "\uC11C\uBE44\uC2A4 \uC18C\uAC1C\uC5D0 \uAE30\uBCF8 \uC81C\uACF5 \uD56D\uBAA9\uACFC \uCD94\uAC00 \uBE44\uC6A9\uC774 \uB4DC\uB294 \uD56D\uBAA9\uC744 \uB098\uB780\uD788 \uD45C\uC2DC\uD558\uC138\uC694."
    },
    {
      id: "cost",
      question: "\uAC00\uACA9\uC774\uB098 \uACAC\uC801\uC774 \uB2EC\uB77C\uC9C0\uB294 \uC870\uAC74\uC744 \uD655\uC778\uD560 \uC218 \uC788\uB098\uC694?",
      hint: "\uC815\uAC00\uAC00 \uC5C6\uB2E4\uBA74 \uC791\uC5C5\uB7C9, \uAE30\uAC04 \uB4F1 \uACAC\uC801 \uAE30\uC900\uC744 \uCC3E\uC544\uBCF4\uC138\uC694.",
      action: "\uAC00\uACA9\uC744 \uACB0\uC815\uD558\uB294 \uC870\uAC74\uACFC \uC870\uAC74\uBCC4 \uACAC\uC801 \uC608\uC2DC\uB97C \uD558\uB098\uC529 \uACF5\uAC1C\uD558\uC138\uC694."
    },
    {
      id: "process",
      question: "\uBB38\uC758\uD55C \uB4A4\uC758 \uC808\uCC28\uC640 \uC608\uC0C1 \uC77C\uC815\uC774 \uC548\uB0B4\uB418\uC5B4 \uC788\uB098\uC694?",
      hint: "\uCCAB \uC0C1\uB2F4\uBD80\uD130 \uC11C\uBE44\uC2A4 \uC644\uB8CC\uAE4C\uC9C0\uC758 \uD750\uB984\uC744 \uB530\uB77C\uAC00 \uBCF4\uC138\uC694.",
      action: "\uC0C1\uB2F4, \uACC4\uC57D, \uC791\uC5C5, \uC644\uB8CC \uC21C\uC11C\uB85C \uC608\uC0C1 \uC18C\uC694 \uAE30\uAC04\uACFC \uACE0\uAC1D \uC900\uBE44\uBB3C\uC744 \uC801\uC73C\uC138\uC694."
    }
  ] },
  { name: "\uBB38\uC758", title: "\uD734\uB300\uD3F0\uACFC PC\uC5D0\uC11C \uBB38\uC758\uD558\uAE30 \uC26C\uC6B4\uAC00\uC694?", items: [
    {
      id: "button",
      question: "\uC11C\uBE44\uC2A4\uB97C \uC77D\uC740 \uC790\uB9AC\uC5D0\uC11C \uBB38\uC758 \uBC84\uD2BC\uC744 \uCC3E\uC744 \uC218 \uC788\uB098\uC694?",
      hint: "\uD734\uB300\uD3F0\uC5D0\uC11C\uB3C4 \uBA54\uB274\uB97C \uB2E4\uC2DC \uCC3E\uC9C0 \uC54A\uACE0 \uBB38\uC758 \uD654\uBA74\uC73C\uB85C \uAC08 \uC218 \uC788\uB098\uC694?",
      action: "\uC11C\uBE44\uC2A4 \uC124\uBA85\uACFC \uAC00\uACA9 \uC548\uB0B4 \uBC14\uB85C \uB4A4\uC5D0 \uBAA9\uC801\uC774 \uBD84\uBA85\uD55C \uBB38\uC758 \uBC84\uD2BC\uC744 \uCD94\uAC00\uD558\uC138\uC694."
    },
    {
      id: "form",
      question: "\uD544\uC218 \uC785\uB825\uB780\uC774 \uAF2D \uD544\uC694\uD55C \uC815\uBCF4\uB85C \uC81C\uD55C\uB418\uC5B4 \uC788\uB098\uC694?",
      hint: "\uC9C0\uAE08 \uB2F5\uD558\uAE30 \uC5B4\uB824\uC6B4 \uD56D\uBAA9\uC774 \uD544\uC218\uB85C \uC9C0\uC815\uB410\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uC138\uC694.",
      action: "\uCCAB \uD68C\uC2E0\uC5D0 \uD544\uC694\uD558\uC9C0 \uC54A\uC740 \uD56D\uBAA9\uC744 \uC120\uD0DD\uC73C\uB85C \uBC14\uAFB8\uACE0 \uD544\uC218 \uD56D\uBAA9\uC744 \uAD6C\uBD84\uD558\uC138\uC694."
    },
    {
      id: "submit",
      question: "\uBAA8\uBC14\uC77C\uACFC PC \uBAA8\uB450\uC5D0\uC11C \uBB38\uC758\uB97C \uB05D\uAE4C\uC9C0 \uC81C\uCD9C\uD560 \uC218 \uC788\uB098\uC694?",
      hint: "\uB2F4\uB2F9\uC790\uC640 \uD611\uC758\uD574 \uD14C\uC2A4\uD2B8\uD558\uACE0 \uC624\uB958 \uC548\uB0B4\uC640 \uC644\uB8CC \uD654\uBA74\uC744 \uD655\uC778\uD558\uC138\uC694.",
      action: "\uD14C\uC2A4\uD2B8 \uD658\uACBD\uC5D0\uC11C \uAE30\uAE30\uBCC4 \uC81C\uCD9C\uC744 \uC7AC\uD604\uD558\uACE0 \uC804\uC1A1\uC744 \uB9C9\uB294 \uC785\uB825 \uC624\uB958\uB098 \uBC84\uD2BC \uBB38\uC81C\uBD80\uD130 \uC218\uC815\uD558\uC138\uC694.",
      critical: true
    }
  ] },
  { name: "\uC811\uC218", title: "\uC811\uC218\uB41C \uBB38\uC758\uAC00 \uD68C\uC2E0\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB098\uC694?", items: [
    {
      id: "inbox",
      question: "\uC81C\uCD9C\uD55C \uBB38\uC758\uAC00 \uAD00\uB9AC\uC790 \uC811\uC218\uD568\uC5D0 \uBE60\uC9D0\uC5C6\uC774 \uB0A8\uB098\uC694?",
      hint: "\uD14C\uC2A4\uD2B8 \uC81C\uCD9C \uC2DC\uAC01\uACFC \uC811\uC218\uD568\uC758 \uAC74\uC218, \uC5F0\uB77D\uCC98\uB97C \uB300\uC870\uD558\uC138\uC694.",
      action: "\uC644\uB8CC \uD654\uBA74\uC740 \uB5B4\uC9C0\uB9CC \uC800\uC7A5\uB418\uC9C0 \uC54A\uC740 \uAC74\uC774 \uC788\uB294\uC9C0 \uD655\uC778\uD558\uACE0 \uC800\uC7A5 \uC624\uB958\uBD80\uD130 \uD574\uACB0\uD558\uC138\uC694.",
      critical: true
    },
    {
      id: "alert",
      question: "\uB2F4\uB2F9\uC790\uAC00 \uC0C8 \uBB38\uC758\uB97C \uC81C\uB54C \uD655\uC778\uD560 \uC218 \uC788\uB098\uC694?",
      hint: "\uC54C\uB9BC\uC774 \uB3C4\uCC29\uD558\uB294 \uC8FC\uC18C\uC640 \uB2F4\uB2F9\uC790\uAC00 \uC790\uB9AC\uB97C \uBE44\uC6B8 \uB54C\uC758 \uC808\uCC28\uB97C \uD655\uC778\uD558\uC138\uC694.",
      action: "\uC218\uC2E0\uD568\uACFC \uC2A4\uD338\uD568\uC744 \uD655\uC778\uD558\uACE0 \uB2F4\uB2F9\uC790 \uBD80\uC7AC \uC2DC \uC811\uC218\uD568\uC744 \uD655\uC778\uD560 \uC0AC\uB78C\uC744 \uC9C0\uC815\uD558\uC138\uC694."
    },
    {
      id: "reply",
      question: "\uD68C\uC2E0\uC774 \uD544\uC694\uD55C \uBB38\uC758\uC640 \uCC98\uB9AC\uD55C \uBB38\uC758\uB97C \uAD6C\uBD84\uD560 \uC218 \uC788\uB098\uC694?",
      hint: "\uB2F4\uB2F9\uC790, \uD68C\uC2E0 \uC0C1\uD0DC, \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uC5B4\uB514\uC11C \uD655\uC778\uD558\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uC138\uC694.",
      action: "\uC811\uC218\uD568\uC5D0\uC11C \uBBF8\uD68C\uC2E0 \uAC74\uC744 \uBAA8\uC544 \uB2F4\uB2F9\uC790\uC640 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uC9C0\uC815\uD558\uACE0 \uD68C\uC2E0 \uD6C4 \uC0C1\uD0DC\uB97C \uBCC0\uACBD\uD558\uC138\uC694."
    }
  ] }
];
var items = stages.flatMap((s, stage) => s.items.map((item) => ({ ...item, stage })));
function completeAnswers(value) {
  if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).length !== items.length) return false;
  return items.every(({ id }) => {
    const choice = value[id];
    return Object.hasOwn(value, id) && (choice === "yes" || choice === "no" || choice === "unsure");
  });
}

// lib/lead-server.ts
function validateLead(p) {
  const kind = p.lead_type;
  if (typeof kind !== "string" || !["checklist", "checklist_result", "deck", "contact", "project_inquiry", "tool_audit"].includes(kind) || (p.consent !== true || p.transfer_consent !== true)) throw Error("\uC811\uC218 \uC720\uD615\uACFC \uD544\uC218 \uB3D9\uC758\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  if (typeof p.request_id !== "string" || !/^\w{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(p.request_id) || !/^[a-f\d-]+$/i.test(p.request_id)) throw Error("\uC694\uCCAD \uBC88\uD638\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
  const contact = String(p.contact_value || "").trim(), site2 = String(p.website_url || "").trim();
  if (!validEmail(contact) || /[,;<>]/.test(contact)) throw Error("\uD68C\uC2E0\uBC1B\uC744 \uC774\uBA54\uC77C \uC8FC\uC18C \uD55C \uAC1C\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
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
  if (site2.length > 500 || needsBrand && !site2 || !needsBrand && site2 && !/^https?:\/\//i.test(site2)) throw Error("\uC6F9\uC0AC\uC774\uD2B8 \uC8FC\uC18C \uB610\uB294 \uBE0C\uB79C\uB4DC\uBA85\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  const tags2 = p.selected_topics || [];
  if (!Array.isArray(tags2) || tags2.length > 7 || tags2.some((v) => !topics.includes(v))) throw Error("\uC120\uD0DD\uD55C \uACFC\uC81C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
  if (typeof p.source_path !== "string" || !/^\/(?!\/)[\w/-]{0,200}$/.test(p.source_path) || String(p.memo || "").length > 2e3) throw Error("\uC785\uB825 \uB0B4\uC6A9\uC774 \uB108\uBB34 \uAE38\uAC70\uB098 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
  let context = null;
  if (kind === "contact" && p.audit_focus !== void 0) {
    let readFocus2 = function(key, limit) {
      const value = focus[key] ?? "";
      if (typeof value !== "string" || value.length > limit || /[\r\n]/.test(value)) throw Error("\uBE44\uAD50 \uC870\uAC74\uC758 \uAE38\uC774\uC640 \uD615\uC2DD\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      return value.trim();
    };
    var readFocus = readFocus2;
    const focus = p.audit_focus;
    if (!focus || typeof focus !== "object" || Array.isArray(focus)) throw Error("\uBE44\uAD50 \uC870\uAC74\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    const region = readFocus2("region", 120), keywords = readFocus2("keywords", 300), competitors = readFocus2("competitors", 350);
    if (region || keywords || competitors) context = { region, keywords, competitors };
  }
  if (kind === "checklist_result") {
    if (p.version !== "journey-v1" || !completeAnswers(p.answers) || p.source_path !== "/guides/checklist/" || typeof p.contact_value !== "string" || tags2.length || memo) throw Error("18\uAC1C \uBB38\uD56D\uC758 \uB2F5\uBCC0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    context = { version: "journey-v1", answers: p.answers };
  }
  if (kind === "tool_audit") {
    const a = p.audit_context;
    if (!site2 || a?.url !== site2 || !Array.isArray(a.checks) || !a.checks.length || a.checks.length > 12 || a.checks.some((c) => !c || !["\uD655\uC778", "\uC8FC\uC758", "\uB204\uB77D"].includes(c.state) || typeof c.name !== "string" || c.name.length > 50 || typeof c.detail !== "string" || c.detail.length > 600)) throw Error("\uC810\uAC80 \uACB0\uACFC\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    context = { url: site2, checks: a.checks.map(({ name, state, detail }) => ({ name, state, detail })) };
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
  return { attribution, request_id: p.request_id, lead_type: kind, contact_value: contact, website_url: site2, selected_topics: tags2, memo, source_path: p.source_path, audit_context: context };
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
  const deliveries = data || [];
  const signature2 = deliveries.some((d) => d.kind === "resource") ? db.from("lead_reply_signature").select("phone").eq("id", 1).single().then((r) => r.data?.phone) : null;
  await Promise.all(deliveries.map(async ({ lead, kind, attempt }) => {
    try {
      const key = lead.id + "/" + kind, admin = process.env.LEAD_OPERATOR_EMAIL || "osmu_studio@naver.com";
      const labels = { project_inquiry: "\uD504\uB85C\uC81D\uD2B8 \uBB38\uC758", contact: "\uBB34\uB8CC 1\uCC28 \uC9C4\uB2E8", deck: "\uC18C\uAC1C\uC11C", checklist: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8", checklist_result: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uB2F5\uBCC0", tool_audit: "\uC9C4\uB2E8 \uB9AC\uD3EC\uD2B8" };
      const label = labels[String(lead.lead_type)] || "\uD648\uD398\uC774\uC9C0 \uC2E0\uCCAD";
      const receipt = lead.id.slice(-8);
      const text = [lead.lead_type, lead.website_url, lead.contact_value, lead.selected_topics.join(", "), lead.source_path, lead.memo, lead.audit_context && JSON.stringify(lead.audit_context)].filter(Boolean).join("\n");
      const isHook = kind === "webhook", resource = kind === "resource";
      if (lead.lead_type === "checklist_result" && kind !== "operator") throw Error("unexpected delivery channel");
      let bcc = [];
      if (kind === "operator") {
        const copies = await db.from("lead_alert_mailboxes").select("email");
        if (copies.error) throw Error("operator mailboxes unavailable");
        bcc = (copies.data || []).map((row) => String(row.email)).filter((email) => email !== admin);
      }
      const from = process.env.LEAD_EMAIL_FROM || "OSMU STUDIO <notifications@notify.osmu-studio.com>";
      const body = isHook ? { event: "lead.created", id: lead.id, text } : resource ? {
        from: "\uAE40\uC2DC\uC6B0 | OSMU STUDIO <" + (from.match(/<([^<>]+)>/)?.[1] || from) + ">",
        to: [lead.contact_value],
        ...customerReply(String(lead.lead_type), await signature2, "https://www.osmu-studio.com")
      } : {
        from,
        to: [admin],
        ...bcc.length ? { bcc } : {},
        subject: "[\uC624\uC2A4\uBB34\uC2A4\uD29C\uB514\uC624] " + label + " \uC811\uC218 \xB7 " + receipt,
        text: label + " 1\uAC74\uC774 \uC811\uC218\uB410\uC2B5\uB2C8\uB2E4.\n\uC811\uC218\uBC88\uD638 " + receipt + "\n\uC5F0\uB77D\uCC98\uC640 \uC694\uCCAD \uB0B4\uC6A9\uC740 \uAD00\uB9AC\uC790 \uC811\uC218\uD568\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.\n" + new URL(lead.lead_type === "checklist_result" ? "/admin/#inquiries/answers" : "/admin/#inquiries", "https://www.osmu-studio.com").href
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

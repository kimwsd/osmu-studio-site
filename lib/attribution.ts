export const attributionKey='osmu-attribution-v1',consentKey='osmu-attribution-consent';
export function safeLabel(value:unknown){return typeof value==='string'&&/^[a-zA-Z0-9가-힣._ -]{1,100}$/.test(value)&&!/(?:[0-9]{7,}|[0-9]{3}[ ._-][0-9]{3,4}[ ._-][0-9]{4})/.test(value)?value:''}
export function safeSitePath(value:unknown){
  if (value === '/') return value;
  if (typeof value !== "string" || value.length > 200) return "";
  return /^\/(?:services(?:\/[a-z0-9-]+)?|work(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?|insights(?:\/[a-z0-9-]+|\/category\/(?:seo|aeo-geo|website|content|performance|analytics))?|solutions(?:\/[a-z0-9-]+|\/industries\/(?:fitness|beauty|fashion|wedding|dining|hospitality|professional-care|industrial|ecommerce))?|contact|free-audit|about|cheonan|pricing|process|cases|resources|faq|tools(?:\/[a-z0-9-]+)?)\/?$/.test(value) ? value : "";
}
const sources = new Map([
  ['chatgpt.com','chatgpt'], ['chat.openai.com','chatgpt'],
  ['perplexity.ai','perplexity'], ['www.perplexity.ai','perplexity'],
  ['claude.ai','claude'], ['gemini.google.com','gemini'],
  ['copilot.microsoft.com','copilot']
]);
const tags = new Set(sources.values());

// Only exact, known origins and explicit source labels. A click is not proof of a citation.
export function aiReferral(utm:unknown, host:unknown):Record<string,string> {
  const tagged = typeof utm === 'string' && !!utm.trim();
  const value = (tagged ? String(utm) : typeof host === 'string' ? host : '').trim().toLowerCase();
  const name = sources.get(value) || (tagged && tags.has(value) ? value : '');
  return name ? {ai_source:name, ai_source_basis:tagged ? 'utm' : 'referrer'} : {};
}
export function isInsightPath(path:string){
  return /^\/insights\/(?!category\/)[a-z0-9-]+\/?$/.test(path) && !!safeSitePath(path);
}
export function readAttribution(){try{if(sessionStorage.getItem(consentKey)!=='yes')return {};return JSON.parse(sessionStorage.getItem(attributionKey)||'{}')}catch{return {}}}

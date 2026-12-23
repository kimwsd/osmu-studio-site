// Dates of substantive page-content changes; do not advance on every build.
export const identityRevisionDate='2026-12-23';
export const identityRevisionPaths=new Set(['/','/about','/cheonan','/contact','/resources','/services/onpage','/solutions/local']);
export function pageLastModified(path:string):string|undefined{
 if(identityRevisionPaths.has(path))return identityRevisionDate;
 if(['/', '/about', '/services', '/solutions', '/process', '/cases'].includes(path)||path.startsWith('/services/')||path.startsWith('/solutions/'))return '2026-11-11';
 return undefined;
}

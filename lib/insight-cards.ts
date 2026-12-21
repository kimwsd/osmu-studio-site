import type {PostDocument} from './cms-types';

const root='/images/insight-cards/';
export const insightThumb=(slug:string)=>root+slug+'.webp';
export const insightCover=(slug:string)=>root+slug+'.wide.webp';

// The publish RPC expects a real public image URL and description. The release
// build creates this file alongside the page, even when no media was uploaded.
export function withInsightCover(doc:PostDocument):PostDocument {
 if(doc.cover && !doc.cover.startsWith(root))return doc;
 return {...doc,cover:insightCover(doc.slug),coverAlt:doc.title.trim()};
}

import type {NextConfig} from 'next';
import inventory from './lib/funnel-routes.json';
const config:NextConfig={
 trailingSlash:true,poweredByHeader:false,devIndicators:false,skipTrailingSlashRedirect:true,images:{unoptimized:true},
 async redirects(){
  return Object.entries(inventory.redirect).flatMap(([source,destination])=>
   [source,...(source.includes('.')?[]:[source+'/'])].map(path=>({source:path,destination,statusCode:301 as const})));
 }
};
export default config;

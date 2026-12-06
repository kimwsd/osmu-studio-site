import type {NextConfig} from 'next';
import inventory from './lib/funnel-routes.json';
const serviceDeck = '/materials/osmu-studio-service-guide.pdf';
const config:NextConfig={
 trailingSlash:true,poweredByHeader:false,devIndicators:false,skipTrailingSlashRedirect:true,images:{unoptimized:true},
 async headers(){
  return [{source:serviceDeck,headers:[{key:'X-Robots-Tag',value:'noindex'}]}];
 },
 async redirects(){
  const legacy = Object.entries(inventory.redirect).flatMap(([source,destination])=>
   [source,...(source.includes('.')?[]:[source+'/'])].map(path=>({source:path,destination,statusCode:301 as const})));
  return [
   {source:'/guides/deck/',destination:serviceDeck,permanent:false},
   {source:'/guides/deck',destination:serviceDeck,permanent:false},
   ...legacy,
  ];
 }
};
export default config;

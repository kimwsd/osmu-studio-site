import {build} from 'esbuild';
import {resolve} from 'node:path';
await build({
  entryPoints:['scripts/studio-consent.tsx'], outfile:'pages-dist/edition-consent.js',
  bundle:true, minify:true, jsx:'automatic', define:{'process.env.NODE_ENV':'"production"'},
  plugins:[{name:'static-public-page',setup(api){
    api.onResolve({filter:/^next\/navigation$/},()=>({path:'location',namespace:'static-page'}));
    api.onLoad({filter:/.*/,namespace:'static-page'},()=>({contents:'export function usePathname(){return window.location.pathname}',loader:'js'}));
    // The tracking bundle uses only the public configuration published by the CMS.
    api.onLoad({filter:/cms-snapshot\.json$/},async()=>{
      const {readFile}=await import('node:fs/promises');
      const {tracking}=JSON.parse(await readFile(resolve('lib/cms-snapshot.json'),'utf8'));
      return {contents:JSON.stringify({tracking}),loader:'json'};
    });
  }}]
});

import {build} from 'esbuild';
await build({
 stdin:{contents:"export {acceptLead} from './lib/lead-intake';export {deliver} from './lib/lead-server'",resolveDir:process.cwd()},
 bundle:true,platform:'neutral',format:'esm',target:'es2022',outfile:'supabase/functions/conversion-leads/runtime.mjs',
 banner:{js:"import process from 'node:process';"},
 define:{'process.env.LEAD_PUBLIC_ORIGIN':'"https://www.osmu-studio.com"'},
 plugins:[{name:'edge-runtime',setup(ctx){
 ctx.onResolve({filter:/^server-only$/},()=>({path:'server-only',namespace:'empty'}));
 ctx.onLoad({filter:/.*/,namespace:'empty'},()=>({contents:''}));
 ctx.onResolve({filter:/^@supabase\/supabase-js$/},()=>({path:'npm:@supabase/supabase-js@2.119.0',external:true}));
 }}]
});

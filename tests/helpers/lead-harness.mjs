import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {buildSync} from 'esbuild';

// Exercise the actual Next handlers. No credentials, network, real leads or mail.
const source = buildSync({
  stdin: {contents: "export {validateLead} from './lib/lead-server';export {acceptLead} from './lib/lead-intake'", resolveDir:process.cwd()},
  bundle:true, platform:'node', format:'cjs', external:['server-only','@supabase/supabase-js'], write:false
}).outputFiles[0].text;

export const inquiry = {
  request_id:'00000000-0000-4000-8000-000000000099', lead_type:'project_inquiry',
  contact_value:'test@example.com', website_url:'Test brand', memo:'Project inquiry',
  source_path:'/contact/', consent:true, transfer_consent:true
};

export function leadHarness({storage='accepted', timeout=false}={}) {
  const events = [], receipts = [], mail = [];
  let stored;
  const db = {
    async rpc(name, params) {
      events.push(name);
      if (name === 'record_conversion_lead') {
        if (storage === 'error') return {error:true};
        stored = params.p;
        return {data:storage};
      }
      assert.equal(name, 'claim_lead_deliveries');
      assert.equal(params.target, stored.request_id);
      return {data:['operator','resource'].map(kind=>({kind,attempt:1,lead:{id:stored.request_id,...stored}}))};
    },
    from(table) {
      if (table === 'lead_reply_signature') return {select(){return this},eq(){return this},async single(){return {data:{phone:'010-0000-0000'}}}};
      if (table === 'lead_alert_mailboxes') return {async select(){return {data:[]}}};
      assert.equal(table, 'lead_deliveries');
      return {
        update(row){assert.ok(row.sent_at);return this},
        eq(column,value){if(column==='channel')receipts.push(value);return this}
      };
    }
  };
  const module = {exports:{}};
  runInNewContext(source, {
    module, URL, Response, AbortSignal,
    require(id) {
      if (id === 'server-only') return {};
      assert.equal(id, '@supabase/supabase-js');
      return {createClient:()=>db};
    },
    process:{env:{SUPABASE_URL:'mock',SUPABASE_SERVICE_ROLE_KEY:'mock',RESEND_API_KEY:'mock',
      LEAD_OPERATOR_EMAIL:'ops@example.com',LEAD_PUBLIC_ORIGIN:'https://www.osmu-studio.com'}},
    fetch:async(url, init)=>{
      events.push('mail');
      mail.push({url, key:init.headers['Idempotency-Key'], ...JSON.parse(init.body)});
      if (timeout) throw new Error('Timed out');
      return {ok:true};
    }
  });
  return {...module.exports, events, mail, receipts, get stored(){return stored}};
}

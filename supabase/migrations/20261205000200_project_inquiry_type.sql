alter table public.leads
  drop constraint leads_lead_type_check,
  add constraint leads_lead_type_check
    check (lead_type in ('contact','project_inquiry','deck','checklist','tool_audit'));

export const phonePattern = String.raw`(?=(?:\D*\d){8,})\+?[0-9 \(\)\-]{8,20}`;
const phoneNumber = new RegExp('^' + phonePattern + '$');
export function validPhone(value:string){return phoneNumber.test(value.trim())}

export function validEmail(value:string){
 const contact=value.trim();
 if(!contact||contact.length>254)return false;
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
}

export const sectors=['병의원','법률','B2C','B2B','기타'];

export function auditApplicant(input:unknown){
 if(!input||typeof input!=='object')return null;
 const {company,email,industry,phone='',consent,transfer}=input as Record<string,unknown>;
 if(typeof company!=='string'||!company.trim()||company.length>100||/[\r\n]/.test(company)||
    typeof email!=='string'||!validEmail(email)||/[,;<>]/.test(email)||
    typeof industry!=='string'||!sectors.includes(industry)||
    typeof phone!=='string'||(phone.trim()&&!validPhone(phone))||
    consent!==true||transfer!==true)return null;
 return {
  contact_value:email.trim(),consent:true,transfer_consent:true,
  memo:['업체명 · '+company.trim(),'업종 · '+industry,phone.trim()&&'연락처 · '+phone.trim()].filter(Boolean).join('\n')
 };
}

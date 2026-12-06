export const phonePattern = String.raw`(?=(?:\D*\d){8,})\+?[0-9 \(\)\-]{8,20}`;
const phoneNumber = new RegExp('^' + phonePattern + '$');
export function validPhone(value:string){return phoneNumber.test(value.trim())}

export function validEmail(value:string){
 const contact=value.trim();
 if(!contact||contact.length>254)return false;
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
}

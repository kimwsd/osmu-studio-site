export function validReplyContact(value:string,allowPhone:boolean){
 const contact=value.trim();
 if(!contact||contact.length>254)return false;
 if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))return true;
 return allowPhone&&/^\+?[\d ()-]{8,20}$/.test(contact)&&contact.replace(/\D/g,'').length>=8;
}

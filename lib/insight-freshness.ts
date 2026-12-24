const day=86400000;

export function publishedAt(date:string){
  return Date.parse(date.length===10?date+'T00:00:00+09:00':date);
}

export function isNewInsight(date:string,now:number){
  const age=now-publishedAt(date);
  return age>=0 && age<day;
}

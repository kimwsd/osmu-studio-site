const day=86400000;
const koreaDay=(ms:number)=>Math.floor((ms+9*3600000)/day);

export function isNewInsight(date:string,now:number){
  const published=Date.parse(date.length===10?date+'T00:00:00+09:00':date);
  return now>=published && koreaDay(now)-koreaDay(published)<7;
}

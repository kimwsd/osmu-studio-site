export type Profile = {
  kpi:string; volume:number; baseline:number; target:number; minutes_before:number; minutes_after:number;
  groups?:string[];
};

export const searchProfiles:Record<string, Profile> = {
  aeo:{kpi:'공식 답변을 찾은 질문',groups:['비용','기간','신청 조건'],volume:120,baseline:54,target:88,minutes_before:9,minutes_after:6},
  '3eo':{kpi:'색인이 확인된 URL',groups:['서비스','제품','자료실'],volume:160,baseline:90,target:126,minutes_before:6,minutes_after:4},
  geo:{kpi:'공식 출처가 인용된 질문',groups:['브랜드','추천','비교'],volume:100,baseline:24,target:47,minutes_before:12,minutes_after:8}
};

export type Row = {week:number; group:string; total:number; hits:number; logged:number; cost:number; revenue:number; minutes:number};

// Divide integer counts by cumulative shares so every four-week block reconciles.
function part(n:number, i:number, cuts:number[]) {
  return Math.round(n*cuts[i+1])-Math.round(n*cuts[i]);
}

export function records(p?:Profile):Row[] {
  const groups=p ? p.groups??['A팀','B팀','C팀'] : ['브랜드 검색','일반 검색','PMax'];
  return Array.from({length:52},(_,index)=>{
    const week=index+1;
    const wave=Math.sin(week*2.4)+Math.cos(week*.79);
    if(p) {
      const stage=index<44 ? 0 : index<48 ? .35 : 1;
      const count=index<40 ? Math.round(p.baseline*(.72+index*.007)) : p.baseline;
      const met=Math.round(count+(p.target-count)*stage);
      const hits=part(met,index%4,[0,.21,.49,.73,1]);
      const missed=part(p.volume-met,index%4,[0,.28,.51,.8,1]);
      return groups.map((group,i)=>{
        const success=part(hits,i,[0,.36,.65-stage*.13,1]);
        const total=success+part(missed,i,[0,.22,.49+stage*.25,1]);
        const minutes=total*Math.round(p.minutes_before+(p.minutes_after-p.minutes_before)*stage);
        return {week,group,total,hits:success,minutes,logged:success+Number(success>0&&(week+i)%3===0),cost:0,revenue:0};
      });
    }
    return groups.map((group,i)=>{
      const total=Math.round([390,610,930][i]*(.72+index*.008+wave*.045));
      const cost=total*([720,850,660][i]+(week%5)*10);
      const hits=Math.round(total*([.044,.028,.038][i]+wave*.002)*(week>=47?[1.06,.96,.39][i]:1));
      const logged=hits+Math.round(hits*[.12,.08,.27][i]);
      return {week,group,total,hits,logged,cost,revenue:hits*[105000,116000,96000][i],minutes:0};
    });
  }).flat();
}

export function summarize(rows:Row[]) {
  const sums=rows.reduce((a,r)=>({
    total:a.total+r.total,hits:a.hits+r.hits,logged:a.logged+r.logged,cost:a.cost+r.cost,
    revenue:a.revenue+r.revenue,minutes:a.minutes+r.minutes
  }),{total:0,hits:0,logged:0,cost:0,revenue:0,minutes:0});
  const {cost,hits,total,revenue,minutes}=sums;
  return {...sums,rate:total?100*hits/total:0,roas:cost?100*revenue/cost:0,
    cpa:hits?cost/hits:0,cpc:total?cost/total:0,miss:total-hits,time:total?minutes/total:0};
}

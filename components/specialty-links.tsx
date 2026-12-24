import {specialties} from '@/lib/specialties';

export function SpecialtyLinks(){
 return <section className="field-directory">
  <h2>우리 업종에서는 무엇을 확인하나요?</h2>
  <div>{specialties.map(item=><a key={item.id} href={'/solutions/'+item.id+'/'}>
    <strong>{item.name} 마케팅 ↗</strong>
    <h3>{item.question}</h3>
    <p>{item.work}</p>
    <span>확인 지표</span><b>{item.measure}</b>
  </a>)}</div>
 </section>
}

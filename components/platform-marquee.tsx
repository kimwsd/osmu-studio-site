import {mediaDimensions} from '@/lib/media-dimensions';
import rows from '@/lib/platform-logos.json';

export function PlatformMarquee() {
  return (
    <section className="brand-marquee" id="measurement-tools" aria-labelledby="platforms-title">
      <input className="brand-marquee-toggle" id="pause-platforms" type="checkbox" />
      <div className="brand-marquee-header">
        <h2 id="platforms-title">OSMU가 활용하는 플랫폼</h2>
        <label htmlFor="pause-platforms">
          <span className="brand-marquee-sr">로고 움직임 일시정지</span>
        </label>
      </div>
      <div className="brand-marquee-window">
        {[rows[0].slice(0,4),rows[1].slice(0,4),[...rows[0].slice(4),...rows[1].slice(4)]].map(row => (
          <div className="brand-marquee-track" key={row[0][0]}>
            {[0, 1, 2].map(copy => (
              <ul className="brand-marquee-group" key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map(([name, file]) => (
                  <li key={name} title={name}>
                    <img loading="lazy" decoding="async" {...mediaDimensions('/funnel-media/platforms/' + file)} src={'/funnel-media/platforms/' + file} alt={name} /><span aria-hidden="true">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

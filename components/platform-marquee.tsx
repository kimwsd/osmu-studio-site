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
        {rows.map(row => (
          <div className="brand-marquee-track" key={row[0][0]}>
            {[0, 1, 2, 3].map(copy => (
              <ul className="brand-marquee-group" key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map(([name, file]) => {
                  const src = '/funnel-media/platforms/' + file;
                  return <li key={name}>
                    <img src={src} alt="" {...mediaDimensions(src)} decoding="async" fetchPriority="low"/>
                    <span>{name}</span>
                  </li>;
                })}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

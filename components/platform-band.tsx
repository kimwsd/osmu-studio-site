export const heroPlatforms=[
 ['ChatGPT','/funnel-media/platforms/marks/chatgpt.png'],
 ['Gemini','/funnel-media/platforms/marks/gemini.svg'],
 ['Claude','/funnel-media/platforms/marks/claude.svg'],
 ['Perplexity','/funnel-media/platforms/marks/perplexity.svg'],
 ['Google','/funnel-media/platforms/marks/google.png'],
 ['NAVER','/funnel-media/platforms/marks/naver.png'],
 ['네이버 버드 (NAVER Bird)','/images/naver-bird-64.webp'],
 ['메타 뮤즈 (Meta Muse)','/images/meta-muse.png'],
 ['피클 (Pickle)','/images/pickle-64.webp'],
] as const;

export function PlatformBand(){return <section className="os-platforms" aria-label="검색·AI 서비스"><h2>SEARCH &amp; AI PLATFORMS</h2>
   <div>{heroPlatforms.map(([name,src])=><div key={src}><img loading="lazy" decoding="async" src={src} width={36} height={36} alt=""/>{name.split(' (')[0]}</div>)}</div>
 </section>}

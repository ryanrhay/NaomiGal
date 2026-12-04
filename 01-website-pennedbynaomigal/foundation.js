/* HeARTwork Foundation — the non-profit page.
   Verbatim legal/mission copy provided by Naomi. Donations are directed to
   the Bibas family fund (jGive) until the Foundation launches operations. */
const { useState: useFdnState } = React;

const NG_BIBAS_URL = 'https://www.jgive.com/new/en/ils/donation-targets/159183';
const NG_OCN = '1001647729';
const openExt = (url) => window.open(url, '_blank', 'noopener');

/* ---- Hero: white logo on ink, the mission in three verbs ---- */
function FoundationHero() {
  return (
    <section className="ng-hero" style={{ background:'var(--ink)', color:'var(--paper)', position:'relative', overflow:'hidden',
      padding:'clamp(48px,8vw,92px) var(--pad-x) clamp(52px,8vw,84px)' }}>
      <div className="ng-hero-bg is-ink" aria-hidden="true">
        <img src="assets/hero-1.jpg" alt="" decoding="async"/>
        <img src="assets/hero-2.jpg" alt="" decoding="async"/>
        <img src="assets/hero-3.jpg" alt="" decoding="async"/>
        <img src="assets/hero-4.jpg" alt="" decoding="async"/>
        <img src="assets/hero-5.jpg" alt="" decoding="async"/>
        <div className="ng-hero-veil-ink"></div>
      </div>
      <div style={{ maxWidth:1120, margin:'0 auto', position:'relative', zIndex:3 }}>
        <Reveal>
          <img src="assets/heartwork-logo-light.png" alt="heARTwork, penned by Naomi Gal"
            decoding="async" style={{ display:'block', height:'clamp(96px,14vw,148px)', width:'auto', margin:'0 0 clamp(18px,3vw,28px)' }}/>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ marginBottom:'clamp(18px,3vw,26px)', fontFamily:'var(--font-sans)', fontWeight:300,
            fontSize:15, lineHeight:1.5, color:'rgba(251,251,250,.66)', borderLeft:'2px solid var(--marker-red)',
            paddingLeft:14, maxWidth:'34ch' }}>
            A foundation still being built. The work it exists for is already happening.
          </div>
        </Reveal>
        <Reveal delay={220}>
          <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:700, letterSpacing:'-.015em', lineHeight:1.04,
            fontSize:'clamp(34px,5.6vw,66px)', margin:'0 0 clamp(18px,3vw,24px)', maxWidth:'16ch' }}>
            Preserving memory.<br/>Educating generations.<br/><span style={{ color:'var(--marker-red)' }}>Honoring lives.</span>
          </h1>
        </Reveal>
        <Reveal delay={320}>
          <p style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:'clamp(17px,2.4vw,21px)', lineHeight:1.55,
            color:'rgba(251,251,250,.78)', maxWidth:560, margin:'0 0 clamp(26px,4vw,34px)' }}>
            Through art, storytelling and remembrance, so that no life becomes a number.
          </p>
        </Reveal>
        <Reveal delay={420}>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
            <Button kind="red" onClick={()=>openExt(NG_BIBAS_URL)}>Support the Bibas family →</Button>
            <Button kind="ghost" onClick={()=>{ const el=document.getElementById('fdn-mission'); if(el){ const y=el.getBoundingClientRect().top+window.pageYOffset-64; window.scrollTo({top:y, behavior:'smooth'}); } }}
              style={{ color:'var(--paper)', borderColor:'rgba(251,251,250,.4)' }}>Our mission ↓</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Mission: the Pirkei Avot charge + the exhibition film ---- */
function FoundationMission() {
  return (
    <section id="fdn-mission" style={{ background:'var(--paper)',
      padding:'clamp(52px,8vw,88px) var(--pad-x)' }}>
      <div className="ng-fdn-mission" style={{ maxWidth:1120, margin:'0 auto' }}>
        <Reveal>
          <div>
            <blockquote style={{ margin:0, fontFamily:'var(--font-sans)', fontWeight:700, letterSpacing:'-.01em',
              fontSize:'clamp(24px,3.6vw,40px)', lineHeight:1.16, color:'var(--ink)', maxWidth:'18ch' }}>
              “It is not up to you to finish the work, but neither are you free to <span style={{ color:'var(--marker-red)' }}>desist</span> from it.”
            </blockquote>
            <div style={{ marginTop:16, fontFamily:'var(--font-sans)', fontWeight:700, fontSize:14,
              color:'var(--graphite)', letterSpacing:'.02em' }}>Pirkei Avot 2:16</div>
            <p style={{ fontSize:'clamp(16px,1.9vw,18px)', lineHeight:1.65, color:'var(--ink-soft)', maxWidth:'46ch',
              margin:'clamp(24px,3.5vw,32px) 0 0' }}>
              The Foundation carries that work forward: one face, one story, one booklet at a time, so it’s kept, told and handed on to the next generation.
            </p>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="ng-fdn-videowrap" style={{ display:'flex', justifyContent:'center' }}>
            <div style={{ position:'relative', width:'min(340px, 82vw)', aspectRatio:'9/16', borderRadius:'var(--radius-lg)',
              overflow:'hidden', background:'#000', boxShadow:'0 24px 60px rgba(20,17,15,.24)' }}>
              <video src="assets/foundation-video.mp4" controls playsInline preload="metadata"
                poster="assets/foundation-poster.jpg"
                style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }}></video>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- What we're building: the three pillars, verbatim ---- */
function FoundationPillars() {
  const pillars = [
    ['Preserving memory', 'Keeping the record of lives and moments the world can’t afford to forget.'],
    ['Educating future generations', 'Turning remembrance into teaching, so the next generation carries it.'],
    ['Honoring lives', 'Giving the person behind every name their face back, in art and in story.'],
  ];
  return (
    <section style={{ background:'var(--white)',
      padding:'clamp(48px,7vw,76px) var(--pad-x)' }}>
      <div style={{ maxWidth:1120, margin:'0 auto' }}>
        <Reveal>
          <p style={{ fontSize:'clamp(20px,2.8vw,27px)', lineHeight:1.5, letterSpacing:'-.01em', color:'var(--ink)',
            maxWidth:'40ch', margin:'0 0 clamp(32px,5vw,48px)', textWrap:'balance' }}>
            HeARTwork Foundation exists to preserve memory, teach the generations that follow, and honor lives through art, storytelling and remembrance.
          </p>
        </Reveal>
        <div className="ng-fdn-pillars">
          {pillars.map(([t,d],i)=>(
            <Reveal key={i} delay={i*90}>
              <div style={{ borderTop:'2px solid var(--ink)', paddingTop:16 }}>
                <div style={{ fontFamily:'var(--font-sans)', fontWeight:700, fontSize:'clamp(17px,2.1vw,20px)',
                  letterSpacing:'-.01em', color:'var(--ink)', marginBottom:8 }}>{t}</div>
                <p style={{ fontSize:15, lineHeight:1.6, color:'var(--graphite)', margin:0 }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Registration status: the verbatim legal facts ---- */
function FoundationStatus() {
  const notes = [
    'Incorporated in Ontario, Canada, under corporation number ' + NG_OCN + ', received in June 2026.',
    'We are still completing the non-profit and charitable registration requirements.',
    'Full charitable operations are planned to begin in October 2026.',
  ];
  return (
    <section style={{ background:'var(--paper)',
      padding:'clamp(48px,7vw,76px) var(--pad-x)' }}>
      <div className="ng-fdn-status" style={{ maxWidth:1120, margin:'0 auto' }}>
        <Reveal>
          <div>
            <h2 style={{ fontSize:'clamp(26px,3.6vw,40px)', fontWeight:700, letterSpacing:'-.015em', lineHeight:1.08,
              margin:'0 0 16px', maxWidth:'15ch' }}>Registered, and building toward our launch.</h2>
            <p style={{ fontSize:16, lineHeight:1.65, color:'var(--ink-soft)', maxWidth:'44ch', margin:0 }}>
              As of June 2026, HeARTwork Foundation has completed its Ontario registration. We’re aiming to
              begin full charitable operations in October 2026, once all the regulatory and registration
              requirements are in place.
            </p>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div style={{ background:'var(--white)', borderRadius:'var(--radius-lg)', border:'1px solid var(--line)',
            boxShadow:'var(--shadow-sheet)', overflow:'hidden' }}>
            {notes.map((n,i)=>(
              <p key={i} style={{ margin:0, padding:'18px clamp(18px,3vw,24px)', borderTop: i? '1px solid var(--line)':'none',
                fontSize:15.5, lineHeight:1.6, color:'var(--ink-soft)' }}>{n}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Donate: directed to the Bibas family fund ---- */
function FoundationDonate() {
  return (
    <section style={{ background:'var(--ink)', color:'var(--paper)', padding:'clamp(56px,9vw,92px) var(--pad-x)' }}>
      <div style={{ maxWidth:760, margin:'0 auto', textAlign:'center' }}>
        <Reveal>
          <h2 style={{ fontFamily:'var(--font-sans)', fontWeight:700, fontSize:'clamp(30px,4.6vw,52px)',
            letterSpacing:'-.015em', lineHeight:1.06, margin:'0 0 18px' }}>
            Right now, we’re standing with the <span style={{ color:'var(--marker-red)' }}>Bibas family</span>.
          </h2>
          <p style={{ fontSize:'clamp(16px,2vw,18px)', lineHeight:1.65, color:'rgba(251,251,250,.78)',
            margin:'0 auto 30px', maxWidth:'50ch' }}>
            Until the Foundation begins charitable operations, we’re sending support to the Bibas family. Every
            contribution goes straight to them, through their official fund.
          </p>
          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <Button kind="red" onClick={()=>openExt(NG_BIBAS_URL)}>Donate to the Bibas family →</Button>
          </div>
          <p style={{ fontSize:12.5, color:'rgba(251,251,250,.5)', margin:'22px 0 0' }}>
            Donations are processed by jGive. HeARTwork Foundation does not collect these funds.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FoundationPage({ go }) {
  return (
    <main>
      <FoundationHero/>
      <FoundationMission/>
      <FoundationPillars/>
      <FoundationStatus/>
      <FoundationDonate/>
    </main>
  );
}

Object.assign(window, { FoundationPage });

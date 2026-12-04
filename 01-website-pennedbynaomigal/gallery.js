/* Hostages — the full index of the October 7 hostages.
   No faces: a typographic register you can search, filter and jump through. */
const { useState: useHostagesState } = React;

const NG_LAST = (p) => {
  const parts = p.name.replace(/\(.*?\)/g, ' ').trim().split(/\s+/);
  return parts[parts.length - 1];
};
const NG_LETTER = (p) => NG_LAST(p).replace(/^[^A-Za-z]+/, '').charAt(0).toUpperCase() || '#';

function HostagesPage({ go }) {
  const [filter, setFilter] = useHostagesState('all');
  const [q, setQ] = useHostagesState('');
  const [sel, setSel] = useHostagesState(null);
  const all = window.NG_PEOPLE;
  const counts = {
    all: all.length,
    held: all.filter(p=>p.status==='held').length,
    returned: all.filter(p=>p.status==='returned').length,
    memory: all.filter(p=>p.status==='memory').length,
  };
  const tabs = [
    ['all',      'All'],
    ['held',     'Still held'],
    ['returned', 'Home'],
    ['memory',   'Of blessed memory'],
  ];
  let list = all;
  if (filter !== 'all') list = list.filter(p => p.status === filter);
  if (q) {
    const needle = q.toLowerCase();
    list = list.filter(p => (p.name+' '+p.place+' '+p.line).toLowerCase().includes(needle));
  }
  const sorted = [...list].sort((a,b)=> NG_LAST(a).localeCompare(NG_LAST(b), 'en'));
  const groups = [];
  sorted.forEach(p => {
    const L = NG_LETTER(p);
    const last = groups[groups.length-1];
    if (last && last.letter === L) last.items.push(p);
    else groups.push({ letter:L, items:[p] });
  });
  const present = new Set(groups.map(g=>g.letter));
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const jump = (L) => {
    const el = document.getElementById('ng-letter-'+L);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 120, behavior:'smooth' });
  };

  return (
    <main style={{ background:'var(--paper)' }}>
      {sel && <PersonProfile person={sel} onClose={()=>setSel(null)} />}
      <section style={{ borderBottom:'1px solid var(--line)', padding:'clamp(36px,6vw,56px) var(--pad-x) 28px' }}>
        <div style={{ maxWidth:1180, margin:'0 auto' }}>
          <h1 style={{ fontSize:'clamp(38px,6vw,72px)', fontWeight:700, letterSpacing:'-.015em', lineHeight:1.02, margin:'0 0 12px' }}>
            Every <span style={{ color:'var(--marker-red)' }}>name</span>, every status.
          </h1>
          <p style={{ fontSize:18, lineHeight:1.6, color:'var(--ink-soft)', maxWidth:'62ch', margin:0 }}>
            The full list, in alphabetical order. Search a name or a place, or open a name to read their line.
          </p>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:30,
            gap:18, flexWrap:'wrap' }}>
            <div className="ng-reg-tabs">
              {tabs.map(([k,label])=>(
                <button key={k} onClick={()=>setFilter(k)}
                  className={'ng-reg-tab' + (filter===k ? ' is-on' : '')}>
                  {label}<span>{counts[k]}</span>
                </button>
              ))}
            </div>
            <label className="ng-searchbox" aria-label="Search hostages by name or place">
              <input value={q} onChange={e=>setQ(e.target.value)} type="search"
                placeholder="Search a name or a place" className="ng-search"/>
              {q && (
                <button type="button" className="ng-searchbox-clear" aria-label="Clear search"
                  onClick={()=>setQ('')}><CloseIcon size={15}/></button>
              )}
            </label>
          </div>
        </div>
      </section>

      <section style={{ padding:'clamp(22px,3.5vw,34px) var(--pad-x) clamp(48px,7.5vw,72px)' }}>
        <div className="ng-index-wrap" style={{ maxWidth:1180, margin:'0 auto' }}>
          <nav className="ng-index-rail" aria-label="Jump to a letter">
            {alphabet.map(L => (
              <button key={L} type="button" disabled={!present.has(L)} onClick={()=>jump(L)}
                className="ng-index-rail-btn">{L}</button>
            ))}
          </nav>

          <div>
            {sorted.length !== all.length && <p className="ng-index-count">{sorted.length + ' of ' + all.length + ' names'}</p>}
            {groups.map(g => (
              <section key={g.letter} className="ng-index-group">
                <h2 id={'ng-letter-'+g.letter} className="ng-index-letter">{g.letter}</h2>
                <ul className="ng-index-list">
                  {g.items.map(p => {
                    const s = window.STATUS[p.status];
                    return (
                      <li key={p.id}>
                        <button type="button" onClick={()=>setSel(p)} className="ng-index-row">
                          <span className="ng-index-name">
                            {p.name}
                            {p.age!=null && <span className="ng-index-age">, {p.age}</span>}
                          </span>
                          <span className="ng-index-place">{p.place}</span>
                          <span className="ng-index-note">{p.line}</span>
                          <span className="ng-index-status" style={{ color:s.text }}>{s.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
            {sorted.length===0 && (
              <p style={{ margin:'40px 0 0', textAlign:'center', color:'var(--graphite)', fontSize:15 }}>
                No one matches that search.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

/* A person's profile card — opens over the list when a name is clicked. */
function PersonProfile({ person, onClose }) {
  React.useEffect(()=>{
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return ()=> window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div onClick={onClose} className="ng-profile-backdrop" style={{ position:'fixed', inset:0, zIndex:120, background:'rgba(20,17,15,.55)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:'clamp(14px,4vw,24px)' }}>
      <div onClick={e=>e.stopPropagation()} className="ng-profile-card" style={{ background:'var(--white)',
        borderRadius:'var(--radius-lg)', width:'min(520px, 100%)', boxShadow:'0 30px 80px rgba(20,17,15,.34)', overflow:'hidden' }}>
        <div style={{ padding:'clamp(22px,4.5vw,30px) clamp(20px,4.5vw,30px) clamp(24px,4.5vw,30px)', position:'relative' }}>
          <button onClick={onClose} aria-label="Close" style={{ position:'absolute', top:16, right:16,
            width:36, height:36, borderRadius:999, border:'none', background:'var(--paper-2)',
            display:'flex', alignItems:'center', justifyContent:'center',
            cursor:'pointer', color:'var(--graphite)' }}><CloseIcon size={17}/></button>
          <h2 style={{ fontSize:'clamp(26px,5vw,34px)', fontWeight:700, letterSpacing:'-.015em',
            lineHeight:1.1, margin:'0 46px 12px 0' }}>
            {person.name}{person.age!=null?`, ${person.age}`:''}
          </h2>
          <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap', marginBottom:16 }}>
            <StatusTag status={person.status}/>
            <span style={{ fontSize:13, color:'var(--graphite)' }}>{person.place}</span>
          </div>
          <p style={{ fontSize:16.5, lineHeight:1.62, color:'var(--ink-soft)', margin:0 }}>{person.line}</p>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HostagesPage, PersonProfile });

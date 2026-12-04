/* App shell — top bar + route switching + footer */
const { useState: useAppState, useEffect: useAppEffect } = React;

const ROUTES = ['home','about','hostages','story','speaking','news','foundation'];
const SHOP_URL = 'https://naomigal.myshopify.com';
const COMMISSION_URL = 'https://naomigal.myshopify.com/products/get-drawn-custom-drawing-by-naomi';

function App() {
  const [route, setRoute] = useAppState(() => window.NG_Router.current());
  const go = (r) => {
    if (r === 'shop') { window.open(window.NG_SHOP_URL || SHOP_URL, '_blank', 'noopener'); return; }
    if (r === 'commission') { window.open(window.NG_COMMISSION_URL || COMMISSION_URL, '_blank', 'noopener'); return; }
    setRoute(r); window.NG_Router.push(r); window.NG_Router.syncHead(r);
    window.scrollTo({top:0, behavior:'instant'});
  };
  useAppEffect(() => { window.NG_Router.syncHead(route); }, []);
  useAppEffect(() => {
    if (window.NG_i18nRefresh) window.NG_i18nRefresh();
    window.NG_Router.syncHead(route);
  }, [route]);
  useAppEffect(() => {
    const onNav = () => setRoute(window.NG_Router.current());
    window.addEventListener('hashchange', onNav);
    window.addEventListener('popstate', onNav);
    return () => { window.removeEventListener('hashchange', onNav); window.removeEventListener('popstate', onNav); };
  }, []);

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <TopBar route={route} go={go}/>
      <div style={{ flex:1 }}>
        {route==='home'     && <HomePage go={go}/>}
        {route==='about'    && <AboutPage go={go}/>}
        {route==='hostages' && <HostagesPage go={go}/>}
        {route==='story'    && <StoryPage go={go}/>}
        {route==='speaking' && <SpeakingPage go={go}/>}
        {route==='news'     && <NewsPage go={go}/>}
        {route==='foundation' && <FoundationPage go={go}/>}
      </div>
      <Footer go={go}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

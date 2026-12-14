export default function Hero() {
  return (
    <header className="hero" id="home">
      <video className="hv" autoPlay muted loop playsInline preload="auto" aria-hidden="true" src="/hero.mp4" />
      <div className="wrap hg">
        <div>
          <span className="badge">DIGITAL GROWTH PARTNER</span>
          <h1>Grow Your <span className="g">Business Online</span></h1>
          <p className="lead">We build modern websites, intelligent AI solutions, and powerful automation systems that help businesses attract customers, save time, and grow faster.</p>
          <div className="pts"><span>Smart Technology</span><span>Better Engagement</span><span>Real Business Growth</span></div>
          <div className="cta"><a className="btn p" href="#contact">Get Started</a><a className="btn" href="#services">Explore Services</a></div>
        </div>
        <div className="vis" aria-hidden="true">
          <div className="lap">
            <div className="scr">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><b style={{ fontSize: 10, fontWeight: 700 }}>RO AGENCY</b><i style={{ width: 60, margin: 0 }} /></div>
              <div className="hb" /><i style={{ width: '70%' }} /><i style={{ width: '45%' }} />
              <div className="tr"><b /><b /><b /></div>
            </div>
            <div className="base" />
          </div>
          <svg className="rob" viewBox="0 0 150 170" fill="none">
            <line x1="75" y1="8" x2="75" y2="26" stroke="#22D3EE" strokeWidth="3" /><circle cx="75" cy="8" r="6" fill="#22D3EE" />
            <rect x="22" y="26" width="106" height="82" rx="30" fill="#0b1c42" stroke="#9333EA" strokeWidth="3" />
            <rect x="36" y="46" width="78" height="44" rx="20" fill="#020817" /><circle cx="58" cy="68" r="8" fill="#22D3EE" /><circle cx="92" cy="68" r="8" fill="#22D3EE" />
            <rect x="40" y="116" width="70" height="46" rx="20" fill="#0b1c42" stroke="#2563EB" strokeWidth="3" /><circle cx="75" cy="139" r="7" fill="#9333EA" />
          </svg>
          <div className="ph">
            <div className="m a">Hi! Need a website or WhatsApp automation?</div>
            <div className="m u">I run a gym. Can you capture leads?</div>
            <div className="m a">Yes, I can collect leads and follow up 24/7.</div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect } from 'react';

import './about.css';

// helper for the SVG CSS custom property (--len) used by the draw-on-scroll paths
const vlen = (n: number): React.CSSProperties => ({ ['--len' as string]: n } as React.CSSProperties);

export default function AboutUsPage() {
  useEffect(() => {
    const yrEl = document.getElementById('yr');
    if (yrEl) yrEl.textContent = String(new Date().getFullYear());

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // scroll progress
    const progress = document.getElementById('progress');
    function onScroll() {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // reveal + on-view draw/grow
    let io: IntersectionObserver | null = null;
    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              // eslint-disable-next-line @typescript-eslint/no-unused-expressions
              io && io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      const groups = new Map<Element, number>();
      document.querySelectorAll('.reveal').forEach((el) => {
        const key = (el.closest('.wrap, .impact-grid, .cycle-track, .why-grid, .values-list') || document.body) as Element;
        const i = groups.get(key) || 0;
        (el as HTMLElement).style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
        groups.set(key, i + 1);
        io!.observe(el);
      });
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }

    // parallax
    let onParallax: (() => void) | null = null;
    if (!reduce) {
      const items = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
      let ticking = false;
      const run = () => {
        const y = window.scrollY;
        items.forEach((el) => {
          const s = parseFloat(el.dataset.parallax || '') || 0.15;
          el.style.transform =
            el.style.transform.replace(/translateY\([^)]*\)/, '').trim() + ` translateY(${(-y * s).toFixed(1)}px)`;
        });
        ticking = false;
      };
      onParallax = () => {
        if (!ticking) {
          requestAnimationFrame(run);
          ticking = true;
        }
      };
      window.addEventListener('scroll', onParallax, { passive: true });
    }

    // subtle card tilt (fine pointers only)
    const tiltHandlers: Array<{ el: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }> = [];
    if (!reduce && window.matchMedia('(pointer:fine)').matches) {
      document.querySelectorAll<HTMLElement>('.tilt').forEach((card) => {
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `translateY(-6px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
        };
        const leave = () => {
          card.style.transform = '';
        };
        card.addEventListener('mousemove', move);
        card.addEventListener('mouseleave', leave);
        tiltHandlers.push({ el: card, move, leave });
      });
    }

    // cleanup
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (onParallax) window.removeEventListener('scroll', onParallax);
      tiltHandlers.forEach(({ el, move, leave }) => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
      });
      io?.disconnect();
    };
  }, []);

  return (
    <div id="top">
      <div className="progress" id="progress" aria-hidden="true"></div>

      <main>

        {/* HERO */}
        <section className="hero" id="overview">
          <span className="reg" style={{ top: '6%', right: '5%' }} aria-hidden="true"></span>
          <span className="accent plus" data-parallax="0.25" style={{ top: '34%', left: '2%' }} aria-hidden="true"></span>
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <div className="hero-eyebrow">
                  <span className="eyebrow"><span className="code">00</span> About Valerion Health</span>
                  {/* <span className="locator">RCM · HIM · Medical Coding — United States</span> */}
                </div>
                <h1 className="hero-h1"><span className="w">Transforming</span> <span className="w">Healthcare</span> <span className="w">Operations</span> <span className="w">with</span> <span className="w">Expertise,</span> <span className="w">Innovation,</span> <span className="w">and</span> <span className="w"><span className="mark">Partnership</span>.</span></h1>
                <p className="lead">Healthcare organizations today are under constant pressure to do more with less. Rising operational costs, changing regulations, staffing shortages, and increasing administrative complexity make revenue cycle management more challenging than ever.</p>
                <div className="cta-row">
                  <a className="btn" href="#contact">Start a conversation
                    <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
                  <a className="link-arrow" href="#story">See how we work <span className="ar" aria-hidden="true">&rarr;</span></a>
                </div>
              </div>

              {/* ANIMATED HERO SCENE */}
              <div className="scene" aria-hidden="true">
                <div className="mesh"></div>
                <div className="ring"></div>
                <div className="ring inner"></div>
                <div className="orbit"><span className="dot"></span><span className="dot b"></span></div>
                <div className="core">
                  <img src="/vv2.png" alt="" className="core-img" />
                </div>
                <div className="card-float cf1"><span className="badge">RCM</span><span className="cl"></span><span className="cl y"></span></div>
                <div className="card-float cf2"><span className="badge">HIM</span><span className="cl"></span><span className="cl"></span></div>
                <div className="card-float cf3"><span className="code">ICD-10 · CPT</span></div>
                <div className="ekg"><svg viewBox="0 0 560 60" preserveAspectRatio="none"><path d="M0,34 H150 l14,-22 l16,44 l12,-30 l8,8 H320 l14,-18 l14,36 l10,-24 l7,6 H560" /></svg></div>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT BAND */}
        <section className="impact">
          <div className="wrap">
            <div className="impact-grid">
              <div className="stat reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M12 7v5l3 2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="8.5" strokeWidth="1.7" /></svg></div><b>Decades</b><span>Combined healthcare experience</span></div>
              <div className="stat reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" strokeWidth="1.7" /><path d="M3.5 12h17M12 3.5c2.5 2.5 2.5 14 0 17M12 3.5c-2.5 2.5-2.5 14 0 17" strokeWidth="1.5" /></svg></div><b>Nationwide</b><span>Providers across the U.S.</span></div>
              <div className="stat reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M4 8a8 8 0 0 1 14-2M20 16a8 8 0 0 1-14 2" strokeWidth="1.7" strokeLinecap="round" /><path d="M18 3v3h-3M6 21v-3h3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><b>End-to-end</b><span>Revenue cycle coverage</span></div>
              <div className="stat reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><b>Compliance-first</b><span>In every engagement</span></div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="strip" aria-label="What we do">
          <div className="marquee" aria-hidden="true">
            <div className="grp"><span>Revenue Cycle Management</span><span>Health Information Management</span><span>Medical Coding</span><span>Auditing</span><span>Clinical Documentation</span><span>Analytics</span><span>EHR &amp; EDM</span></div>
            <div className="grp"><span>Revenue Cycle Management</span><span>Health Information Management</span><span>Medical Coding</span><span>Auditing</span><span>Clinical Documentation</span><span>Analytics</span><span>EHR &amp; EDM</span></div>
          </div>
        </div>

        {/* THESIS */}
        <section className="thesis">
          <div className="blob" data-parallax="0.12" style={{ width: '340px', height: '340px', right: '-60px', top: '-80px' }} aria-hidden="true"></div>
          <div className="wrap">
            <div className="thesis-grid">
              <p className="big reveal">We don&apos;t believe one size fits all. We believe in building <span className="mark">long-term partnerships</span>.</p>
              <p className="sub reveal">Partnerships that align with your goals, strengthen your operations, and allow your clinical teams to focus on what matters most — delivering exceptional patient care. Coding, auditing, documentation, analytics, and business process solutions, delivered with the highest standards of compliance and quality.</p>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="section" id="story">
          <span className="accent ring-o" data-parallax="0.18" style={{ top: '8%', right: '4%' }} aria-hidden="true"></span>
          <div className="wrap story-grid">
            <div className="story-body">
              <span className="eyebrow reveal"><span className="code">01</span> Our story</span>
              <h2 className="reveal">Every journey is different. The challenges rarely are.</h2>
              <p className="reveal">Every healthcare organization has a different journey, but many share the same challenges, including complex regulations, growing workloads, staffing shortages, and increasing pressure to improve financial outcomes.</p>
              <p className="accentline reveal">Valerion Health was built to bridge the gap between operational efficiency and <span className="mark">sustainable revenue growth</span>.</p>
              <p className="reveal">With decades of combined industry experience, our leadership team recognized that traditional outsourcing often focused on completing tasks instead of solving problems. We set out to create a different model, one built on collaboration, transparency, and continuous improvement.</p>
              <p className="reveal">Today, we partner with healthcare providers across the United States to simplify complex processes, improve operational performance, and create scalable solutions that evolve alongside the changing healthcare landscape.</p>
              <p className="reveal">Our approach combines experienced professionals, technology-driven insights, and flexible delivery models to help organizations achieve measurable, long-term results.</p>
            </div>

            {/* SWAP: replace the inline <svg> below with <img src="/your-photo.jpg" alt="Valerion Health team" /> to use a real image */}
            <div className="frame story-frame reveal" role="img" aria-label="Illustration: bridging operations and revenue growth">
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none">
                <rect width="400" height="500" fill="#0b0b0b" />
                <g stroke="rgba(255,255,255,.06)"><path d="M0 100H400M0 200H400M0 300H400M0 400H400M100 0V500M200 0V500M300 0V500" /></g>
                <circle cx="200" cy="250" r="150" stroke="rgba(255,206,0,.16)" strokeDasharray="6 8" />
                {/* left: stacked operations docs */}
                <g transform="translate(50 150)">
                  <rect x="0" y="60" width="120" height="150" rx="10" fill="#fff" opacity=".9" />
                  <rect x="14" y="42" width="120" height="150" rx="10" fill="#f0f0f0" />
                  <rect x="28" y="24" width="120" height="150" rx="10" fill="#fff" />
                  <rect x="44" y="46" width="70" height="7" rx="3" fill="#e2e2e2" />
                  <rect x="44" y="62" width="88" height="7" rx="3" fill="#ffce00" />
                  <rect x="44" y="78" width="60" height="7" rx="3" fill="#e2e2e2" />
                </g>
                {/* arc bridge */}
                <path className="draw-p" style={vlen(360)} d="M150 230 C 210 150, 260 150, 320 250" stroke="#ffce00" strokeWidth="3" strokeLinecap="round" />
                <circle cx="150" cy="230" r="6" fill="#ffce00" />
                <circle cx="320" cy="250" r="6" fill="#fff" />
                {/* right: rising revenue bars */}
                <g transform="translate(250 300)">
                  <rect className="grow" x="0" y="-40" width="22" height="40" rx="4" fill="#ffce00" />
                  <rect className="grow g2" x="30" y="-70" width="22" height="70" rx="4" fill="#ffce00" />
                  <rect className="grow g3" x="60" y="-100" width="22" height="100" rx="4" fill="#ffce00" />
                  <rect className="grow g4" x="90" y="-140" width="22" height="140" rx="4" fill="#fff" />
                  <line x1="-8" y1="4" x2="120" y2="4" stroke="rgba(255,255,255,.3)" strokeWidth="2" />
                </g>
              </svg>
              <span className="corner" aria-hidden="true"></span>
              <span className="ftag">Operations → Revenue</span>
            </div>
          </div>
        </section>

        {/* CYCLE */}
        <section className="cycle section" id="cycle">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow"><span className="code">02</span> Across the revenue cycle</span>
              <h2>Every discipline, working as one system.</h2>
            </div>
            <p className="cycle-intro reveal">At Valerion Health, we help healthcare organizations overcome these challenges with tailored Revenue Cycle Management (RCM) and Health Information Management, Medical Coding, auditing, documentation, analytics, and business process solutions that improve financial performance while maintaining the highest standards of compliance and quality.</p>
            <div className="cycle-track">
              <div className="rail reveal" aria-hidden="true"><svg viewBox="0 0 1000 2" preserveAspectRatio="none"><path className="draw-p" style={vlen(1000)} d="M0 1H1000" /></svg></div>
              <div className="cyc reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M7 3h7l4 4v14H7z" strokeWidth="1.7" strokeLinejoin="round" /><path d="M14 3v4h4M9 12h6M9 16h4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="step">Step 01</div><h3>Documentation</h3><p>Clean, complete clinical records at the source.</p></div>
              <div className="cyc reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="step">Step 02</div><h3>Medical coding</h3><p>Accurate, compliant coding on every claim.</p></div>
              <div className="cyc reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" strokeWidth="1.7" /><path d="M16 16l4 4" strokeWidth="1.7" strokeLinecap="round" /><path d="M8.5 11l2 2 3.5-3.5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="step">Step 03</div><h3>Auditing</h3><p>Quality checks that protect compliance.</p></div>
              <div className="cyc reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M4 10h16M4 10l4-5h8l4 5M4 10v9h16v-9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 14h4" strokeWidth="1.7" strokeLinecap="round" /></svg></div><div className="step">Step 04</div><h3>Claims &amp; RCM</h3><p>Faster, cleaner reimbursement cycles.</p></div>
              <div className="cyc reveal"><div className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M4 20V4M4 20h16" strokeWidth="1.7" strokeLinecap="round" /><path d="M8 16l3-4 3 2 4-6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="step">Step 05</div><h3>Analytics</h3><p>Insight that drives better decisions.</p></div>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="section" id="why">
          <span className="accent sq hollow" data-parallax="0.2" style={{ bottom: '12%', left: '3%', transform: 'rotate(12deg)' }} aria-hidden="true"></span>
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow"><span className="code">03</span> Why organizations choose us</span>
              <h2>Solutions that fit your business — not the other way around.</h2>
            </div>
            <div className="why-grid">
              <article className="why-item tilt reveal"><span className="n">01</span>
                <div className="why-ic"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" strokeWidth="1.7" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" /></svg></div>
                <h3>Solutions built around your goals</h3>
                <p>Every organization operates differently. That is why we take the time to understand your workflows, challenges, and objectives before designing solutions that fit your business instead of expecting your business to fit our solutions.</p></article>

              <article className="why-item tilt reveal"><span className="n">02</span>
                <div className="why-ic"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <h3>Deep healthcare expertise</h3>
                <p>Healthcare is constantly evolving, and so are we. Our team stays ahead of changing regulations, coding updates, compliance requirements, and industry best practices to help you operate confidently in a highly regulated environment.</p></article>

              {/* SWAP: replace inline <svg> with <img src="/your-photo.jpg" alt="..." /> for a real image tile */}
              <article className="why-item media reveal" role="img" aria-label="Partnership as an extension of your team">
                <svg viewBox="0 0 320 260" preserveAspectRatio="xMidYMid slice" fill="none">
                  <rect width="320" height="260" fill="#0b0b0b" />
                  <g stroke="rgba(255,255,255,.06)"><path d="M0 65H320M0 130H320M0 195H320M80 0V260M160 0V260M240 0V260" /></g>
                  <circle cx="128" cy="105" r="30" stroke="#ffce00" strokeWidth="2.5" />
                  <circle cx="192" cy="105" r="30" stroke="#fff" strokeWidth="2.5" />
                  <path d="M60 190c0-26 20-42 44-42s44 16 44 42M172 190c0-26 20-42 44-42s44 16 44 42" stroke="rgba(255,255,255,.35)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="160" cy="105" r="5" fill="#ffce00" />
                </svg>
                <div className="cap"><h3>A partnership beyond outsourcing</h3><p>We have become an extension of your team — transparent communication, collaborative planning, and proactive support at every stage of the revenue cycle.</p></div>
              </article>

              <article className="why-item tilt reveal"><span className="n">04</span>
                <div className="why-ic"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 20h6M10 22h4" strokeWidth="1.7" strokeLinecap="round" /></svg></div>
                <h3>Innovation with practical impact</h3>
                <p>Technology should simplify operations, not complicate them. We combine human expertise with intelligent processes and analytics to improve accuracy, streamline workflows, and deliver actionable insights that support better decision making.</p></article>

              <article className="why-item tilt reveal"><span className="n">05</span>
                <div className="why-ic"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3l9 5-9 5-9-5 9-5z" strokeWidth="1.7" strokeLinejoin="round" /><path d="M3 13l9 5 9-5M3 17l9 5 9-5" strokeWidth="1.7" strokeLinejoin="round" /></svg></div>
                <h3>Flexible delivery model</h3>
                <p>Whether you need additional coding support, complete revenue cycle services, analytics, or specialized consulting, our scalable delivery model adapts to your changing business needs.</p></article>

              <article className="why-item feature reveal">
                <div>
                  <div className="why-ic"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12h13M12 6l6 6-6 6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <h3>See where you fit</h3>
                  <p>Tell us where your revenue cycle is under pressure, and we&apos;ll map a path forward.</p>
                </div>
                <a className="link-arrow" href="#contact">Talk to our team <span className="ar" aria-hidden="true">&rarr;</span></a>
              </article>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="section bordered" id="values">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow"><span className="code">04</span> Our values</span>
              <h2>What we stand for, in every engagement.</h2>
            </div>
            <div className="values-list">
              <div className="value reveal"><span className="vnum">01</span><h3>Commitment</h3><p>We believe lasting partnerships are built on trust, accountability, and consistency. Every client engagement is supported by a team committed to delivering exceptional service and measurable outcomes.</p></div>
              <div className="value reveal"><span className="vnum">02</span><h3>Collaboration</h3><p>The best solutions come from working together. We build strong relationships with our clients by listening carefully, understanding their priorities, and becoming a trusted extension of their team.</p></div>
              <div className="value reveal"><span className="vnum">03</span><h3>Adaptability</h3><p>Healthcare never stands still. We embrace change, continuously improve our capabilities, and respond quickly to new challenges, technologies, and regulations.</p></div>
              <div className="value reveal"><span className="vnum">04</span><h3>Excellence</h3><p>Quality is at the heart of everything we do. From coding accuracy to operational support, every process is designed to meet the highest standards of precision, compliance, and performance.</p></div>
              <div className="value reveal"><span className="vnum">05</span><h3>Integrity</h3><p>Trust is earned through transparency and ethical decision making. We operate with honesty, respect confidentiality, and maintain the highest professional standards in every engagement.</p></div>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="section bordered" id="leadership">
          <div className="wrap lead-grid">
            {/* SWAP: replace inline <svg> with <img src="/leadership.jpg" alt="Valerion Health leadership team" /> */}
            <div className="frame lead-frame reveal" role="img" aria-label="Valerion Health leadership">
              <svg viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" fill="none">
                <rect width="360" height="480" fill="#ffce00" />
                <g stroke="rgba(0,0,0,.08)"><path d="M0 120H360M0 240H360M0 360H360M120 0V480M240 0V480" /></g>
                <circle cx="180" cy="185" r="70" fill="#0b0b0b" />
                <path d="M70 440c0-70 50-118 110-118s110 48 110 118z" fill="#0b0b0b" />
                <circle cx="180" cy="185" r="70" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="8 10" />
              </svg>
              <span className="corner" aria-hidden="true"></span>
              <span className="ftag" style={{ color: 'rgba(0,0,0,.6)', background: 'rgba(255,255,255,.4)' }}>Leadership</span>
            </div>
            <div className="lead-copy">
              <span className="eyebrow reveal" style={{ marginBottom: '1rem' }}><span className="code">05</span> Leadership</span>
              <p className="big reveal">Behind every successful partnership is an experienced leadership team dedicated to helping healthcare organizations succeed.</p>
              <p className="reveal">Our leaders bring decades of experience across healthcare operations, revenue cycle management, finance, people operations, and business strategy. Together, they foster a culture of innovation, accountability, and continuous improvement while ensuring that every client receives personalized support and strategic guidance.</p>
              <p className="reveal">Their vision continues to shape Valerion Health into a trusted partner for organizations seeking operational excellence and sustainable growth.</p>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="closing" id="future">
          <div className="mesh" aria-hidden="true"></div>
          <div className="ring" aria-hidden="true"></div>
          <div className="ring b" aria-hidden="true"></div>
          <span className="reg c1" aria-hidden="true"></span>
          <div className="wrap">
            <svg className="closing-ekg" viewBox="0 0 170 38" aria-hidden="true"><path d="M0,20 H60 l6,-14 l8,28 l6,-20 l5,6 H170" /></svg>
            <span className="eyebrow reveal"><span className="code">06</span> Looking ahead</span>
            <p className="kicker reveal">Healthcare will continue to evolve, and so will we.</p>
            <p className="para reveal">As new technologies emerge and industry demands shift, Valerion Health remains committed to helping healthcare organizations navigate change with confidence. By combining experienced professionals, intelligent solutions, and a partnership-first mindset, we are helping build stronger operations, healthier revenue cycles, and better outcomes for the organizations we serve.</p>
            <div className="closing-title-full">
              <h2 className="reveal">
                Because when healthcare organizations perform their best,
                patients ultimately benefit the most.
              </h2>
            </div>
            <a className="btn reveal" href="#contact" id="contact">Partner with Valerion
              <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <div className="brand"><svg className="logo" viewBox="0 0 26 26" fill="none" aria-hidden="true"><rect width="26" height="26" rx="5" fill="#ffce00" /><path d="M4 14h4l2-5 3 9 2.5-6 1.5 2H22" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> Valerion&nbsp;Health</div>
              <p className="tag">Revenue cycle &amp; health information management, built on partnership — for healthcare organizations across the United States.</p>
            </div>
            <div className="foot-contact">
              <div className="lbl">Get in touch</div>
              <a href="mailto:hello@valerionhealth.com">hello@valerionhealth.com</a>
              <div className="loc">United States</div>
            </div>
          </div>
          <div className="foot-bottom">
            <span>&copy; <span id="yr"></span> Valerion Health</span>
            <span>Expertise · Innovation · Partnership</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
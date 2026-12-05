"use client";
// SQWAD Agency homepage, "noir". Dark, premium, lit in SQWAD ice blue.
//  - intro: a counter and the S mark, then the screen splits open (once per session)
//  - hero: living mesh-gradient glow (lib/patterns/mesh-gradient) and a giant wheel of creator video
//    cards whose top arc rises over the fold, turning slowly and spinning faster when you scroll
//  - results: a rolling odometer for $60K+, the three real milestones drawn as a glowing line, stat tiles
//  - offer: two glass cards with a cursor spotlight; the recommended one has a rotating light border
//  - system: the seven steps as sticky cards that stack and recede
//  - case timeline, fit lists, FAQ, and a closing call with a magnetic button
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { CASE, PLANS, STEPS, FIT_YES, FIT_NO, FAQS } from "@/lib/content";
import { AGENCY_CALL_URL } from "@/lib/links";

function Product({ kind }: { kind: number }) {
  const s = { fill: "none", stroke: "rgba(255,255,255,.92)", strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const paths = [
    "M40 22c6 8 34 8 40 0l22 14 8 34-14 4v38H24V74l-14-4 8-34zM46 22c2 14 26 14 28 0M38 86h44v14H38z",
    "M10 78c0-10 4-20 10-24l14-6 10 10c8 6 18 8 30 8 16 0 30 6 34 14v8H10zM10 88h98M40 56l6 8M48 52l6 8M56 50l4 8",
    "M50 14h20v14l8 10v68H42V38l8-10zM42 56h36v28H42z",
    "M20 76c0-24 16-40 40-40s38 16 38 38zM20 76c20-6 52-6 78-2 6 2 12 8 14 12-30-6-62-6-92-2z",
    "M42 20c4 8 32 8 36 0l26 14-8 20-12-4v54H36V50l-12 4-8-20zM48 20c4 6 20 6 24 0",
  ];
  return <svg viewBox="0 0 120 120" aria-hidden><path {...s} d={paths[kind % 5]} /></svg>;
}

const CARDS = [
  ["#1b3a8a", "#05070d", "@courtside.fits", "Court Hoodie", "$58"],
  ["#3b2a6e", "#06060c", "@kicksbyjay", "Runner 2", "$96"],
  ["#0e4a6a", "#04080c", "@dailyrituals", "Daily Bottle", "$34"],
  ["#2a2f3a", "#050608", "@streetedit", "Six Panel Cap", "$28"],
  ["#123f8f", "#04060c", "@gymlifemaya", "Heavy Tee", "$32"],
  ["#1f2f66", "#05060b", "@tryon.tuesday", "Court Hoodie", "$58"],
  ["#40306a", "#06050b", "@sneakerlab", "Runner 2", "$96"],
  ["#0f3d5e", "#04070b", "@morningmode", "Daily Bottle", "$34"],
  ["#262b36", "#050607", "@capcollector", "Six Panel Cap", "$28"],
  ["#173c86", "#04060b", "@fitcheckdaily", "Heavy Tee", "$32"],
  ["#2b2a70", "#05050b", "@hooplife", "Court Hoodie", "$58"],
  ["#0b4566", "#04080b", "@cleangirlera", "Daily Bottle", "$34"],
  ["#33295f", "#06050a", "@runclubrae", "Runner 2", "$96"],
  ["#1d2a44", "#05060a", "@thriftflip", "Heavy Tee", "$32"],
];

const H1A = "We build and run your TikTok Shop creator program,";
const MARQ = ["$0 upfront", "Done for you", "Built by actual creators", "Spark Ads on winners", "You own every creator", "3-month initial term"];

export default function Noir() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [intro, setIntro] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    R.classList.add("is-js");

    /* ---------- intro, once per session ---------- */
    let seen = false;
    try { seen = sessionStorage.getItem("sa-noir") === "1"; sessionStorage.setItem("sa-noir", "1"); } catch {}
    const ready = () => R.classList.add("is-ready");
    if (seen || RM) { requestAnimationFrame(ready); }
    else {
      setIntro(true);
      const t0 = performance.now();
      let raf = 0;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        setCount(Math.round((1 - Math.pow(1 - k, 3)) * 100));
        if (k < 1) raf = requestAnimationFrame(step);
        else { R.classList.add("is-split"); setTimeout(ready, 150); setTimeout(() => setIntro(false), 1100); }
      };
      raf = requestAnimationFrame(step);
      kills.push(() => cancelAnimationFrame(raf));
    }

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    let vel = 0;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", (l: Lenis) => { vel = l.velocity; });
      let raf = 0;
      const loop = (t: number) => { lenis!.raf(t); frame(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      kills.push(() => { cancelAnimationFrame(raf); lenis?.destroy(); });
    } else {
      const onS = () => frame(performance.now()); addEventListener("scroll", onS, { passive: true }); kills.push(() => removeEventListener("scroll", onS));
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const t = document.querySelector(a.getAttribute("href")!);
      if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t as HTMLElement, { offset: -40, duration: 1.5 }); else t.scrollIntoView();
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- per-frame: wheel, nav, stacked steps, chart, timeline ---------- */
    const wheel = R.querySelector(".nx-wheel") as HTMLElement;
    const cards = [...R.querySelectorAll<HTMLElement>(".nx-card")];
    const nav = R.querySelector(".nx-nav") as HTMLElement;
    const steps = [...R.querySelectorAll<HTMLElement>(".nx-step")];
    const chart = R.querySelector(".nx-chart") as HTMLElement;
    const tl = R.querySelector(".nx-tl") as HTMLElement;
    let angle = 0, extra = 0, last = performance.now();
    function layoutWheel() {
      const r = wheel.offsetWidth / 2;
      cards.forEach((c, i) => { c.style.transform = `translate(-50%, -50%) rotate(${(i * 360) / cards.length}deg) translateY(${-r}px)`; });
    }
    layoutWheel();
    const prog = (el: HTMLElement, a = 0.85, span = 0.6) => {
      const r = el.getBoundingClientRect();
      return Math.max(0, Math.min(1, (innerHeight * a - r.top) / (r.height + innerHeight * span)));
    };
    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!RM) {
        extra += (Math.min(40, Math.abs(vel) * 0.9) - extra) * Math.min(1, dt * 3);
        angle -= (4 + extra) * dt;
        wheel.style.transform = `translateX(-50%) rotate(${angle}deg)`;
      }
      nav.classList.toggle("is-scrolled", scrollY > 40);
      // steps: each card recedes as the next one slides over it
      steps.forEach((s, i) => {
        const next = steps[i + 1];
        if (!next) return;
        const nr = next.getBoundingClientRect(), sr = s.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, 1 - (nr.top - sr.top) / Math.max(1, sr.height)));
        s.style.setProperty("--k", k.toFixed(3));
      });
      chart.style.setProperty("--p", prog(chart, 0.9, 0.2).toFixed(3));
      tl.style.setProperty("--p", prog(tl).toFixed(3));
    }
    frame(performance.now());
    const onR = () => layoutWheel();
    addEventListener("resize", onR);
    kills.push(() => removeEventListener("resize", onR));

    /* ---------- hero glow ---------- */
    let meshKill: (() => void) | null = null;
    (async () => {
      const { makeMeshGradient } = await import("@/lib/patterns/mesh-gradient");
      const cv = R.querySelector(".nx-mesh") as HTMLCanvasElement;
      const cv2 = R.querySelector(".nx-mesh-2") as HTMLCanvasElement;
      const a = makeMeshGradient(cv, { colors: ["#0a1a44", "#05060a", "#2a64ff", "#06070b"], rise: 1, speed: 0.8, res: 0.4, still: RM });
      const b = makeMeshGradient(cv2, { colors: ["#123a9a", "#05060a", "#5fb8ff", "#05060a"], rise: 1, speed: 0.7, res: 0.35, still: RM });
      meshKill = () => { a.kill(); b.kill(); };
    })();
    kills.push(() => meshKill?.());

    /* ---------- reveals, odometer ---------- */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".nx-rise, .nx-odo").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    /* ---------- pointer: page glow, card spotlights, magnetic buttons ---------- */
    if (fine && !RM) {
      const glow = R.querySelector(".nx-glow") as HTMLElement;
      let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, raf = 0;
      const onMove = (e: PointerEvent) => {
        tx = e.clientX; ty = e.clientY;
        const sp = (e.target as HTMLElement).closest(".nx-spot") as HTMLElement | null;
        if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty("--mx", `${e.clientX - r.left}px`); sp.style.setProperty("--my", `${e.clientY - r.top}px`); }
      };
      const g = () => { gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08; glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`; raf = requestAnimationFrame(g); };
      raf = requestAnimationFrame(g);
      addEventListener("pointermove", onMove);
      const mags = [...R.querySelectorAll<HTMLElement>(".nx-mag")];
      const mm = mags.map((m) => {
        const mv = (e: PointerEvent) => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`; };
        const lv = () => { m.style.transform = ""; };
        m.addEventListener("pointermove", mv); m.addEventListener("pointerleave", lv);
        return () => { m.removeEventListener("pointermove", mv); m.removeEventListener("pointerleave", lv); };
      });
      R.classList.add("has-glow");
      kills.push(() => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); mm.forEach((k) => k()); });
    }

    return () => kills.forEach((k) => k());
  }, []);

  // $60K+ odometer: each digit is a column that rolls to its value
  const odo = "$60K+".split("");

  return (
    <div className="nx" ref={root}>
      <div className="nx-glow" aria-hidden />
      <div className="nx-noise" aria-hidden />

      {intro && (
        <div className="nx-intro" aria-hidden>
          <div className="nx-intro-top" />
          <div className="nx-intro-bot" />
          <div className="nx-intro-mid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sqwad-mark.png" alt="" width={44} height={44} />
            <span>{String(count).padStart(3, "0")}</span>
          </div>
        </div>
      )}

      <header className="nx-nav">
        <a href="#top" className="nx-logo" aria-label="SQWAD Agency home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sqwad-mark.png" alt="" width={26} height={26} />
          <span>SQWAD</span><em>Agency</em>
        </a>
        <nav aria-label="Primary">
          <a href="#system">How it works</a>
          <a href="#results">Results</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn-sm">Book a call</a>
      </header>

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="nx-hero">
          <canvas className="nx-mesh" aria-hidden />
          <div className="nx-hero-copy">
            <p className="nx-pill"><i /> TikTok Shop agency <b>·</b> done for you</p>
            <h1 className="nx-h1">
              {H1A.split(" ").map((w, i) => (
                <span key={i}><span className="w"><span style={{ ["--d" as string]: `${i * 40}ms` }}>{w}</span></span>{" "}</span>
              ))}
              <span className="w"><em style={{ ["--d" as string]: "380ms" }}>end to end.</em></span>
            </h1>
            <p className="nx-lead">We recruit creators, manage the program, and amplify your winners with Spark Ads. Two simple pricing options, both built around your growth.</p>
            <div className="nx-ctas">
              <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="nx-btn nx-mag">Book a free strategy call <b>→</b></a>
              <a href="#results" className="nx-btn nx-btn-glass">See real results</a>
            </div>
          </div>
          <div className="nx-wheel-wrap" aria-hidden>
            <div className="nx-wheel">
              {[...CARDS, ...CARDS].map(([a, b, h, item, price], i) => (
                <div key={i} className="nx-card" style={{ background: `linear-gradient(170deg, ${a}, ${b} 75%)` }}>
                  <div className="nx-card-prod"><Product kind={i} /></div>
                  {i % 3 === 0 && <span className="nx-card-sale">+{price}</span>}
                  <div className="nx-card-info"><b>{h}</b><span>{item} · {price}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="nx-marq" aria-hidden>
          <div>{[0, 1].map((r) => <span key={r}>{MARQ.map((t) => <b key={t}>{t}<i /></b>)}</span>)}</div>
        </div>

        {/* ---------------- results ---------------- */}
        <section id="results" className="nx-results">
          <div className="nx-head">
            <p className="nx-kicker nx-rise">Real numbers · real client · TheHoopGang</p>
            <h2 className="nx-h2 nx-rise">From zero TikTok Shop presence to <em>{CASE.revenue}</em> in under four months.</h2>
          </div>
          <div className="nx-res-grid">
            <div className="nx-res-big nx-spot nx-rise">
              <p className="nx-kicker">Tracked TikTok Shop revenue</p>
              <div className="nx-odo" aria-label={CASE.revenue}>
                {odo.map((ch, i) => /\d/.test(ch) ? (
                  <span key={i} className="nx-odo-col" style={{ ["--v" as string]: Number(ch), ["--i" as string]: i }}>
                    <span>{Array.from({ length: 10 }, (_, d) => <i key={d}>{d}</i>)}</span>
                  </span>
                ) : <span key={i} className="nx-odo-ch">{ch}</span>)}
              </div>
              <div className="nx-chart">
                <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden>
                  <defs>
                    <linearGradient id="nx-line" x1="0" x2="1"><stop offset="0" stopColor="#5fb8ff" /><stop offset="1" stopColor="#2f6bff" /></linearGradient>
                    <linearGradient id="nx-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(95,184,255,.28)" /><stop offset="1" stopColor="rgba(95,184,255,0)" /></linearGradient>
                  </defs>
                  {/* the three published milestones: day 0 $0, day 22 $10K, month 4 $60K */}
                  <path className="nx-chart-fill" d="M0 196 L110 163 L600 6 L600 200 L0 200 Z" fill="url(#nx-fill)" />
                  <path className="nx-chart-line" d="M0 196 L110 163 L600 6" fill="none" stroke="url(#nx-line)" strokeWidth="3" pathLength={1} />
                </svg>
                <span className="nx-pt" style={{ left: "0%", top: "98%" }}><i /><b>Launch</b></span>
                <span className="nx-pt" style={{ left: "18.3%", top: "81.5%", ["--at" as string]: 0.25 }}><i /><b>Day 22 · $10K</b></span>
                <span className="nx-pt is-end" style={{ left: "100%", top: "3%", ["--at" as string]: 0.95 }}><i /><b>Month 4 · $60K+</b></span>
              </div>
            </div>
            <div className="nx-res-tile nx-spot nx-rise"><b>{CASE.units}</b><span>units sold</span></div>
            <div className="nx-res-tile nx-spot nx-rise"><b>{CASE.daysTo10k}<small>days</small></b><span>to the first $10K</span></div>
            <div className="nx-res-tile nx-spot nx-rise"><b>{CASE.videos22}</b><span>creator videos live in the first 22 days</span></div>
          </div>
        </section>

        {/* ---------------- offer ---------------- */}
        <section id="pricing" className="nx-offer">
          <div className="nx-head is-center">
            <p className="nx-kicker nx-rise">The offer</p>
            <h2 className="nx-h2 nx-rise">Two ways to pay. Both built around <em>your growth.</em></h2>
            <p className="nx-sub nx-rise">No setup fees. Pick the model that fits your margins. We build and run the entire creator program either way, on a 3-month initial term.</p>
          </div>
          <div className="nx-plans">
            {PLANS.map((p) => (
              <article key={p.id} className={`nx-plan nx-spot nx-rise${p.recommended ? " is-rec" : ""}`}>
                {p.recommended && <span className="nx-plan-badge">Recommended</span>}
                <p className="nx-kicker">{p.name}</p>
                <h3>{p.price.replace("/mo", "")}<em>{p.price.includes("/mo + ") ? "" : "/mo"}</em></h3>
                {p.price.includes("/mo + ") && <p className="nx-plan-unit">$500 a month, plus 10% of revenue we generate</p>}
                <p className="nx-plan-line">{p.line}</p>
                <ul>{p.items.map(([k, v]) => <li key={k}><i aria-hidden /><span>{k}</span><b>{v}</b></li>)}</ul>
                <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className={`nx-btn${p.recommended ? "" : " nx-btn-glass"}`}>Start with {p.name} <b>→</b></a>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- system ---------------- */}
        <section id="system" className="nx-system">
          <div className="nx-head">
            <p className="nx-kicker nx-rise">The system</p>
            <h2 className="nx-h2 nx-rise">Seven steps. <em>Zero guesswork.</em></h2>
            <p className="nx-sub nx-rise">The playbook that took a creator-led brand from zero to five figures in 22 days. We run it for you, start to finish.</p>
          </div>
          <div className="nx-steps">
            {STEPS.map((s, i) => (
              <article key={s.title} className="nx-step" style={{ ["--i" as string]: i }}>
                <div className="nx-step-in nx-spot">
                  <div className="nx-step-n">0{i}<span>/06</span></div>
                  <div className="nx-step-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <dl>{s.stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- case ---------------- */}
        <section id="case" className="nx-case">
          <div className="nx-head">
            <p className="nx-kicker nx-rise">Case study · live client · Jan to May</p>
            <h2 className="nx-h2 nx-rise">How we took TheHoopGang from launch to <em>$60K.</em></h2>
            <p className="nx-sub nx-rise">A streetwear brand with strong product and no TikTok Shop. We built the affiliate program from scratch, recruited and managed 40+ creators, ran the sample logistics, and put Spark Ads behind the winners.</p>
          </div>
          <div className="nx-tl">
            <div className="nx-tl-line"><i /></div>
            {[
              ["Jan", "Program built, first creators recruited", 0.04],
              ["Day 22", "First $10K, 136 videos live", 0.32],
              ["Month 3", "Spark Ads scaling the proven winners", 0.64],
              ["Month 4", "1,547 units and $60K+ tracked revenue", 0.94],
            ].map(([a, b, at]) => (
              <div key={a as string} className="nx-tl-pt" style={{ ["--at" as string]: at as number }}>
                <i /><b>{a}</b><span>{b}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- fit ---------------- */}
        <section className="nx-fit">
          <div className="nx-head is-center">
            <p className="nx-kicker nx-rise">Qualification</p>
            <h2 className="nx-h2 nx-rise">We don&rsquo;t take every brand. <em>On purpose.</em></h2>
          </div>
          <div className="nx-fit-cols">
            <div className="nx-fit-col is-yes nx-spot nx-rise">
              <h3><i>✓</i> Built for you if</h3>
              <ul>{FIT_YES.map((t, i) => <li key={t} style={{ ["--i" as string]: i }}>{t}</li>)}</ul>
            </div>
            <div className="nx-fit-col is-no nx-spot nx-rise">
              <h3><i>✕</i> Not the right fit if</h3>
              <ul>{FIT_NO.map((t, i) => <li key={t} style={{ ["--i" as string]: i }}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* ---------------- faq ---------------- */}
        <section id="faq" className="nx-faq">
          <div className="nx-head">
            <p className="nx-kicker nx-rise">FAQ</p>
            <h2 className="nx-h2 nx-rise">Common <em>questions.</em></h2>
          </div>
          <div className="nx-faq-list">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`nx-qa nx-rise${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="nx-qa-n">0{i + 1}</span><span>{f.q}</span><i aria-hidden />
                </button>
                <div className="nx-qa-a"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- final ---------------- */}
        <section id="book" className="nx-final">
          <canvas className="nx-mesh-2" aria-hidden />
          <p className="nx-kicker nx-rise">30-minute strategy call · free</p>
          <h2 className="nx-final-h nx-rise">Ready to see what your brand could do on <em>TikTok Shop?</em></h2>
          <p className="nx-sub nx-rise">We&rsquo;ll review your product, do a live channel-fit assessment, and show you the exact playbook we&rsquo;d run. Zero pressure.</p>
          <div className="nx-ctas is-center nx-rise">
            <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn-xl nx-mag">Book my free strategy call <b>→</b></a>
          </div>
          <p className="nx-final-note nx-rise">No upfront cost · Full-service build · Real results, real client</p>
        </section>
      </main>

      <footer className="nx-foot">
        <div className="nx-foot-row">
          <div>
            <a href="#top" className="nx-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sqwad-mark.png" alt="" width={26} height={26} />
              <span>SQWAD</span><em>Agency</em>
            </a>
            <p>The done-for-you TikTok Shop agency. We launch and scale creator-led affiliate programs for DTC brands.</p>
          </div>
          <ul>
            <li><a href="#system">How it works</a></li>
            <li><a href="#case">Case study</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
          <ul>
            <li><a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a call</a></li>
            <li><a href="mailto:hello@sqwadagency.com">Contact</a></li>
            <li><a href="https://joinsqwad.com" target="_blank" rel="noopener noreferrer">SQWAD platform ↗</a></li>
          </ul>
        </div>
        <div className="nx-foot-big" aria-hidden>SQWAD</div>
        <div className="nx-foot-bottom">
          <span>© {new Date().getFullYear()} SQWAD Technologies LLC</span>
          <span>Powered by <a href="https://joinsqwad.com" target="_blank" rel="noopener noreferrer">SQWAD</a></span>
        </div>
      </footer>
    </div>
  );
}

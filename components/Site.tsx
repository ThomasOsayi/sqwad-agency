"use client";
// SQWAD Agency homepage, "the drop". Paper, ink and SQWAD blue, set like a streetwear zine.
//  - hero: the promise in huge type next to a live phone feed of creator videos, with order toasts
//  - jar: TheHoopGang's $60K+ as sixty $1K coins raining into a jar (lib/patterns/coin-drop)
//  - offer: the two plans printed as till receipts
//  - system: the seven steps as sticky cards that stack and recede, with a step counter
//  - case: Jan to May timeline drawn on scroll
//  - fit, FAQ, and a closing call with a spinning sticker
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { CASE, PLANS, STEPS, FIT_YES, FIT_NO, FAQS } from "@/lib/content";
import { AGENCY_CALL_URL } from "@/lib/links";

/* ---------------- little product drawings for the mock feed ---------------- */
function Product({ kind }: { kind: number }) {
  const s = { fill: "none", stroke: "#0d0d0f", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (kind) {
    case 0: // hoodie
      return (<svg viewBox="0 0 120 120"><path {...s} fill="#f4f1ea" d="M40 22c6 8 34 8 40 0l22 14 8 34-14 4v38H24V74l-14-4 8-34z"/><path {...s} d="M46 22c2 14 26 14 28 0M52 40v16M68 40v16M38 86h44v14H38z"/></svg>);
    case 1: // sneaker
      return (<svg viewBox="0 0 120 120"><path {...s} fill="#f4f1ea" d="M10 78c0-10 4-20 10-24l14-6 10 10c8 6 18 8 30 8 16 0 30 6 34 14v8H10z"/><path {...s} d="M10 88h98M40 56l6 8M48 52l6 8M56 50l4 8M20 78h30"/></svg>);
    case 2: // bottle
      return (<svg viewBox="0 0 120 120"><path {...s} fill="#f4f1ea" d="M50 14h20v14l8 10v68H42V38l8-10z"/><path {...s} d="M42 56h36v28H42zM50 14h20"/></svg>);
    case 3: // cap
      return (<svg viewBox="0 0 120 120"><path {...s} fill="#f4f1ea" d="M20 76c0-24 16-40 40-40s38 16 38 38z"/><path {...s} d="M20 76c20-6 52-6 78-2 6 2 12 8 14 12-30-6-62-6-92-2zM60 36v-6"/></svg>);
    default: // tee
      return (<svg viewBox="0 0 120 120"><path {...s} fill="#f4f1ea" d="M42 20c4 8 32 8 36 0l26 14-8 20-12-4v54H36V50l-12 4-8-20z"/><path {...s} d="M48 20c4 6 20 6 24 0"/></svg>);
  }
}

const FEED = [
  { bg: "linear-gradient(160deg,#2f6bff,#0b1d5c)", kind: 0, handle: "@courtside.fits", cap: "this hoodie is unreal for the price", item: "Court Hoodie", price: "$58" },
  { bg: "linear-gradient(160deg,#ff8a3d,#7a1f12)", kind: 1, handle: "@kicksbyjay", cap: "pov: the most comfortable pair you own", item: "Runner 2", price: "$96" },
  { bg: "linear-gradient(160deg,#9fd6ff,#2e5bb8)", kind: 2, handle: "@dailyrituals", cap: "my morning routine, honestly", item: "Daily Bottle", price: "$34" },
  { bg: "linear-gradient(160deg,#1c1c22,#3d3d52)", kind: 3, handle: "@streetedit", cap: "3 ways to wear it", item: "Six Panel Cap", price: "$28" },
  { bg: "linear-gradient(160deg,#c8ff3d,#3c7a10)", kind: 4, handle: "@gymlifemaya", cap: "try-on haul, sizing in comments", item: "Heavy Tee", price: "$32" },
];

const TOASTS = [
  ["Order placed", "Court Hoodie", "+$58"],
  ["Order placed", "Runner 2", "+$96"],
  ["Sample request", "@newcreator", "Approved"],
  ["Order placed", "Heavy Tee", "+$32"],
  ["Video posted", "@dailyrituals", "Live"],
  ["Order placed", "Daily Bottle", "+$34"],
];

const H1: [string, boolean][] = [
  ["We", false], ["build", false], ["and", false], ["run", false], ["your", false],
  ["TikTok", true], ["Shop", true], ["creator", true], ["program,", true], ["end", false], ["to", false], ["end.", false],
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const [menu, setMenu] = useState(false);
  // FAQ answers animate to their measured height (works the same in every browser)
  const ansRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [heights, setHeights] = useState<number[]>([]);
  useEffect(() => {
    const measure = () => setHeights(ansRefs.current.map((el) => el?.scrollHeight ?? 0));
    measure();
    const ro = new ResizeObserver(measure);
    ansRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  // phone feed and toasts tick on their own
  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    const a = setInterval(() => setSlide((s) => s + 1), 2600);
    const b = setInterval(() => setToast((t) => t + 1), 1700);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    R.classList.add("is-js");
    requestAnimationFrame(() => R.classList.add("is-ready"));

    // smooth scroll + anchors
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.1 });
      let raf = 0;
      const loop = (t: number) => { lenis!.raf(t); tick(); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      kills.push(() => { cancelAnimationFrame(raf); lenis?.destroy(); });
    } else {
      const onS = () => tick(); addEventListener("scroll", onS, { passive: true }); kills.push(() => removeEventListener("scroll", onS));
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const t = document.querySelector(a.getAttribute("href")!);
      if (!t) return;
      e.preventDefault(); setMenu(false);
      if (lenis) lenis.scrollTo(t as HTMLElement, { offset: -70, duration: 1.4 }); else t.scrollIntoView();
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    // scroll-linked bits: nav state, stacking system cards, case timeline, mobile call bar
    const nav = R.querySelector(".sa-nav") as HTMLElement;
    const steps = [...R.querySelectorAll<HTMLElement>(".sa-step")];
    const counter = R.querySelector(".sa-sys-count b") as HTMLElement;
    const tl = R.querySelector(".sa-tl") as HTMLElement;
    const hero = R.querySelector(".sa-hero") as HTMLElement;
    const book = R.querySelector("#book") as HTMLElement;
    let lastActive = -1;
    function tick() {
      nav.classList.toggle("is-scrolled", scrollY > 30);
      // each card recedes as the next slides over it; the counter follows the card on top
      let active = 0;
      steps.forEach((st, i) => {
        const r = st.getBoundingClientRect();
        if (r.top < innerHeight * 0.55) active = i;
        const next = steps[i + 1];
        if (!next) return;
        const nr = next.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, 1 - (nr.top - r.top) / Math.max(1, r.height)));
        st.style.setProperty("--k", k.toFixed(3));
      });
      if (active !== lastActive && counter) { counter.textContent = String(active + 1).padStart(2, "0"); lastActive = active; }
      const tr = tl.getBoundingClientRect();
      const tp = Math.max(0, Math.min(1, (innerHeight * 0.85 - tr.top) / (tr.height + innerHeight * 0.3)));
      tl.style.setProperty("--p", tp.toFixed(3));
      const showBar = hero.getBoundingClientRect().bottom < 0 && book.getBoundingClientRect().top > innerHeight;
      R.classList.toggle("show-bar", showBar);
    }
    tick();
    const onR = () => tick();
    addEventListener("resize", onR);
    kills.push(() => removeEventListener("resize", onR));

    // rise-ins
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".sa-rise").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    // the jar: sixty $1K coins
    let dropKill: (() => void) | null = null;
    (async () => {
      const { makeCoinDrop } = await import("@/lib/patterns/coin-drop");
      const box = R.querySelector(".sa-jar-box") as HTMLElement;
      if (!box) return;
      const drop = makeCoinDrop(box, [...box.querySelectorAll<HTMLElement>(".sa-coin")], { gravity: 2400, interval: 55, bounce: 0.3 });
      dropKill = () => drop.kill();
      if (RM) { drop.settle(); return; }
      const jio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { drop.start(); jio.disconnect(); } }, { threshold: 0.35 });
      jio.observe(box);
      kills.push(() => jio.disconnect());
    })();
    kills.push(() => dropKill?.());

    return () => kills.forEach((k) => k());
  }, []);

  const tickerItems = ["$0 upfront", "Done for you", "Built by actual creators", "Spark Ads on winners", "You own every creator", "3-month initial term"];

  return (
    <div className="sa" ref={root}>
      {/* ---------------- nav ---------------- */}
      <header className={`sa-nav${menu ? " is-open" : ""}`}>
        <a href="#top" className="sa-logo" aria-label="SQWAD Agency home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sqwad-mark.png" alt="" width={30} height={30} />
          <span>SQWAD</span><em>Agency</em>
        </a>
        <nav aria-label="Primary">
          <a href="#system">How it works</a>
          <a href="#results">Results</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-btn sa-btn-sm">Book a call</a>
        <button className="sa-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
      </header>

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="sa-hero">
          <div className="sa-hero-copy">
            <p className="sa-tag"><i /> TikTok Shop agency · now booking launches</p>
            <h1 className="sa-h1">
              {H1.map(([w, m], i) => (
                <span key={i} className="w"><span style={{ ["--d" as string]: `${i * 45}ms` }}>{m ? <mark>{w}</mark> : w}</span></span>
              ))}
            </h1>
            <p className="sa-lead">We recruit creators, manage the program, and amplify your winners with Spark Ads. Two simple pricing options, both built around your growth.</p>
            <div className="sa-ctas">
              <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-btn">Book a free strategy call <b>→</b></a>
              <a href="#results" className="sa-btn sa-btn-ghost">See real results</a>
            </div>
          </div>

          <div className="sa-hero-stage" aria-hidden>
            <div className="sa-phone">
              <div className="sa-feed" style={{ transform: `translateY(${-(slide % FEED.length) * 100}%)` }}>
                {FEED.map((f, i) => (
                  <div key={i} className="sa-vid" style={{ background: f.bg }}>
                    <div className="sa-vid-product"><Product kind={f.kind} /></div>
                    <div className="sa-vid-side"><i>♥</i><i>✦</i><i>↗</i></div>
                    <div className="sa-vid-info">
                      <b>{f.handle}</b>
                      <span>{f.cap}</span>
                      <div className="sa-vid-cart"><em>🛍</em> {f.item} <s>{f.price}</s> <u>Add to cart</u></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="sa-phone-top"><span>Following</span><b>For You</b></div>
              <div className="sa-phone-notch" />
            </div>
            <div className="sa-toasts">
              {[0, 1, 2].map((k) => {
                const t = TOASTS[(toast + k) % TOASTS.length];
                return (
                  <div key={toast + k} className={`sa-toast sa-toast-${k}`}>
                    <i>{t[0] === "Order placed" ? "$" : "✓"}</i>
                    <div><b>{t[0]}</b><span>{t[1]}</span></div>
                    <em>{t[2]}</em>
                  </div>
                );
              })}
            </div>
            <div className="sa-sticker sa-sticker-a">$0<br />upfront</div>
            <div className="sa-sticker sa-sticker-b">Built by<br />creators</div>
          </div>
        </section>

        <div className="sa-ticker" aria-hidden>
          <div>{[0, 1].map((r) => <span key={r}>{tickerItems.map((t) => <b key={t}>{t}<i>✦</i></b>)}</span>)}</div>
        </div>

        {/* ---------------- jar ---------------- */}
        <section id="results" className="sa-jar">
          <div className="sa-jar-head">
            <p className="sa-kicker sa-rise">Real numbers from a real client · TheHoopGang</p>
            <h2 className="sa-h2 sa-rise">Every coin is <mark>$1,000</mark> of TikTok Shop revenue we drove.</h2>
          </div>
          <div className="sa-jar-box">
            <div className="sa-jar-total"><b>{CASE.revenue}</b><span>tracked revenue</span></div>
            {Array.from({ length: 60 }, (_, i) => <span key={i} className="sa-coin"><i>$1K</i></span>)}
          </div>
          <div className="sa-jar-stats">
            <div className="sa-rise"><b>{CASE.units}</b><span>units sold</span></div>
            <div className="sa-rise"><b>{CASE.daysTo10k}</b><span>days to the first $10K</span></div>
            <div className="sa-rise"><b>{CASE.videos22}</b><span>creator videos live in 22 days</span></div>
          </div>
        </section>

        {/* ---------------- offer ---------------- */}
        <section id="pricing" className="sa-offer">
          <div className="sa-sec-head">
            <p className="sa-kicker sa-rise">The offer</p>
            <h2 className="sa-h2 sa-rise">Two ways to pay. <br />Both built around <mark>your growth.</mark></h2>
            <p className="sa-sub sa-rise">No setup fees. Pick the model that fits your margins. We build and run the entire creator program either way, on a 3-month initial term.</p>
          </div>
          <div className="sa-receipts">
            {PLANS.map((p, i) => (
              <article key={p.id} className={`sa-receipt sa-rise${p.recommended ? " is-rec" : ""}`} style={{ ["--tilt" as string]: i ? "2deg" : "-2.4deg" }}>
                {p.recommended && <span className="sa-stamp">Recommended</span>}
                <header>
                  <p>SQWAD AGENCY</p>
                  <p>Plan No. 0{i + 1} · {p.name.toUpperCase()}</p>
                </header>
                <h3>{p.price}</h3>
                <p className="sa-receipt-line">{p.line}</p>
                <ul>
                  {p.items.map(([k, v]) => <li key={k}><span>{k}</span><i /><b>{v}</b></li>)}
                </ul>
                <div className="sa-receipt-total"><span>Total due today</span><b>$0</b></div>
                <div className="sa-barcode" />
                <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-btn sa-btn-ink">Start with {p.name} →</a>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- system ---------------- */}
        <section id="system" className="sa-sys">
          <div className="sa-sys-head">
            <p className="sa-kicker sa-rise">The system</p>
            <h2 className="sa-h2 sa-rise">How we launch and scale <mark>your TikTok Shop.</mark></h2>
            <p className="sa-sub sa-rise">A seven-step playbook that took a creator-led brand from zero to five figures in 22 days. We run it for you, start to finish.</p>
            <p className="sa-sys-count" aria-hidden><b>01</b><span>/ 07</span></p>
          </div>
          <div className="sa-steps">
            {STEPS.map((st, i) => (
              <article key={st.title} className="sa-step" style={{ ["--i" as string]: i }}>
                <div className="sa-step-in">
                  <div className="sa-step-top">
                    <span className="sa-step-n">0{i}</span>
                    <span className="sa-step-tag">Step {i + 1} of 7</span>
                  </div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  <dl>
                    {st.stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- case ---------------- */}
        <section id="case" className="sa-case">
          <p className="sa-kicker sa-rise">Case study · live client · Jan to May</p>
          <h2 className="sa-h2 sa-rise">TheHoopGang: from zero TikTok Shop presence to <mark>$60K+</mark> in under 4 months.</h2>
          <p className="sa-sub sa-rise">A streetwear brand with strong product and no TikTok Shop. We built the affiliate program from scratch, recruited and managed 40+ creators, ran the sample logistics, and put Spark Ads behind the winners.</p>
          <div className="sa-tl">
            <div className="sa-tl-line"><i /></div>
            <div className="sa-tl-pts">
              <div style={{ ["--at" as string]: 0.02 }}><b>Jan</b><span>Program built, first creators recruited</span></div>
              <div style={{ ["--at" as string]: 0.3 }}><b>Day 22</b><span>First $10K and 136 videos live</span></div>
              <div style={{ ["--at" as string]: 0.62 }}><b>Month 3</b><span>Spark Ads scaling the proven winners</span></div>
              <div style={{ ["--at" as string]: 0.94 }}><b>Month 4</b><span>1,547 units, $60K+ tracked revenue, pipeline still producing</span></div>
            </div>
          </div>
        </section>

        {/* ---------------- fit ---------------- */}
        <section className="sa-fit">
          <div className="sa-sec-head">
            <p className="sa-kicker sa-rise">Qualification</p>
            <h2 className="sa-h2 sa-rise">We don&rsquo;t take <mark>every brand.</mark></h2>
            <p className="sa-sub sa-rise">The model only works when we can actually move the needle.</p>
          </div>
          <div className="sa-fit-cards">
            <div className="sa-fit-card is-yes sa-rise">
              <h3><i>✓</i> Built for you if</h3>
              <ul>{FIT_YES.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="sa-fit-card is-no sa-rise">
              <h3><i>✕</i> Not the right fit if</h3>
              <ul>{FIT_NO.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* ---------------- faq ---------------- */}
        <section id="faq" className="sa-faq">
          <div className="sa-faq-head">
            <p className="sa-kicker sa-rise">FAQ</p>
            <h2 className="sa-h2 sa-rise">Common <mark>questions.</mark></h2>
          </div>
          <div className="sa-faq-list sa-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`sa-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span><i aria-hidden />
                </button>
                <div className="sa-qa-a" style={{ height: open === i ? (heights[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ansRefs.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- final ---------------- */}
        <section id="book" className="sa-final">
          <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-spin" aria-label="Book a free strategy call">
            <svg viewBox="0 0 200 200" aria-hidden>
              <defs><path id="sa-circ" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
              <text><textPath href="#sa-circ">BOOK A FREE STRATEGY CALL ✦ 30 MINUTES ✦ ZERO PRESSURE ✦ </textPath></text>
            </svg>
            <b>→</b>
          </a>
          <p className="sa-kicker sa-rise">30-minute strategy call</p>
          <h2 className="sa-final-h sa-rise">Ready to see what your brand could do on <mark>TikTok Shop?</mark></h2>
          <p className="sa-sub sa-rise">We&rsquo;ll review your product, do a live channel-fit assessment, and show you the exact playbook we&rsquo;d run. Free, zero pressure.</p>
          <div className="sa-ctas sa-rise">
            <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-btn sa-btn-ink">Book my free strategy call <b>→</b></a>
            <a href="#case" className="sa-btn sa-btn-ghost">See the case study first</a>
          </div>
        </section>
      </main>

      <a href={AGENCY_CALL_URL} target="_blank" rel="noopener noreferrer" className="sa-bar">
        <span><b>Free strategy call</b><i>30 min · zero pressure</i></span><em>Book →</em>
      </a>

      <footer className="sa-foot">
        <div className="sa-foot-big" aria-hidden>SQWAD</div>
        <div className="sa-foot-row">
          <p>The done-for-you TikTok Shop agency. We launch and scale creator-led affiliate programs for DTC brands.</p>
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
        <div className="sa-foot-bottom">
          <span>© {new Date().getFullYear()} SQWAD Technologies LLC</span>
          <span>Powered by <a href="https://joinsqwad.com" target="_blank" rel="noopener noreferrer">SQWAD</a></span>
        </div>
      </footer>
    </div>
  );
}

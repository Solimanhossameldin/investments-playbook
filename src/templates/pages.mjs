import { esc, copy, md, inlineLinks, plainLinks, fmt, pct, dir, glyph, gst, briefLabel, longDate, monthKey, pageTitle, briefStatus, isoDate, cadence } from "../lib.mjs";
import { leadBand, authorBand, briefForm, captureBlock } from "./layout.mjs";
import BRIEF_FRAMEWORKS from "../../content/brief-frameworks.mjs";
import { playbookCharts } from "../playbookcharts.mjs";
import { yields as heroYields } from "../acquisition.mjs";

/* A photograph carries its own provenance, for the same reason every figure
   does. The credit line is not decoration and not a courtesy to the
   photographer alone: it is what lets a reader check that the picture is of
   the thing it sits beside. A synthetic image says so in the caption, in
   words, every time. */
export function photoFigures(list = []) {
  if (!list.length) return "";
  return list
    .map((ph) => {
      const src = `/photos/${esc(ph.file)}`;
      const place = ph.place ? `${esc(ph.place)}. ` : "";
      const synth = ph.synthetic ? "<b>Generated image, not a photograph.</b> " : "";
      const credit =
        ph.licence === "owned"
          ? `${esc(ph.credit)}.`
          : `${esc(ph.credit)}, <a href="${esc(ph.sourceUrl)}" rel="nofollow noopener">${esc(ph.licence)}</a>.`;
      return `<figure class="pfig">
<img src="${src}" alt="${esc(ph.alt)}" loading="lazy" decoding="async"${
        ph.width && ph.height ? ` width="${ph.width}" height="${ph.height}"` : ""
      }>
<figcaption class="cb__src">${place}${synth}${credit}</figcaption>
</figure>`;
    })
    .join("");
}

// Google's Article guidance asks for a publisher logo as an ImageObject with a
// real raster behind it. The SVG favicon is the same mark but scrapers vary on
// SVG, so this points at the 512px render.
const PUBLISHER = (site) => ({
  "@type": "Organization",
  name: site.name,
  logo: { "@type": "ImageObject", url: `${site.origin}/icon-512.png`, width: 512, height: 512 },
});

const CATS = {
  portfolio: "Portfolio",
  property: "Property",
  risk: "Risk",
  valuation: "Valuation",
  "cross-asset": "Cross-asset",
  behavioural: "Behavioural",
  tax: "Tax",
};

/* ============================ HOME ============================ */

function beat(label, text) {
  return `<div class="beat"><div class="beat__l">${label}</div><p>${esc(copy(text))}</p></div>`;
}

// The framework behind an item, resolved from its own tags. First tag that
// maps wins, and a tag nobody has mapped produces nothing rather than a guess.
// `slugs` is passed in so a mapping that points at a framework which no longer
// exists renders no link instead of a dead one, the same rule the paths use.
function itemFramework(it, slugs) {
  for (const tag of it.tags || []) {
    const slug = BRIEF_FRAMEWORKS[String(tag).toLowerCase().trim()];
    if (slug && (!slugs || slugs.has(slug))) return slug;
  }
  return "";
}

function itemHtml(it, n, lvl = 3, playbooks = null) {
  const slugs = playbooks ? new Set(playbooks.map((p) => p.slug)) : null;
  const fw = itemFramework(it, slugs);
  const title = fw && playbooks ? (playbooks.find((p) => p.slug === fw) || {}).title : "";
  return `<article class="item">
  <h${lvl}>${n}. ${esc(copy(it.heading))}</h${lvl}>
  ${beat("What happened", it.what_happened)}
  ${beat("What it means", it.what_it_means)}
  ${beat("What it means for your portfolio", it.what_it_means_for_you)}
  ${
    fw
      ? `<p class="item__fw"><span>The arithmetic behind this</span> <a href="/playbooks/${esc(fw)}/">${esc(copy(title || fw))}</a></p>`
      : ""
  }
  ${
    (it.sources || []).length
      ? `<p class="item__src">Sources: ${it.sources
          .map((s) => (s.url ? `<a href="${esc(s.url)}" rel="noopener nofollow">${esc(s.name)}</a>` : esc(s.name)))
          .join(", ")}</p>`
      : ""
  }
</article>`;
}

export { itemFramework };


/* The cadence is advertised in seven places. Where it is promised it is also
   checked: if the brief has fallen behind, the site says so rather than
   repeating the claim. Same rule the data page applies to a stale figure. */
function briefLate(briefs, site) {
  const st = briefStatus(briefs);
  if (!st.behind) return "";
  const byEmail = !!(site && site.brief && site.brief.byEmail);
  const what = st.none
    ? "No issue has been archived here yet."
    : `The most recent issue on this page is ${briefLabel(st.latest)}, ${st.weekdaysBehind} weekdays ago.`;
  // Two different failures, and saying the wrong one is worse than saying
  // nothing. If the brief is going out by email, publication is fine and the
  // archive is what is behind. If it is not, publication itself has stopped.
  return byEmail
    ? `<div class="callout" style="max-width:var(--prose);margin:0 0 30px">
    <b>The archive here is behind the email</b>
    ${what} The brief itself goes out ${esc(cadence(briefs, undefined, site.brief).phrase)} as usual; what lags is this page, because the archive is written by a pipeline that is not currently running. Subscribing gets you the issues on time. This notice is generated from the issues themselves and disappears when the archive catches up.
  </div>`
    : `<div class="callout" style="max-width:var(--prose);margin:0 0 30px">
    <b>The brief is not currently publishing to schedule</b>
    ${what} The cadence advertised on this site is ${esc(cadence(briefs, undefined, site.brief).intended)}, and it is not being met. This notice is generated from the issues themselves, so it disappears when publication resumes.
  </div>`;
}

export function home({ site, market, brief, briefs = [], playbooks, calculators, wireHtml = "", pathsHtml = "" }) {
  const cad = cadence(briefs, undefined, site.brief);
  const nextLine = cad.next;
  const cards = playbooks.slice(0, 9);
  const briefBlock = brief
    ? `<div class="brief-head">
      <span class="brief-date">${esc(briefLabel(brief.date))}</span>
      <span aria-hidden="true" style="font-size:20px">${esc(brief.emoji || "")}</span>
      <span class="badge badge--gold">${brief.readMinutes || 3} min read</span>
    </div>
    <h2 class="brief-title">${esc(copy(brief.title))}</h2>
    <p class="brief-sub">${esc(copy(brief.subtitle))}</p>
    <p class="byline">By ${esc(brief.author || site.author.name)}</p>
    ${brief.items[0] ? itemHtml(brief.items[0], 1, 3, playbooks) : ""}
    ${
      brief.items[1]
        ? `<div class="gate" id="gate">
      <div class="item" style="margin-bottom:0">
        <h3>2. ${esc(copy(brief.items[1].heading))}</h3>
        <div class="gate__fade" data-gate-fade>${beat("What happened", brief.items[1].what_happened)}</div>
        <div data-gate-rest hidden>
          ${beat("What it means", brief.items[1].what_it_means)}
          ${beat("What it means for your portfolio", brief.items[1].what_it_means_for_you)}
        </div>
      </div>
      <div class="gate__box" data-gate-box>
        <h4>Keep reading, free</h4>
        <p>The full brief in your inbox, ${cad.phrase}. No spam, unsubscribe in one click.</p>
        ${briefForm(site, "brief-form", nextLine, "", "home-gate")}
      </div>
    </div>`
        : ""
    }
    <p style="margin-top:34px"><a class="btn btn--ghost btn--sm" href="/brief/${esc(brief.slug)}/">Read the full issue</a> <a class="btn btn--ghost btn--sm" href="/brief/">Archive</a></p>`
    : `<h2 class="brief-title">The first issue has not been published yet</h2>
       <p class="brief-sub">${
         cad.live
           ? `Subscribe and ${cad.next.charAt(0).toLowerCase() + cad.next.slice(1)}`
           : "Subscribe and you will get the first issue when publication starts."
       }</p>
       <div class="gate__box" style="max-width:520px;margin-top:24px"><h2>Get the brief</h2><p>${esc(cad.phrase[0].toUpperCase() + cad.phrase.slice(1))}.</p>${briefForm(site, "gate-form", nextLine, "", "home-no-issue")}</div>`;

  // The typographic hero fills its second column with real figures rather than
  // decoration. Four rows, each carrying its own source, straight off the same
  // market.json the data page publishes.
  const boxOrder = ["us-10y", "us-30y-mortgage", "us-10y-real", "xau"];
  const boxRows = boxOrder
    .map((sym) => (market.quotes || []).find((q) => q.symbol === sym))
    .filter(Boolean);
  // The hero card is the site's argument in three numbers, computed by the
  // same acquisition model the net rental yield playbook publishes, so the
  // homepage can never print a figure the page behind it does not.
  const hy = heroYields();
  const hpct = (v) => Number(v).toFixed(2) + "%";
  const heroBox = `<aside class="hero__box hero__card rise" aria-label="Net rental yield on the illustrative Dubai apartment">
    <p class="hero__box-h">The illustrative Dubai one bedroom</p>
    ${[
      ["Gross, on the price (the listing)", hy.gross, "hbar--muted"],
      ["Net of running costs", hy.onPrice, "hbar--mid"],
      ["Net, on what you actually paid", hy.net, "hbar--strong"],
    ]
      .map(
        ([l, v, c]) => `<div class="hbar"><div class="hbar__row"><span>${l}</span><span class="hbar__v">${hpct(v)}</span></div><div class="hbar__track"><div class="hbar__fill ${c}" style="width:${Math.round((v / hy.gross) * 100)}%"></div></div></div>`
      )
      .join("")}
    <p class="hero__big"><span>${hpct(hy.net)}</span> reaches your account, not the ${hpct(hy.gross)} in the listing.</p>
    <p class="hero__box-f"><a href="/calculators/net-rental-yield/">Run it on your property &rarr;</a></p>
  </aside>`;

  const body = `
<section class="band band--ink hero${site.heroGlobe === false ? " hero--plain" : ""}"><div class="wrap">
  <div class="hero__cols">
  <div>
  <p class="eyebrow rise">Property &middot; Markets &middot; Crypto &middot; Portfolio &middot; Tax</p>
  <h1 class="rise">Know your real return before you invest.</h1>
  <p class="hero__sub rise">${esc(site.tagline)} ${esc(copy(site.description))} Free.</p>
  <div class="btn-row rise">
    <a class="btn btn--solid" href="/calculators/net-rental-yield/">Calculate my net yield</a>
    <a class="btn btn--ghost" href="/playbooks/">Browse the playbooks</a>
  </div>
  </div>
  ${heroBox}
  </div>
  <div class="stats rise">
    <div class="stat"><div class="stat__v" data-count="3" data-suffix=" min">3 min</div><div class="stat__c">To read the daily brief</div></div>
    <div class="stat"><div class="stat__v" data-count="${playbooks.length}">${playbooks.length}</div><div class="stat__c">Frameworks in the library</div></div>
    <div class="stat"><div class="stat__v" data-count="${calculators.length}">${calculators.length}</div><div class="stat__c">Working calculators</div></div>
    <div class="stat"><div class="stat__v">Daily</div><div class="stat__c">Data and brief refresh</div></div>
  </div>
</div></section>

${leadBand(site, { frameworks: playbooks.length, calculators: calculators.length }, { source: "home-top" })}

${pathsHtml}

${
  wireHtml
    ? `<section class="band band--tight band--paper"><div class="wrap">
  <div style="display:flex;align-items:baseline;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:18px">
    <p class="eyebrow" style="margin:0">On the wire</p>
    <a href="/wire/" style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-muted);text-decoration:none">All releases</a>
  </div>
  ${wireHtml}
</div></section>`
    : ""
}

<section class="band" id="today"><div class="wrap">
  <p class="eyebrow rise">${cad.live ? "Today's brief" : "The latest brief"}</p>
  <div class="rise">${briefBlock}</div>
</div></section>

<section class="band band--ink"><div class="wrap">
  <div class="section-head rise">
    <p class="eyebrow">The signature framework</p>
    <h2>The Playbook Matrix</h2>
    <p>Every asset you own sits in one of four boxes. Most portfolios are accidentally crowded into one of them and the owner has never checked which.</p>
  </div>
  <div class="rise">
  <div class="matrix-wrap">
    <div class="matrix-y"><span>Growth</span><span>Income</span></div>
    <div class="matrix">
      <div class="q">
        <div class="q__k">Growth, liquid</div>
        <div class="q__t">Sell it on a Tuesday</div>
        <ul><li>Global equity index funds</li><li>Quality compounders</li><li>Growth ETFs</li><li>Broad emerging markets</li></ul>
        <div class="q__split">Typical split: 10% income, 90% growth</div>
      </div>
      <div class="q">
        <div class="q__k">Growth, illiquid</div>
        <div class="q__t">Locked in for years</div>
        <ul><li>Off-plan property</li><li>Private equity</li><li>Land</li><li>Founder equity</li></ul>
        <div class="q__split">Typical split: 0% income, 100% growth</div>
      </div>
      <div class="q">
        <div class="q__k">Income, liquid</div>
        <div class="q__t">Pays you and lets you leave</div>
        <ul><li>Treasury bills</li><li>Investment grade bonds</li><li>Listed REITs</li><li>Dividend equity</li></ul>
        <div class="q__split">Typical split: 80% income, 20% growth</div>
      </div>
      <div class="q">
        <div class="q__k">Income, illiquid</div>
        <div class="q__t">Pays you and holds you</div>
        <ul><li>Ready rental property</li><li>Direct lending</li><li>Private credit</li><li>Ground rents</li></ul>
        <div class="q__split">Typical split: 70% income, 30% growth</div>
      </div>
    </div>
  </div>
  <div class="matrix-x"><span>Liquid</span><span>Illiquid</span></div>
  <p style="color:#a8a8a8;max-width:64ch;margin-top:30px;font-size:14.5px">The two axes that decide almost everything are not risk and return. They are what an asset pays you while you hold it, and how quickly you can stop holding it. Get both boxes filled and most portfolio arguments dissolve.</p>
  <div class="btn-row" style="margin-top:22px"><a class="btn btn--ghost" href="/playbooks/">See where your portfolio sits</a></div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="section-head rise">
    <p class="eyebrow">Tools</p>
    <h2>Run your own numbers</h2>
    <p>Every framework on this site ends in a number. These produce yours. Free, no sign up, nothing stored.</p>
  </div>
  <div class="grid grid--3 rise">
    ${calculators
      .map(
        (c) => `<a class="card" href="/calculators/${esc(c.slug)}/">
      <div class="card__k">${esc(c.category)}</div>
      <div class="card__t">${esc(c.name)}</div>
      <p class="card__d">${esc(copy(c.blurb))}</p>
      <div class="card__f">Open calculator</div>
    </a>`
      )
      .join("")}
  </div>
</div></section>

<section class="band band--paper"><div class="wrap">
  <div class="section-head rise">
    <p class="eyebrow">The library</p>
    <h2>Frameworks, not opinions</h2>
    <p>Each page gives you the rule, the arithmetic, and the honest list of where it breaks. If a framework has a known failure mode, it is on the page.</p>
    <p style="font-size:14px">For the conditions the frameworks are being applied in, <a href="/chartbook/">the Chartbook</a> carries twelve years of the cost of money, ungated. For what property actually changed hands for, <a href="/communities/">Dubai by community</a>, and for the shape of the last full Dubai cycle, <a href="/dubai-price-index/">the DLD price index</a>.</p>
  </div>
  <div class="chips rise" id="pb-chips">
    <button class="chip" aria-pressed="true" data-cat="all">All</button>
    ${[...new Set(playbooks.map((p) => p.category))]
      .map((c) => `<button class="chip" aria-pressed="false" data-cat="${esc(c)}">${esc(CATS[c] || c)}</button>`)
      .join("")}
  </div>
  <div class="grid grid--3 rise" id="pb-grid">
    ${cards
      .map(
        (p) => `<a class="card" href="/playbooks/${esc(p.slug)}/" data-cat="${esc(p.category)}">
      <div class="card__k">${esc(CATS[p.category] || p.category)}</div>
      <div class="card__t">${esc(copy(p.title))}</div>
      <p class="card__d">${esc(copy(p.summary))}</p>
      <div class="card__f">${p.calculator ? "Includes a calculator" : "Read the framework"}</div>
    </a>`
      )
      .join("")}
  </div>
  <div class="btn-row" style="margin-top:30px"><a class="btn btn--ghost" href="/playbooks/">Browse the full library</a></div>
</div></section>

${authorBand(site)}`;

  return {
    title: `${site.name}. Global markets and property, daily.`,
    description: site.description,
    path: "/",
    body,
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        url: site.origin,
        description: copy(site.description),
      },
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: site.author.name,
        jobTitle: site.author.role,
        url: site.origin + "/about/",
        sameAs: [site.author.linkedin, site.author.site],
      },
    ],
  };
}

/* ============================ BRIEF ============================ */

export function briefIndex({ site, briefs }) {
  const cad = cadence(briefs, undefined, site.brief);
  const nextLine = cad.next;
  let lastMonth = "";
  const rows = briefs
    .map((b) => {
      const m = monthKey(b.date);
      const div = m !== lastMonth ? `<div class="month">${esc(m)}</div>` : "";
      lastMonth = m;
      return `${div}<a href="/brief/${esc(b.slug)}/">
      <span class="arch__d">${esc(briefLabel(b.date))}</span>
      <span><span class="arch__t">${esc(b.emoji || "")} ${esc(copy(b.title))}</span><span class="arch__s">${esc(copy(b.subtitle))}</span></span>
      <span class="badge">${b.readMinutes || 3} min</span>
    </a>`;
    })
    .join("");

  const body = `<section class="band"><div class="wrap">
  <div class="section-head">
    <p class="eyebrow">${esc(cad.live ? `Published ${cad.phrase}` : "Weekday mornings. Paused at the moment")}</p>
    <h1>The Brief</h1>
    <p>Three items. Global markets, property, and one number worth knowing. Written from the figures on the market data page, every one of which carries its own source.</p>
    <p style="font-size:14px"><a href="/record/">Every call this brief makes is scored on The Record</a>, including the ones that went wrong, along with every correction issued.</p>
  </div>
  ${briefLate(briefs, site)}
  <div class="gate__box" id="get" style="max-width:560px;margin-bottom:44px"><h2>Get it in your inbox</h2><p>Free. Unsubscribe in one click.</p>${briefForm(site, "arch-form", nextLine, "", "brief-index")}</div>
  <div class="arch">${rows || '<p style="padding:26px 0;color:var(--muted)">The first issue publishes tomorrow morning.</p>'}</div>
</div></section>`;

  return { title: pageTitle("The Brief. Daily markets and property", site.name), description: `A three minute brief on global markets and property, ${cad.phrase}.`, path: "/brief/", body };
}

export function briefPage({ site, brief, prev, next, briefs = [], playbooks = [] }) {
  const cad = cadence(briefs, undefined, site.brief);
  const nextLine = cad.next;
  const numbers = (brief.numbers || []).length
    ? `<div class="table-scroll" style="margin:34px 0 10px;max-width:var(--prose)"><table class="tbl"><caption>The numbers</caption>
    <thead><tr><th>Measure</th><th class="n">Level</th><th>Context</th></tr></thead>
    <tbody>${brief.numbers
      .map((n) => `<tr><td>${esc(copy(n.label))}</td><td class="n">${esc(n.value)}</td><td class="note">${esc(copy(n.note))}</td></tr>`)
      .join("")}</tbody></table></div>`
    : "";

  const cal = (brief.calendar || []).length
    ? `<div class="table-scroll" style="margin-top:44px;max-width:var(--prose)"><table class="tbl"><caption>The week ahead</caption>
    <tbody>${brief.calendar.map((c) => `<tr><td style="width:120px">${esc(c.day)}</td><td>${esc(copy(c.event))}</td></tr>`).join("")}</tbody></table></div>`
    : "";

  // An archive note is not a correction. Nothing in the issue is wrong; the
  // issue simply was not written on the day it covers. It is rendered on the
  // issue so a reader can never mistake a reconstruction for a call made at
  // the time, and it is deliberately NOT read by The Record, which counts
  // corrections only.
  const archival = brief.archivalNote
    ? `<div style="max-width:var(--prose);margin:26px 0 0;padding:14px 18px;border-left:3px solid var(--hair-light);background:rgba(127,127,127,.06)"><p style="margin:0;font-size:13px;line-height:1.65"><strong>Archive note.</strong> ${esc(copy(brief.archivalNote))}</p></div>`
    : "";

  // A correction is published on the issue it corrects, not only in the next one.
  const correction = brief.correction
    ? `<div style="max-width:var(--prose);margin:26px 0 0;padding:14px 18px;border-left:3px solid var(--gold-muted);background:rgba(201,169,97,.07)"><p style="margin:0;font-size:13px;line-height:1.65"><strong>Correction.</strong> ${esc(copy(brief.correction))}</p></div>`
    : "";

  const body = `<section class="band"><div class="wrap">
  <div class="brief-head">
    <span class="brief-date">${esc(briefLabel(brief.date))}</span>
    <span aria-hidden="true" style="font-size:22px">${esc(brief.emoji || "")}</span>
    <span class="badge badge--gold">${brief.readMinutes || 3} min read</span>
  </div>
  <h1 class="brief-title" style="font-size:clamp(2.2rem,5vw,3.4rem)">${esc(copy(brief.title))}</h1>
  <p class="brief-sub">${esc(copy(brief.subtitle))}</p>
  <p class="byline">By ${esc(brief.author || site.author.name)}. ${esc(longDate(brief.date))}.</p>
  ${correction}
  ${archival}
  ${numbers}
  <p style="font-size:12px;color:var(--muted);max-width:var(--prose)">Every figure above is drawn from the live table on the <a href="/data/" style="color:var(--gold-muted)">market data page</a>, where each row names its own source and timestamp.</p>
  ${brief.items.map((it, i) => itemHtml(it, i + 1, 2, playbooks)).join("")}
  ${cal}
  <div class="gate__box" style="max-width:560px;margin-top:44px"><h2>Get tomorrow's brief</h2><p>Free, ${esc(cad.phrase)}.</p>${briefForm(site, "post-form", nextLine, "", "brief-issue")}</div>
  <nav style="display:flex;justify-content:space-between;gap:20px;margin-top:44px;border-top:1px solid var(--hair-light);padding-top:22px;font-size:13px">
    <span>${prev ? `<a href="/brief/${esc(prev.slug)}/" style="color:var(--gold-muted)">Previous: ${esc(briefLabel(prev.date))}</a>` : ""}</span>
    <span>${next ? `<a href="/brief/${esc(next.slug)}/" style="color:var(--gold-muted)">Next: ${esc(briefLabel(next.date))}</a>` : ""}</span>
  </nav>
  <p style="font-size:12px;color:var(--muted);margin-top:34px;max-width:var(--prose)">${esc(site.disclaimer)}</p>
</div></section>`;

  return {
    title: pageTitle(`${briefLabel(brief.date)} ${copy(brief.title)}`, site.name),
    description: copy(brief.subtitle),
    path: `/brief/${brief.slug}/`,
    crumb: copy(brief.title),
    ogType: "article",
    body,
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: copy(brief.title),
        description: copy(brief.subtitle),
        datePublished: brief.publishedAt || brief.date,
        dateModified: brief.publishedAt || brief.date,
        image: `${site.origin}/og.png`,
        author: { "@type": "Person", name: brief.author || site.author.name },
        publisher: PUBLISHER(site),
        mainEntityOfPage: `${site.origin}/brief/${brief.slug}/`,
      },
    ],
  };
}

/* ============================ PLAYBOOKS ============================ */

export function playbookIndex({ site, playbooks }) {
  const body = `<section class="band"><div class="wrap">
  <div class="section-head">
    <p class="eyebrow">The library</p>
    <h1>Playbooks</h1>
    <p>One framework per page. The rule, the arithmetic, and where it breaks. Nothing here is a recommendation, all of it is a method.</p>
  </div>
  <div class="field" style="max-width:420px"><label for="pb-search">Search the library</label><input id="pb-search" type="text" placeholder="net yield, withdrawal rate, domicile"></div>
  <div class="chips" id="pb-chips">
    <button class="chip" aria-pressed="true" data-cat="all">All</button>
    ${Object.entries(CATS)
      .filter(([k]) => playbooks.some((p) => p.category === k))
      .map(([k, v]) => `<button class="chip" aria-pressed="false" data-cat="${esc(k)}">${esc(v)}</button>`)
      .join("")}
  </div>
  <div class="grid grid--3" id="pb-grid">
    ${playbooks
      .map(
        (p) => `<a class="card" href="/playbooks/${esc(p.slug)}/" data-cat="${esc(p.category)}" data-text="${esc((p.title + " " + p.summary).toLowerCase())}">
      <div class="card__k">${esc(CATS[p.category] || p.category)}</div>
      <div class="card__t">${esc(copy(p.title))}</div>
      <p class="card__d">${esc(copy(p.summary))}</p>
      <div class="card__f">${p.calculator ? "Includes a calculator" : "Read the framework"}</div>
    </a>`
      )
      .join("")}
  </div>
  <p id="pb-empty" hidden style="padding:30px 0;color:var(--muted)">Nothing matches that. Try a shorter word.</p>

${captureBlock(site, { source: "playbooks-index", heading: "Take the whole library with you", blurb: "All of it as one document, free. One email address, no card, unsubscribe in one click." })}
</div></section>`;
  return { title: pageTitle("Investing frameworks, with the arithmetic", site.name), description: "A library of investing frameworks for markets and property. Each page gives the rule, the arithmetic, and where it breaks.", path: "/playbooks/", body };
}

export function playbookPage({ site, pb, calcName, related = [], briefs = [], liveBand = "", photos = [] }) {
  const cad = cadence(briefs, undefined, site.brief);
  const nextLine = cad.next;
  const jump = [
    pb.question ? ["short-answer", "The short answer"] : null,
    ["the-rule", "The rule"],
    pb.formula ? ["the-arithmetic", "The arithmetic"] : null,
    (pb.failureModes || []).length ? ["where-it-breaks", "Where it breaks"] : null,
    pb.whenToUse ? ["when-to-use-it", "When to use it"] : null,
    (pb.sources || []).length ? ["sources", "Sources"] : null,
  ].filter(Boolean);

  const rail = `<aside class="rail">
  <h2>On this page</h2>
  <ol>${jump.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join("")}</ol>
  ${
    pb.calculator
      ? `<div class="rail__box" style="margin-bottom:22px"><h2>Run the numbers</h2><p>The ${esc(calcName || "calculator")} does this arithmetic on your own figures.</p><a class="btn btn--ghost btn--sm" href="/calculators/${esc(pb.calculator)}/">Open it</a></div>`
      : ""
  }
  ${
    related.length
      ? `<h2>Related frameworks</h2><ol>${related.map((r) => `<li><a href="/playbooks/${esc(r.slug)}/">${esc(copy(r.title))}</a></li>`).join("")}</ol>`
      : ""
  }
  <div class="rail__box"><h2>The daily brief</h2><p>Three minutes on global markets and property, ${esc(cad.phrase)}.</p><a class="btn btn--ghost btn--sm" href="/brief/">Read the latest issue</a></div>
</aside>`;

  const body = `<section class="band"><div class="wrap">
  <p class="eyebrow"><a href="/playbooks/" style="color:inherit;text-decoration:none">Playbooks</a> / ${esc(CATS[pb.category] || pb.category)}</p>
  <h1 style="font-size:clamp(2.2rem,5vw,3.4rem);max-width:18ch">${esc(copy(pb.title))}</h1>
  <div class="doc" style="margin-top:34px">
  <div class="article">
    ${
      /* The question, visible, immediately above the answer.

         It was only in the JSON-LD, which is half the job: a heading a reader
         can see is also what a search engine weights, and the rule this
         markup lives under is that it may only assert what the page shows.
         Now the page literally asks the question and answers it in the next
         line, which is the arrangement both the reader and the parser want.

         It sits above the definition rather than replacing the h1, because
         the h1 is the framework's name and this is a query -- two different
         jobs, and collapsing them would cost the title its brevity. */
      pb.question
        ? `<h2 id="short-answer" class="qlead">${esc(copy(pb.question))}</h2>`
        : ""
    }
    <div class="definition">${esc(copy(pb.summary))}</div>
    ${photoFigures(photos)}
    ${playbookCharts(pb.slug)}
    <h2 id="the-rule">The rule</h2>
    ${md(pb.body)}
    ${pb.formula ? `<h2 id="the-arithmetic">The arithmetic</h2><div class="formula" tabindex="0" role="region" aria-label="The arithmetic, scrolls sideways">${esc(copy(pb.formula))}</div>` : ""}
    ${
      (pb.failureModes || []).length
        ? `<h2 id="where-it-breaks">Where it breaks</h2><ul class="breaks">${pb.failureModes.map((f) => `<li>${inlineLinks(copy(f))}</li>`).join("")}</ul>`
        : ""
    }
    ${pb.whenToUse ? `<h2 id="when-to-use-it">When to use it</h2><p>${esc(copy(pb.whenToUse))}</p>` : ""}
    ${
      pb.calculator
        ? `<div class="callout"><b>Run it on your own numbers</b><p style="margin:0 0 14px">The ${esc(calcName || "calculator")} does this arithmetic for you, in your currency, in about thirty seconds.</p><a class="btn btn--solid btn--sm" href="/calculators/${esc(pb.calculator)}/">Open the calculator</a></div>`
        : ""
    }
    ${
      (pb.sources || []).length
        ? `<h2 id="sources">Sources</h2><ol class="srcs">${pb.sources
            .map((s) => `<li>${s.url ? `<a href="${esc(s.url)}" rel="noopener nofollow">${esc(s.name)}</a>` : esc(s.name)}</li>`)
            .join("")}</ol>`
        : ""
    }
    <p class="reviewed">Last reviewed <time datetime="${esc(isoDate(pb.reviewed))}">${esc(pb.reviewed)}</time>. ${
      pb.category === "property"
        ? "Commercial relationship disclosure: the author works in Dubai real estate brokerage. See the disclosure standards."
        : "Educational research, not personal advice."
    } <a href="/disclosure/" style="color:var(--gold-muted)">Disclosure standards</a>.</p>
    ${liveBand}
    ${captureBlock(site, {
      source: `playbooks/${pb.slug}`,
      heading: "There are more where this came from",
      blurb: "Every framework on this site as one document, free, plus the brief. One email address, no card, unsubscribe in one click.",
    })}
  </div>
  ${rail}
  </div>
</div></section>`;

  /* Structured Q&A, mirroring this page's own headings.

     What was here before named every question "<title>: known limitation 1",
     "2", "3". That matches no query a person types and no question an
     assistant asks, while the answers underneath were the most uniquely
     sourced writing on the page -- a strong asset with placeholder labels on
     it. It was also the wrong type: "Where it breaks" renders as a visible
     <ul> of limitations, and marking a list up as a FAQ with invented
     question text is not what FAQPage is for.

     So the questions now mirror the two H2s the page actually shows, and each
     answer is the content visible under that heading -- which is the rule
     this markup is supposed to follow. A page missing a section contributes
     no question for it, and a page with neither ships no FAQPage at all
     rather than an empty one. */
  const modes = (pb.failureModes || []).map((f) => plainLinks(copy(f)));
  const faqs = [
    /* The headline finding, which is the thing an assistant is actually
       looking for and the one number worth quoting off this page. It is the
       definition block at the top, verbatim, so the answer is visible copy
       rather than a second version of it that can drift.

       The question is title-prefixed rather than phrased "What is <title>?"
       because seventeen of the seventy titles are clauses or gerunds -- "The
       behaviour gap", "Refinancing a Dubai mortgage", "Proving the source of
       crypto funds" -- and "What is refinancing a Dubai mortgage?" is the
       kind of sentence that gets written once and read seventy times. One
       form that is grammatical everywhere beats a better form that is wrong
       on a quarter of the library. */
    pb.summary && {
      "@type": "Question",
      /* The question a person actually types, where the page declares one.
         "Net rental yield in Dubai: what is the short answer?" matches a
         reader who already knows the term; "What is the real net rental yield
         on a Dubai apartment?" matches the one who does not, and it is the
         shape an assistant forms before it answers. The head terms on these
         subjects belong to portals with a decade of authority -- the
         question-shaped queries are open, because the competing pages explain
         what a term means and never compute it.

         Declared per page rather than generated, because a question is
         editorial: it has to be one this page's own finding answers, and the
         suite checks exactly that. Pages without one fall back to the
         title-prefixed form, which is grammatical everywhere. */
      name: pb.question ? copy(pb.question) : `${copy(pb.title)}: what is the short answer?`,
      acceptedAnswer: { "@type": "Answer", text: copy(pb.summary) },
    },
    pb.whenToUse && {
      "@type": "Question",
      name: `${copy(pb.title)}: when should you use it?`,
      acceptedAnswer: { "@type": "Answer", text: copy(pb.whenToUse) },
    },
    modes.length && {
      "@type": "Question",
      name: `${copy(pb.title)}: where does it break?`,
      acceptedAnswer: { "@type": "Answer", text: modes.join(" ") },
    },
    /* Questions a page declares for itself, beyond the three above.

       The three generated questions come off fields every page has, so they
       cover the page's headline finding and nothing else. A long page answers
       more than one question, and a section buried two thirds of the way down
       is invisible to anything reading only the first screen -- which is what
       an assistant extracting an answer does. So a page may name the further
       questions it answers.

       The answer is not written here. It has to be a sentence already visible
       in the body, copied verbatim, and the suite fails the page if it is
       not: the markup can then only ever repeat what a reader is shown, which
       is the rule the block above follows and the reason this cannot become a
       place to put keywords. It also means the page is edited rather than the
       schema when the answer changes, because editing the schema alone breaks
       the build. */
    ...(pb.faqs || []).map((f) => ({
      "@type": "Question",
      name: copy(f.q),
      acceptedAnswer: { "@type": "Answer", text: copy(f.a) },
    })),
  ].filter(Boolean);

  /* The limitations again, individually, under a type that is true of them.
     The FAQ answer above carries them as one block because that is how the
     section reads; this carries them as what they are, so each one can be
     lifted on its own without the others. */
  const breaksList = modes.length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${copy(pb.title)}: where it breaks`,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: modes.length,
          itemListElement: modes.map((text, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: text,
          })),
        },
      ]
    : [];

  return {
    // seoTitle, where a playbook has one, is written for the query the page
    // already ranks on; the H1 and every card keep the library title.
    title: pageTitle(copy(pb.seoTitle || pb.title), site.name),
    description: copy(pb.summary),
    path: `/playbooks/${pb.slug}/`,
    crumb: copy(pb.title),
    ogType: "article",
    body,
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: copy(pb.title),
        description: copy(pb.summary),
        // pb.reviewed is the printed form, "27 August 2026". schema.org wants a
        // Date, and Google discards anything else, so it ships as ISO or not at
        // all. playbooktest fails on a reviewed date that will not parse.
        ...(isoDate(pb.reviewed) ? { dateModified: isoDate(pb.reviewed) } : {}),
        image: `${site.origin}/og.png`,
        author: { "@type": "Person", name: site.author.name },
        publisher: PUBLISHER(site),
        mainEntityOfPage: `${site.origin}/playbooks/${pb.slug}/`,
      },
      ...(faqs.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs }] : []),
      ...breaksList,
    ],
  };
}

/* ============================ DATA ============================ */

const GROUPS = [
  ["rate", "Rates and inflation", "Treasury yields, the real yield, the market's inflation expectation, the US mortgage rate and CPI."],
  ["commodity", "Commodities", "Spot and reference prices."],
  ["fx", "Currencies", "Rates per one US dollar, plus the Federal Reserve's broad dollar index."],
  ["crypto", "Crypto", "Last traded price on a public exchange."],
  ["property", "Property", "Listed property proxies and published indices."],
];

export function dataPage({ site, market, status }) {
  const tables = GROUPS.map(([key, label, note]) => {
    const rows = (market.quotes || []).filter((q) => q.category === key).sort((a, b) => a.order - b.order);
    if (!rows.length) return "";
    return `<h2 style="font-size:1.8rem;margin:52px 0 6px">${esc(label)}</h2>
    <p style="font-size:13px;color:var(--muted);margin:0 0 16px">${esc(note)}</p>
    <div class="table-scroll"><table class="tbl">
      <thead><tr><th>Measure</th><th class="n">Level</th><th class="n">Change</th><th>As of</th><th>Source</th></tr></thead>
      <tbody>${rows
        .map(
          (q) => `<tr data-sym="${esc(q.symbol)}"${q.stale ? ' style="opacity:.55"' : ""}>
        <td>${esc(q.label)}${q.stale ? ' <span class="badge">last good</span>' : ""}<span class="livedot" data-live-dot hidden title="Refreshing live in your browser"></span></td>
        <td class="n" data-live-v>${q.unit === "%" ? fmt(q.value, 2) + "%" : fmt(q.value, q.value < 10 ? 4 : 2)}</td>
        <td class="n ${dir(q.changePct)}" data-live-c>${q.changePct === null || q.changePct === undefined ? "n/a" : pct(q.changePct)}</td>
        <td class="note" data-live-t>${esc(gst(q.asOf))} GST</td>
        <td><a href="${esc(q.sourceUrl)}" rel="noopener nofollow">${esc(q.source)}</a></td>
      </tr>`
        )
        .join("")}</tbody>
    </table></div>`;
  }).join("");

  const runs = (status.runs || []).slice(0, 6);
  const body = `<section class="band"><div class="wrap">
  <div class="section-head">
    <p class="eyebrow">Refreshed daily, automatically</p>
    <h1>Market data</h1>
    <p>These figures are indicative and may be delayed. Each row names its own source and its own timestamp, because a number without a provenance is not a number, it is a claim.</p>
    <p style="font-size:13.5px">Gold, silver, Bitcoin and Ethereum carry a <span class="livedot" style="position:relative;top:-1px"></span> and refresh in your browser about once a minute, straight from the provider named in the row. Everything else is rebuilt twice a day, because at source it changes daily, weekly or monthly and a faster clock on this page would not make it any newer.</p>
    <p style="font-size:13.5px">These are today's levels. Twelve years of most of them, and what each one does to the price of a property, is in <a href="/chartbook/">the Chartbook</a>. What the institutions behind them actually published, unrewritten, is on <a href="/wire/">the Wire</a>, and what any of it meant on the day is in <a href="/brief/">the Brief</a>. For Dubai residential prices across the last full cycle, the official DLD series is on <a href="/dubai-price-index/">the price index</a>.</p>
  </div>

  ${tables || '<p style="color:var(--muted)">The first data pull runs tonight.</p>'}

  <h2 style="font-size:1.8rem;margin:64px 0 6px">Automation status</h2>
  <p style="font-size:13px;color:var(--muted);margin:0 0 16px">The daily pipeline publishes its own health here. If a source fails, the previous value is kept and flagged rather than blanked.</p>
  <div class="table-scroll"><table class="tbl">
    <thead><tr><th>Job</th><th>Result</th><th>Detail</th><th>Ran at</th></tr></thead>
    <tbody>${
      runs.length
        ? runs
            .map(
              (r) => {
                // fetch-wire wrote `result`/`at` where everything else writes
                // `status`/`ranAt`. Fixed at the source, but entries already
                // in the file outlive the fix, so both are read here.
                const status = r.status ?? r.result ?? "";
                const ranAt = r.ranAt ?? r.at;
                return `<tr><td>${esc(r.job)}</td><td class="${status === "ok" ? "up" : status === "failed" ? "dn" : "flat"}">${esc(status)}</td><td class="note">${esc(r.detail || "")}</td><td class="note">${esc(gst(ranAt))} GST</td></tr>`;
              }
            )
            .join("")
        : '<tr><td colspan="4" class="note">No runs recorded yet.</td></tr>'
    }</tbody>
  </table></div>
  <p style="font-size:12px;color:var(--muted);margin-top:34px;max-width:var(--prose)">${esc(site.attribution)} ${esc(site.disclaimer)}</p>
</div></section>`;
  return { title: pageTitle("Market data, with named sources", site.name), description: "Live market figures for equities, rates, commodities, currencies, crypto and property. Every row names its source and its timestamp.", path: "/data/", body };
}

/* ============================ STATIC ============================ */

export function staticPage({ site, title, description, path, eyebrow, heading, bodyMd, extra = "" }) {
  const body = `<section class="band"><div class="wrap">
  <p class="eyebrow">${esc(eyebrow)}</p>
  <h1 style="font-size:clamp(2.2rem,5vw,3.4rem);max-width:20ch">${esc(heading)}</h1>
  <div class="article" style="margin-top:30px">${md(bodyMd)}</div>
  ${extra}
</div></section>`;
  return { title, description, path, body };
}

export function notFound({ site }) {
  const body = `<section class="band band--ink" style="min-height:52vh"><div class="wrap">
  <p class="eyebrow">404</p>
  <h1 style="font-size:clamp(2.4rem,6vw,4rem)">That page is not in the Playbook.</h1>
  <p style="color:#c4c4c4;max-width:48ch;margin-top:20px">The link may be old, or the framework may have moved. The library index is the fastest way back.</p>
  <div class="btn-row" style="margin-top:26px">
    <a class="btn btn--solid" href="/playbooks/">Browse the library</a>
    <a class="btn btn--ghost" href="/">Home</a>
  </div>
</div></section>`;
  return { title: pageTitle("Not found", site.name), description: "Page not found.", path: "/404.html", body };
}

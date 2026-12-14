#!/usr/bin/env python3
"""Builds articles/*.html from src/*.html fragments (JSON front matter + body)."""
import json, re, html, os, glob

ROOT = os.path.dirname(os.path.abspath(__file__))
SLUGS = {}

def esc(s): return html.escape(s, quote=True)

def chart(c):
    t = c["type"]; out = ['<figure class="chart">']
    if c.get("title"): out.append('<h3>%s</h3>' % c["title"])
    if t == "hbar":
        mx = c.get("max") or max(r[1] for r in c["rows"])
        out.append('<div class="hb" role="img" aria-label="%s">' % esc(c["aria"]))
        for label, val, shown, cls in c["rows"]:
            out.append('<div class="hb-row"><span class="hb-l">%s</span><span class="hb-t"><i class="%s" style="width:%.1f%%"></i></span><span class="hb-v">%s</span></div>' % (label, cls, 100.0 * val / mx, shown))
        out.append('</div>')
    elif t == "range":
        lo0, hi0 = c["min"], c["max"]
        out.append('<div class="hb" role="img" aria-label="%s">' % esc(c["aria"]))
        for label, lo, hi, shown, cls in c["rows"]:
            out.append('<div class="hb-row"><span class="hb-l">%s</span><span class="hb-t"><i class="%s" style="left:%.1f%%;width:%.1f%%"></i></span><span class="hb-v">%s</span></div>' % (label, cls, 100.0 * (lo - lo0) / (hi0 - lo0), max(1.5, 100.0 * (hi - lo) / (hi0 - lo0)), shown))
        out.append('</div>')
    elif t == "timeline":
        out.append('<ol class="tl" aria-label="%s">' % esc(c["aria"]))
        for head, text, on in c["rows"]:
            out.append('<li%s><b>%s</b><span>%s</span></li>' % (' class="on"' if on else '', head, text))
        out.append('</ol>')
    elif t == "stats":
        out.append('<div class="stats">')
        for big, text in c["rows"]:
            out.append('<div><b>%s</b><span>%s</span></div>' % (big, text))
        out.append('</div>')
    out.append('<figcaption>%s</figcaption></figure>' % c["caption"])
    return "".join(out)

N = [0]
def cta(headline, sub, button, go="quotes"):
    N[0] += 1
    return ('<aside class="cta"><div><h2 class="cta-h">%s</h2><p>%s</p></div>'
            '<form class="cta-form" data-go="%s" novalidate><label for="cz%d">Your ZIP code</label>'
            '<div class="cta-row"><input id="cz%d" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="e.g. 60614">'
            '<button type="submit">%s</button></div><p class="err" hidden>Enter a 5-digit ZIP code, or leave it blank.</p>'
            '<p class="cta-note">About a minute. No typing until the last step, and you see who will contact you before you share a number.</p></form></aside>'
            ) % (headline, sub, go, N[0], N[0], button)

BASE = "https://asstdsrv.github.io/heaters/"   # the one place the site address lives; change it when the domain moves, then run this script
PUBLISHED = "2026-12-14"; MODIFIED = "2026-12-14"; MODIFIED_TEXT = "December 14, 2026"
ORG = {"@type": "Organization", "name": "heate.rs", "url": BASE}
ROBOTS = '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=IBM+Plex+Mono:wght@500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">'
ATOP = '<header class="atop"><a class="mark" href="../index.html">heate<b>.</b>rs</a><nav class="anav" aria-label="Site"><a href="index.html">All guides</a><a href="../index.html#check">Home Check</a></nav><a class="abtn" href="../index.html#quotes">Get quotes</a></header>'
AFOOT = '<footer class="afoot"><nav aria-label="All guides"><h2>All water heater guides</h2><ul>{allguides}</ul><p><a href="index.html">Guides home</a> · <a href="../index.html#check">Free Home Check</a> · <a href="../index.html#quotes">Get quotes</a> · <a href="../index.html#emergency">Leaking right now?</a></p></nav><p>heate.rs connects homeowners with independent licensed installers and does not install anything itself. These guides are general information drawn from the public sources listed on each page, not a substitute for an inspection by a licensed plumber. Images are 3D renders of a sample heater, not photographs.</p></footer>'

def social(kind, title, desc, url, img, alt, w, h):
    return "\n".join([ROBOTS, '<link rel="canonical" href="%s">' % url,
        '<meta property="og:type" content="%s">' % kind, '<meta property="og:site_name" content="heate.rs">',
        '<meta property="og:title" content="%s">' % esc(title), '<meta property="og:description" content="%s">' % esc(desc),
        '<meta property="og:url" content="%s">' % url, '<meta property="og:image" content="%s">' % img,
        '<meta property="og:image:width" content="%d">' % w, '<meta property="og:image:height" content="%d">' % h,
        '<meta property="og:image:alt" content="%s">' % esc(alt), '<meta name="twitter:card" content="summary_large_image">'])

def crumbs(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(items)]}

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{social}
<meta property="article:published_time" content="{published}">
<meta property="article:modified_time" content="{modified}">
{fonts}
<link rel="stylesheet" href="article.css">
<script type="application/ld+json">{ld}</script>
</head>
<body class="article-page">
{atop}
<main>
<article class="art">
<p class="crumb"><a href="../index.html">Home</a> / <a href="index.html">Guides</a> / {crumb}</p>
<h1>{h1}</h1>
<p class="dek">{dek}</p>
<p class="by"><span>By heate.rs</span><span>Updated <time datetime="{modified}">{modified_text}</time></span><span>{mins} min read</span><span><a href="#sources">{nsrc} sources cited</a></span></p>
<p class="qa"><b>Quick answer</b> {answer}</p>
<figure><img src="img/{hero}" alt="{heroalt}" width="{hw}" height="{hh}" fetchpriority="high"><figcaption>{herocap}</figcaption></figure>
<section class="take"><h2>Key takeaways</h2><ul>{takeaways}</ul></section>
{cta_top}
{body}
<section class="faq"><h2>Questions people ask</h2>{faqs}</section>
{cta_end}
<section class="src" id="sources"><h2>Sources</h2><ul>{sources}</ul></section>
<section><h2>Keep reading</h2><div class="rel">{related}</div></section>
</article>
</main>
{afoot}
<div class="stick"><a href="../index.html#check">Check my home</a><a class="go" href="../index.html#quotes">Get quotes</a></div>
<script src="article.js"></script>
</body>
</html>
"""

HUB = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{social}
{fonts}
<link rel="stylesheet" href="article.css">
<script type="application/ld+json">{ld}</script>
</head>
<body class="article-page">
{atop}
<main>
<article class="art hub">
<p class="crumb"><a href="../index.html">Home</a> / Guides</p>
<h1>Water heater guides: when to replace, what it costs and how to choose</h1>
<p class="dek">Ten plain-English guides built on insurer, Department of Energy, CDC and manufacturer data. Start with the first if you only read one.</p>
<ol class="glist">{cards}</ol>
{cta}
</article>
</main>
{afoot}
<div class="stick"><a href="../index.html#check">Check my home</a><a class="go" href="../index.html#quotes">Get quotes</a></div>
<script src="article.js"></script>
</body>
</html>
"""

def words(s):
    return len(re.findall(r"[A-Za-z0-9$%°'’\-]+", re.sub(r"<[^>]+>", " ", s)))

def build():
    from PIL import Image
    A = os.path.join(ROOT, "articles")
    metas = []
    for path in sorted(glob.glob(os.path.join(ROOT, "src", "*.html"))):
        raw = open(path, encoding="utf-8").read()
        m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->", raw, re.S)
        meta = json.loads(m.group(1)); meta["body"] = raw[m.end():]
        metas.append(meta); SLUGS[meta["key"]] = meta
    metas.sort(key=lambda x: x["num"])
    allguides = "".join('<li><a href="%s.html">%s</a></li>' % (x["slug"], x["h1"]) for x in metas)
    afoot = AFOOT.format(allguides=allguides)
    report = []
    for meta in metas:
        N[0] = 0
        url = BASE + "articles/" + meta["slug"] + ".html"
        body = meta["body"]
        for cid, c in meta.get("charts", {}).items():
            assert "<!--chart:%s-->" % cid in body, (meta["key"], cid)
            body = body.replace("<!--chart:%s-->" % cid, chart(c))
        assert "<!--chart:" not in body, meta["key"]
        body = re.sub(r"<img (?![^>]*loading=)", '<img loading="lazy" decoding="async" ', body)
        c1 = meta["cta"]; c2 = meta.get("cta2", c1); c0 = meta.get("cta0", ["Is yours on borrowed time?", "Enter a ZIP and see where your heater stands in ten seconds.", "Check my heater now", "check"])
        cta_top = cta(*c0)
        body = body.replace("<!--cta-->", cta(*c2))
        cta_end = cta(*c1)
        faqs = "".join("<h3>%s</h3><p>%s</p>" % (q, a) for q, a in meta["faqs"])
        take = "".join("<li>%s</li>" % t for t in meta["takeaways"])
        srcs = "".join('<li><a href="%s">%s</a></li>' % (u, l) for l, u in meta["sources"])
        rel = "".join('<a href="%s.html">%s</a>' % (SLUGS[k]["slug"], SLUGS[k]["h1"]) for k in meta["related"])
        text_for_count = " ".join([meta["h1"], meta["dek"], meta["answer"], take, body, faqs])
        wc = words(text_for_count)
        hw, hh = Image.open(os.path.join(A, "img", meta["hero"][0])).size
        img = BASE + "articles/img/" + meta["hero"][0]
        short = meta["seo_title"].replace(" | heate.rs", "")
        ld = json.dumps([
            {"@context": "https://schema.org", "@type": "Article", "headline": meta["h1"], "description": meta["desc"], "image": [img],
             "datePublished": PUBLISHED, "dateModified": MODIFIED, "author": ORG, "publisher": ORG, "mainEntityOfPage": url,
             "inLanguage": "en-US", "wordCount": wc, "citation": [u for l, u in meta["sources"]]},
            crumbs([("Home", BASE), ("Guides", BASE + "articles/"), (short, url)]),
            {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"<[^>]+>", "", a)}} for q, a in meta["faqs"]]}
        ], ensure_ascii=False)
        page = PAGE.format(title=esc(meta["seo_title"]), desc=esc(meta["desc"]), ld=ld, h1=meta["h1"], dek=meta["dek"], crumb=short, answer=meta["answer"],
                           social=social("article", short, meta["desc"], url, img, meta["hero"][1], hw, hh), fonts=FONTS, atop=ATOP, afoot=afoot,
                           published=PUBLISHED, modified=MODIFIED, modified_text=MODIFIED_TEXT, nsrc=len(meta["sources"]),
                           mins=max(1, round(wc / 230)), hero=meta["hero"][0], heroalt=esc(meta["hero"][1]), herocap=meta["hero"][2], hw=hw, hh=hh,
                           takeaways=take, cta_top=cta_top, body=body, faqs=faqs, cta_end=cta_end, sources=srcs, related=rel)
        open(os.path.join(A, meta["slug"] + ".html"), "w", encoding="utf-8").write(page)
        imgs = re.findall(r'src="img/([^"]+)"', page)
        for i in imgs: assert os.path.exists(os.path.join(A, "img", i)), (meta["key"], i)
        report.append((meta["num"], meta["key"], wc, len(imgs), len(meta.get("charts", {})), len(page) // 1024))

    # guides hub
    N[0] = 0
    hub_url = BASE + "articles/"
    hub_title = "Water Heater Guides: Replacement, Costs and Safety | heate.rs"
    hub_desc = "Ten plain-English water heater guides: how long they last, repair or replace, tank vs. tankless vs. heat pump, sizing, safety, hard water and the 2029 rules."
    cards = []
    for i, x in enumerate(metas):
        w, h = Image.open(os.path.join(A, "img", x["hero"][0])).size
        cards.append('<li><a class="gcard" href="%s.html"><img src="img/%s" alt="%s" width="%d" height="%d"%s><span class="gtxt"><span class="n">%02d</span><b>%s</b><span>%s</span></span></a></li>'
                     % (x["slug"], x["hero"][0], esc(x["hero"][1]), w, h, "" if i < 2 else ' loading="lazy" decoding="async"', x["num"], x["h1"], x["desc"]))
    w0, h0 = Image.open(os.path.join(A, "img", "new-vs-year-14.jpg")).size
    hub_ld = json.dumps([
        {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Water heater guides", "description": hub_desc, "url": hub_url, "publisher": ORG,
         "mainEntity": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": x["num"], "name": x["h1"], "url": BASE + "articles/" + x["slug"] + ".html"} for x in metas]}},
        crumbs([("Home", BASE), ("Guides", hub_url)])], ensure_ascii=False)
    open(os.path.join(A, "index.html"), "w", encoding="utf-8").write(HUB.format(
        title=esc(hub_title), desc=esc(hub_desc), ld=hub_ld, fonts=FONTS, atop=ATOP, afoot=afoot, cards="".join(cards),
        social=social("website", "Water heater guides", hub_desc, hub_url, BASE + "articles/img/new-vs-year-14.jpg", "A new water heater next to the same model after fourteen years", w0, h0),
        cta=cta("Skip the reading. Check your own heater.", "Enter a ZIP and see where your heater stands in ten seconds.", "Check my heater now", "check")))

    # sitemap + robots (robots.txt only takes effect when the site sits at the root of its domain)
    urls = [BASE, hub_url] + [BASE + "articles/" + x["slug"] + ".html" for x in metas]
    open(os.path.join(ROOT, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join("<url><loc>%s</loc><lastmod>%s</lastmod></url>\n" % (u, MODIFIED) for u in urls) + "</urlset>\n")
    open(os.path.join(ROOT, "robots.txt"), "w").write("User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n" % BASE)

    # home page: this script owns the two marked blocks in index.html
    home = os.path.join(ROOT, "index.html")
    if os.path.exists(home):
        s = open(home, encoding="utf-8").read()
        if "<!--seo:start-->" in s:
            hd = "Check how much life your water heater has left. Enter a ZIP for a free Home Check, see what age does to a tank in 3D, and get a local replacement price."
            hld = json.dumps([{"@context": "https://schema.org", "@type": "WebSite", "name": "heate.rs", "url": BASE}, dict({"@context": "https://schema.org"}, **ORG)])
            block = '<meta name="description" content="%s">\n%s\n<script type="application/ld+json">%s</script>' % (
                esc(hd), social("website", "heate.rs: check your water heater and see your local price", hd, BASE, BASE + "articles/img/new-vs-year-14.jpg", "A new water heater next to the same model after fourteen years", w0, h0), hld)
            s = re.sub(r"<!--seo:start-->.*?<!--seo:end-->", lambda m: "<!--seo:start-->\n" + block + "\n<!--seo:end-->", s, flags=re.S)
            glist = "".join('<li><a href="articles/%s.html">%s</a></li>' % (x["slug"], x["h1"]) for x in metas)
            gblock = '<p style="margin-top:12px"><b>Water heater guides</b> · <a href="articles/index.html">See all ten</a></p>\n<ul>%s</ul>' % glist
            s = re.sub(r"<!--guides:start-->.*?<!--guides:end-->", lambda m: "<!--guides:start-->\n" + gblock + "\n<!--guides:end-->", s, flags=re.S)
            open(home, "w", encoding="utf-8").write(s)
    for r in report: print("reason %02d %-10s words=%d images=%d charts=%d size=%dKB" % r)
    return report

if __name__ == "__main__":
    build()

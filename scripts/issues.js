// Each clipping keeps the excerpt, paragraph breaks and inline links from the original issue.
export const issues = [
  {
    slug: "fourth-floor",
    style: "fourth",
    title: ["4층", "The Fourth Floor"],
    alt: ["딸기라떼가 놓인 4층 건물, 꼭대기 층의 실험실을 가로지르는 레이저.", "A giant pink strawberry latte outside a four-storey building. A thin laser zigzags across the top floor."],
    prev: "books",
    next: "paper-boat",
    pieces: [
      {
        id: "latte", post: "224151247766", title: ["딸기라떼 한 잔", "One strawberry latte"],
        ko: `<p>어제 나는 파스쿠치에서 당충전을 위한 딸기라떼를 주문하였는데 같은 건물의 4층에서는 인류의 운명을 바꿀지도 모를 <a href="research.html">연구</a>가 진행되고 있었다. 각설.</p>`,
        en: `<p>Yesterday I ordered a strawberry latte at Pascucci for the sugar rush. On the fourth floor of the same building, <a href="research.html">research</a> was underway that might change the fate of humanity.</p><p>Anyway.</p>`
      },
      {
        id: "dawn", post: "224404335340", title: ["새벽 5시 41분", "5:41 a.m."], badge: "scrap typewriter",
        ko: `<p>새벽에 쓰는 글이 감상적이지 않을 수도 있을까?<br>새벽 다섯시 사십일분인 지금 펜을 들고 글을 쓰려고 하는 사람이 있다면 그가 할 법한 말은 너무나 뻔하다.</p><p>다만 나의 경우에는 지금 논문을 적고 있다는 것이 다르다. <a href="dawn.html">사실 적고 있지 않다.</a> 하루 중 적는 시간은 극히 일부이고, 대부분의 시간은 머릿속에서 다투는 생각들을 관망한다. 마치 제삼자인 것처럼. 그렇게 한다. 마치 남 일인 것처럼. 그렇게 한다. 왜 그렇게 하냐고? 원래 그렇게 하는 것이다.</p>`,
        en: `<p>Can you write at dawn without getting sentimental?<br>At five forty-one in the morning, which is what time it is now, it’s pretty obvious what anyone picking up a pen is going to say.</p><p>The only difference in my case is that I’m writing a paper. <a href="dawn.html">Actually, I’m not.</a> I spend very little of the day writing it. Mostly I sit back and watch the thoughts in my head fight it out. As if I were a third party. That’s what I do. As if it were somebody else’s problem. That’s what I do. Why do I do it? That’s how it’s done.</p>`
      },
      {
        id: "portfolio", post: "223999786177", title: ["중독의 포트폴리오", "A portfolio of addictions"], badge: "cut pc",
        ko: `<p>우리는 내가 <a href="about.html">중독된 것들의 포트폴리오</a>를 모으고 다듬어 '자아실현'이나 '성장'이라는 거창한 이름을 붙이기도 참 좋아합니다.</p>`,
        en: `<p>We do love to put together a <a href="about.html">portfolio of our addictions</a>, fine-tune it, and give it a grand name like “self-actualization” or “growth.”</p>`
      },
      {
        id: "collage", post: "224417407559", title: ["오리고 붙이기", "Cut and paste"], badge: "scrap shears",
        ko: `<p>글을 쓴다는 것은 무에서 유를 창조하는 작업이 아니다. 그것은 오히려 여기저기서 골동품이나 스크랩된 잡지 같은 것들을 줏어와서 꿰메는 <a href="collage.html">콜라주 작업</a>과 더 비슷하다.</p>`,
        en: `<p>Writing doesn’t mean conjuring something out of thin air. It’s more like <a href="collage.html">making a collage</a>, picking up antiques and magazine clippings here and there and stitching them together.</p>`
      },
      {
        id: "borges", post: "224151247766", title: ["다시 보르헤스", "Borges, again"], badge: "scrap reader-cat",
        ko: `<p>내가 좋아하는 것들은 어떤 방식으로든 <a href="mirror.html">보르헤스</a>의 이름과 맞닿아 있었다.</p>`,
        en: `<p>One way or another, everything I liked had something to do with <a href="mirror.html">Borges</a>.</p>`
      },
    ]
  },
  {
    slug: "paper-boat",
    style: "boat",
    title: ["종이배", "A Paper Boat"],
    alt: ["분홍색 압정으로 벽에 붙인 종이배 아래로 그린 파란 바다.", "A pink thumbtack pins a folded paper boat to a wall above a sea scribbled in blue crayon."],
    prev: "fourth-floor",
    next: "sea",
    pieces: [
      {
        id: "boat", post: "223980380564", title: ["압정 하나", "A thumbtack"],
        ko: `<p>위의 종이배는 내가 만든 작품이다. 나중에 보니까 왜인지는 몰라도 누군가가 저 종이배를 벽에다 압정으로 붙여 놓았길래, 그 아래 다시 <a href="sea.html">바다를 덧그려</a> 주었다. <a href="guestbook.html">공동작업</a>은 언제나 즐겁다.</p>`,
        en: `<p>The paper boat up there is my work. Later I noticed someone had, for some reason, thumbtacked the boat to the wall. So I <a href="sea.html">drew in the sea</a> underneath.</p><p>It’s always fun <a href="guestbook.html">working with other people</a>.</p>`
      },
      {
        id: "seeing", post: "224232537490", title: ["아는 만큼 보인다고?", "The more you know"], badge: "scrap wings",
        ko: `<p>아는 만큼 보인다고? 아는 사람은 보기 싫어도 <a href="secret.html">그것만 보인다</a>.</p>`,
        en: `<p>“The more you know, the more you see”?<br>Once you know, that’s <a href="secret.html">all you can see</a>, whether you like it or not.</p>`
      },
      {
        id: "thoughts", post: "223981873310", title: ["늦여름 버킷리스트", "A late-summer bucket list"], badge: "cut envelope",
        ko: `<p><a href="mail.html?letter=bin">자유롭게 방치된 생각들</a>은 내가 굳이 의식적으로 에너지를 소비하지 않더라도, 자기들끼리 모이고 합쳐지고 분리되고 섞이고 서로 영향을 미치고 사라지기도 또 생성되기도 합니다. 그 생동감. 나는 그 생동감을 사랑합니다. 가둬놓지 않는 한 생각들은 살아 있는 것입니다.</p>`,
        en: `<p><a href="mail.html?letter=bin">Left to their own devices,</a> thoughts get together, merge, split up, mingle, rub off on one another, disappear and come into being, all without my having to make a conscious effort.</p><p>All that life. I love all that life. Thoughts are alive as long as you don’t lock them up.</p>`
      },
      {
        id: "shadowbox", post: "224263154002", title: ["쉐도우복싱", "Shadowboxing"], badge: "scrap finger",
        ko: `<p>머릿속에 관객을 그린다. 상상속의 독자와 쉐도우복싱을 한다. 그것이 예술이다. 그것이 예술가다. 예술에 대한 섣부른 정의가 예술이다.</p>`,
        en: `<p>I picture an audience. I shadowbox with an imaginary reader. That’s art. That’s an artist. A premature definition of art is art.</p>`
      },
      {
        id: "joke", post: "224070120051", title: ["오직 하나의 좋은 농담", "One good joke"], badge: "cut book",
        ko: `<p>그러니 내가 글을 쓰는 이유 혹은 목적에 관하여 누군가 묻는다면, 저는 오직 하나의 아주 좋은 농담을 생각해내기 위해 아주 긴 시간과 노력을 바치고 싶다고 답할 것입니다. 오직 하나면 충분합니다. 더도 말고 덜도 말고 오직 하나면 충분합니다. 그것이 내가 글을 쓰는 이유입니다.</p>`,
        en: `<p>So if anyone asks me why I write, or what I write for, I’ll tell them I’d like to put an awful lot of time and effort into coming up with one very good joke.</p><p>One will do. No more, no less. One will do. That’s why I write.</p>`
      },
      {
        id: "laugh", post: "224070120051", title: ["피식하는 순간", "A little laugh"], badge: "scrap fan",
        ko: `<p>나는 좋은 음악을 듣다보면 피식합니다. 좋은 글을 읽다 보면 피식합니다. 그런 우스운 순간들이 쌓여 <a href="about.html">지금의 내가 있습니다</a>. 그런 제가 원하는 것은 마음껏 농담할 수 있는 사회입니다.</p>`,
        en: `<p>Good music gets a little laugh out of me. Good writing gets a little laugh out of me. Add up all those funny little moments and <a href="about.html">you get me</a>.</p><p>What I’d like, then, is a society where we can joke to our hearts’ content.</p>`
      },
    ]
  },
  {
    slug: "helsinki",
    style: "helsinki",
    title: ["헬싱키", "Helsinki"],
    alt: ["트램 전선이 얽힌 헬싱키의 조용한 바닷가와 지하의 헤비메탈 공연장.", "Tram wires over the quiet pink waterfront in daylight. Beneath the pavement a crowd packs a tiny metal show."],
    prev: "sea",
    next: "music",
    pieces: [
      {
        id: "finland", post: "223965788664", title: ["매일 밤 헤비메탈", "Heavy metal every night"],
        ko: `<p>핀란드에서 조용한 길거리를 걸으며, 나는 핀란드에 살고 싶다는 말을 줄곧 꺼내곤 했던 누군가를 떠올렸다. 그냥 떠올리기만 했다. 담배를 많이 피웠다. 매일 <a href="music.html">헤비메탈 공연</a>을 보았다.</p>`,
        en: `<p>Walking down a quiet street in Finland, I thought of someone who used to say all the time that they wanted to live in Finland.</p><p>I just thought of them, that’s all.<br>I smoked a lot.<br>I went to a <a href="music.html">heavy metal show</a> every night.</p>`
      },
      {
        id: "perilla", post: "224263154002", title: ["깻잎 한 장 차이", "A perilla leaf apart"], badge: "cut lp",
        ko: `<p>내 생각에 가장 멋진 록/힙합 음악은 다름아닌 씬에서 가장 병신같은 음악이다. 천재와 바보가 깻잎 한 장 차이이듯 가장 멋진 음악과 가장 병신같은 음악은 한 끗 차이다.</p>`,
        en: `<p>I think the coolest rock and hip-hop out there is the dumbest shit in the scene. Genius and idiocy are a perilla leaf apart. The gap between the coolest music and the dumbest shit is about that thin.</p>`
      },
      {
        id: "doner", post: "224123518731", title: ["되너 케밥", "Döner kebab"], badge: "cut icebox",
        ko: `<p>나는 일관적으로, <a href="fridge.html">되너 케밥</a>과 같은 종류의 패스트푸드가 추구해야 할 것은 되려 밸런스의 완전한 붕괴에 가깝다는 주장을 해온 바가 있다. 우리는 값싸고 자극적이고 폭력적인 혀 끝에 닿는 쾌감을 위해 그런 것들을 찾는 것이지, 적어도 그런 소비에 있어서 대단한 미식을 하려고 하지는 않기 때문이다.</p>`,
        en: `<p>I’ve long maintained that what fast food like <a href="fridge.html">döner kebab</a> ought to aspire to is something close to the total collapse of balance. What we’re after is that cheap, intense, violent hit of pleasure on the tip of the tongue. Nobody’s going there for fine dining.</p>`
      },
      {
        id: "airport", post: "224264381749", title: ["공항에서", "Airports"], badge: "cut world",
        ko: `<p>나는 어느 공항에 가든 <a href="links.html">특이해 보이는 곳</a>에는 한번쯤 들어가 보고는 한다(출입이 허가된 곳에 한해)</p>`,
        en: `<p>Whatever airport I’m in, if <a href="links.html">a place looks a little odd</a>, I make a point of going in at least once (provided I’m allowed in).</p>`
      },
      {
        id: "seasons", post: "224343508636", title: ["담배가 없는 계절", "Revisiting the seasons"], badge: "scrap sail",
        ko: `<p>담배가 없는 봄이란 이런 것이었구나. 담배가 없는 여름이란 이런 것이었구나(revisiting the seasons).</p>`,
        en: `<p>So this is what spring is like without cigarettes. So this is what summer is like without cigarettes (revisiting the seasons).</p>`
      },
    ]
  },
];


export const pathToPiece = (issue, piece) => `${issue.slug}/${piece.id}.html`;

const number = i => String(i + 1).padStart(2, "0");
const link = (href, name) => `<a href="${href}" data-keep-lang>${name}</a>`;

export function writingIndex(label) {
  return issues.map((issue, i) => `<li>
          <a class="print" href="${issue.slug}.html" data-keep-lang><img src="assets/${issue.style}-small.webp" width="480" height="320" alt="">${number(i)}. ${label(...issue.title)}</a>
          ${issue.pieces.map(piece => link(pathToPiece(issue, piece), label(...piece.title))).join("\n          ")}
        </li>`).join("\n        ");
}

export function* printIssues({ entries, postPath, esc, label }) {
  const covers = issues.map((issue, i) => `<a href="${issue.slug}.html" data-keep-lang aria-label="${esc(issue.title[1])}" data-hint="${esc(issue.title[0])}">${number(i)}</a>`);
  const nav = (title, back) => `<nav class="path" aria-label="Location">
      ${link("index.html", label("홈", "Home"))} » ${link("writing.html", "Stay Tune")} » ${back ? link(back, title) : title}
      <a class="language" href="?lang=ko" hidden>한국어</a>
    </nav>`;
  const coverExtras = {
    fourth: {
      receipt: `<div class="receipt">${link("secret.html", label("비밀 메뉴", "Secret menu"))} ${link("research.html", label("4층으로 ↑", "Go up to 4F ↑"))}</div>`,
      caption: "Pascucci",
      heading: label("주문 내역", "Order slip"),
      end: link("paper-boat.html", label("종이배 →", "A Paper Boat →"))
    },
    boat: {
      caption: "Hamburger Bahnhof, Berlin",
      heading: label("항해 일지", "Ship’s log"),
      detour: link("sea.html", label("직접 바다 그리기", "Draw your own sea")),
      end: link("helsinki.html", label("헬싱키 →", "Helsinki →"))
    },
    helsinki: {
      caption: "Helsinki, Finland",
      heading: label("공연 순서", "Set list"),
      detour: link("music.html", label("지하 공연장 ↓", "Downstairs ↓")),
      end: link("music.html", label("베이스 치러 가기 →", "Play the bass →"))
    }
  };

  function sheet(issue, piece, contents) {
    const file = piece ? pathToPiece(issue, piece) : issue.slug + ".html";
    const title = (piece ? piece.title[1] + " · " : "") + issue.title[1];
    return [file, `<!doctype html>
<!-- Generated by node scripts/print.js from scripts/issues.js. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${piece ? '\n  <base href="../">' : ""}
  <title>${esc(title)} · Stay Tune · Junhyung Cho</title>
  <link rel="icon" href="assets/mosaic/text.gif">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="pages.css">
  <link rel="stylesheet" href="stay-tune.css">
  <script src="reading.js"></script>${piece ? "" : '\n  <script src="issue.js" defer></script>'}
  <script src="language.js" defer></script>${piece ? "" : '\n  <script src="common.js" defer></script>'}
</head>
<body class="inside issue ${issue.style} ${piece ? "leaf" : "cover"}">
  <div class="sheet">
    ${nav(label(...issue.title), piece && issue.slug + ".html")}
    ${contents}
  </div>
</body>
</html>
`];
  }

  for (const [i, issue] of issues.entries()) {
    const { style, pieces, slug } = issue;
    const extra = coverExtras[style];
    const art = small => `<img src="assets/${style}${small ? "-small" : ""}.webp" width="${small ? 480 : 1536}" height="${small ? 320 : 1024}" alt="${esc(issue.alt[1])}" data-alt-ko="${esc(issue.alt[0])}">`;
    const items = pieces.map((piece, n) => `<li><a href="${pathToPiece(issue, piece)}" data-passage="${piece.id}" data-keep-lang><b>${number(n)}</b> ${label(...piece.title)}</a></li>`);
    yield sheet(issue, null, `<main>
      <nav class="issue-nav" aria-label="Stay Tune">
        ${link("writing.html", "Stay Tune")}
        ${covers.map((a, j) => j === i ? a.replace("<a ", '<a aria-current="page" ') : a).join("\n        ")}
      </nav>
      <h1>${label(...issue.title)}</h1>${extra.receipt ? "\n      " + extra.receipt : ""}
      <div class="issue-spread">
        <figure>
          ${link(pathToPiece(issue, pieces[0]), art(false))}
          <figcaption>${extra.caption} · ${label("AI 삽화", "AI illustration")}${extra.detour ? "<br>[ " + extra.detour + " ]" : ""}</figcaption>
        </figure>
        <nav class="issue-list" aria-labelledby="list-title">
          <h2 id="list-title">${extra.heading}</h2>
          <ol>
            ${items.join("\n            ")}
          </ol>
        </nav>
      </div>
      <p class="endnote">${link("writing.html", label("글 선집", "Contents"))} · ${extra.end}</p>
    </main>
    <nav class="ring" aria-label="Junhyung’s site tour">
      <a href="${issue.prev}.html" rel="prev">« Prev</a>
      <a href="index.html">Home</a>
      <a href="map.html">Site Map</a>
      <a href="map.html" data-random hidden>Random</a>
      <a href="${issue.next}.html" rel="next">Next »</a>
    </nav>`);

    for (const [n, piece] of pieces.entries()) {
      const post = entries.get(piece.post);
      const original = "https://blog.naver.com/algo7112/" + post.id;
      const neighbor = delta => {
        const target = pieces[n + delta];
        if (!target) return link(slug + ".html", label("표지", "Cover"));
        const name = label(...target.title);
        return link(pathToPiece(issue, target), delta < 0 ? "«&nbsp;" + name : name + "&nbsp;»");
      };
      const picture = piece.badge ? `<i class="${piece.badge}" aria-hidden="true"></i>` : art(true);
      yield sheet(issue, piece, `<main>
      <article class="passage">
        <header>
          <small>№ ${number(i)}.${number(n)}</small>
          <h1>${label(...piece.title)}</h1>
        </header>
        <div class="words">
          <a class="vignette" href="${slug}.html" data-keep-lang aria-label="Back to the cover" data-hint="표지로">${picture}</a>
          <blockquote cite="${original}" lang="ko" data-reading="ko">${piece.ko}</blockquote>
          <blockquote cite="${original}" lang="en" data-reading="en">${piece.en}</blockquote>
        </div>
        <footer>
          <time datetime="${post.date}">${post.date.replaceAll("-", ".")}</time>
          ${link(postPath(post), label(post.title, post.titleEn))}
          <a href="${original}" hreflang="ko">${label("네이버 원문 ↗", "Naver ↗")}</a>
        </footer>
      </article>
    </main>
    <nav class="turns" aria-label="Stay Tune">
      ${neighbor(-1)}
      <span>${n + 1} / ${pieces.length}</span>
      ${neighbor(1)}
    </nav>`);
    }
  }
}

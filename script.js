const CONFIG = {
  name: "Mopy",
  status: "Open to work",
  headline: ["Build it.", "Break it.", "Ship it."],
  roles: ["UI designer", "Luau scripter", "QA tester and lead", "game balancer", "team lead"],
  lead: "I’m a Roblox developer who can design the interface, script the system and then test it until it holds. One person, the whole loop.",
  cta: "Hire me",
  orbit: ["UI", "Scripts", "QA", "Lead"],
  marquee1: ["UI design", "Luau scripting", "QA testing", "Exploit hunting", "Game balancing", "Team leading"],
  marquee2: ["Roblox Studio", "Rojo", "VS Code", "GitHub", "Notion", "Trello", "Discord"],

  about: {
    title: "One dev, four hats.",
    text: "I started on Roblox and kept following the bugs. That took me from testing into scripting, then into UI and leading teams. I know how a game is made and how it breaks."
  },

  stats: [
    { n: 2, s: "+", l: "years on Roblox" },
    { n: 6500, s: "+", l: "bugs reported" },
    { n: 11, s: "+", l: "games tested" },
    { n: 30, s: "+", l: "person teams led" }
  ],

  facts: [
    {
      f: "Luau is typed",
      b: "Roblox’s language, Luau, started as Lua and added type checking. I use type annotations so mistakes show up before a playtest does."
    },
    {
      f: "Reproduce it 3 times",
      b: "My rule before filing a bug: make it happen three times and write the exact steps. Developers fix what they can reproduce."
    },
    {
      f: "Good UI hides",
      b: "If a player notices the interface, something is wrong. I design menus so people never have to think about them."
    }
  ],

  disciplines: [
    {
      i: "🎨",
      t: "UI design",
      d: "Menus, HUDs and shops that read at a glance on phone, console and PC.",
      tags: ["Layouts", "Animations", "Mobile first"],
      url: "/work/ui-design/"
    },
    {
      i: "⌨️",
      t: "Scripting",
      d: "Clean Luau for systems that other scripters can pick up and extend.",
      tags: ["Luau", "Modules", "Rojo"],
      url: "/work/scripting/"
    },
    {
      i: "🐞",
      t: "QA testing",
      d: "Regression passes, exploit checks and clear reports with clips.",
      tags: ["Regression", "Exploits", "Reports"],
      url: "/work/qa-testing/"
    },
    {
      i: "🧭",
      t: "Leading",
      d: "Running test teams, planning builds and keeping releases calm.",
      tags: ["Planning", "Training", "Sign-off"],
      url: "/work/team-leading/"
    }
  ],

  tools: ["Roblox Studio", "Rojo", "VS Code", "Notion", "Trello", "Discord", "GitHub", "Playtests"],

  games: [
    {
      title: "Your Game Title",
      link: "https://www.roblox.com/games/0000000/",
      visits: "0M",
      ccu: "0",
      desc: "Replace this with what you did: for example UI, scripting, testing, or leading the team.",
      role: ["UI", "Scripting", "QA"]
    },
    {
      title: "Another Game",
      link: "https://www.roblox.com/games/0000000/",
      visits: "0M",
      ccu: "0",
      desc: "Add as many games as you like. Copy one line and edit it.",
      role: ["QA", "Leading"]
    }
  ],

  contact: {
    title: "Got a game to build?",
    text: "Open to UI, scripting and QA roles. Replies come fast.",
    links: [
      { n: "Email", v: "contact@mopy.cc", u: "mailto:mohaimenpygerian@gmail.com" },
      { n: "GitHub", v: "mopy-dev", u: "https://github.com/mopy-dev" },
      { n: "Portfolio", v: "mopy.netlify.app", u: "https://mopy.netlify.app" },
      { n: "Discord", v: "mopy_ugc", u: "https://discord.com/channels/@me/1391076749760270499" }
    ]
  },

  code: "local Players = game:GetService(\"Players\")\n\n-- test it, then break it\nlocal function onJoin(player: Player)\n\tprint(player.Name .. \" joined. 0 bugs (so far)\")\nend\n\nPlayers.PlayerAdded:Connect(onJoin)"
};

const $ = id => document.getElementById(id);
const C = CONFIG;
const H = (el, html) => el.innerHTML = html;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');


$('status').textContent = C.status;
$('lead').textContent = C.lead;
$('cta1').textContent = C.cta;

H($('nav'),
  [['about', 'About'], ['skills', 'Skills'], ['games', 'Games'], ['contact', 'Contact']]
    .map(a => `<a href="#${a[0]}">${a[1]}</a>`)
    .join('')
);

let i = 0;
H($('h1'),
  C.headline
    .map(line =>
      line
        .split(' ')
        .map(word => `<span style="animation-delay:${.14 * i++}s">${word}</span>`)
        .join(' ')
    )
    .join('<br>')
);

H($('orbit'), C.orbit.map((o, j) => `<span class="o${j + 1}">${o}</span>`).join(''));

const mq = a => [...a, ...a, ...a, ...a].map(t => `<span>${t} ✦</span>`).join('');
H($('mq1'), mq(C.marquee1));
H($('mq2'), mq(C.marquee2));

$('aboutT').textContent = C.about.title;
$('aboutP').textContent = C.about.text;

H($('stats'),
  C.stats
    .map(s => `<div class="stat"><b data-n="${s.n}" data-s="${s.s}">0</b><span>${s.l}</span></div>`)
    .join('')
);

H($('facts'),
  C.facts
    .map((f, j) => `
      <button class="flip rv" style="transition-delay:${j * .15}s" aria-label="Flip card: ${f.f}">
        <div>
          <p class="f"><small>Tap to flip</small>${f.f}</p>
          <p class="b">${f.b}</p>
        </div>
      </button>`)
    .join('')
);

H($('disc'),
  C.disciplines
    .map(d => `
      <article class="tilt">
        <span class="ico">${d.i}</span>
        <h3>${d.t}</h3>
        <p>${d.d}</p>
        <div class="tags">${d.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <a class="discipline-link" href="${d.url}">View ${d.t.toLowerCase()} projects <span aria-hidden="true">→</span></a>
      </article>`)
    .join('')
);

H($('tools'), C.tools.map(t => `<span>${t}</span>`).join(''));

H($('glist'),
  C.games
    .map((g, j) => `
      <article class="game rv" style="transition-delay:${j * .1}s">
        <button class="gh" aria-expanded="false" aria-controls="g${j}">
          <h3>${g.title}</h3>
          <div class="gs"><b>${g.visits}</b>visits</div>
          <div class="gs"><b>${g.ccu}</b>peak CCU</div>
          <span class="plus" aria-hidden="true">+</span>
        </button>
        <div class="gb" id="g${j}">
          <div>
            <div class="in2">
              <h4>What I did</h4>
              <p>${g.desc}</p>
              <div class="tags" style="margin:0 0 16px">
                ${(g.role || []).map(r => `<span style="border-color:#2447FF;color:#2447FF">${r}</span>`).join('')}
              </div>
              <a class="play" href="${g.link}" target="_blank" rel="noopener">Play on Roblox</a>
            </div>
          </div>
        </div>
      </article>`)
    .join('')
);

document.querySelectorAll('.gh').forEach(btn => {
  btn.onclick = () => {
    const game = btn.parentElement;
    const open = game.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  };
});

document.querySelectorAll('.flip').forEach(btn => {
  btn.onclick = () => btn.classList.toggle('on');
});

$('ctaT').textContent = C.contact.title;
$('ctaP').textContent = C.contact.text;

H($('clinks'),
  C.contact.links
    .map(l => `<a href="${l.u}" target="_blank" rel="noopener">${l.n}<small>${l.v}</small></a>`)
    .join('')
);

$('foot').textContent = `© ${new Date().getFullYear()} ${C.name}. Built, broken, fixed, shipped.`;


const R = $('role');
let ri = 0;
let ci = 0;
let del = false;

(function typeRole() {
  const word = C.roles[ri];
  ci += del ? -1 : 1;
  R.textContent = word.slice(0, ci);

  let ms = del ? 35 : 80;

  if (!del && ci == word.length) {
    del = true;
    ms = 1400;
  } else if (del && ci == 0) {
    del = false;
    ri = (ri + 1) % C.roles.length;
    ms = 300;
  }

  setTimeout(typeRole, ms);
})();


const highlight = s =>
  esc(s).replace(
    /(--[^\n]*)|(&quot;|"[^"]*")|\b(local|function|end|then)\b|\b(\d+)\b/g,
    (m, comment, string, keyword, number) =>
      comment ? `<span class="c">${comment}</span>`
      : string ? `<span class="s">${string}</span>`
      : keyword ? `<span class="k">${keyword}</span>`
      : `<span class="n">${number}</span>`
  );

const P = $('code');
let pi = 0;

(function typeCode() {
  P.innerHTML = highlight(C.code.slice(0, pi)) + '▍';
  pi++;

  if (pi > C.code.length + 30) pi = 0;

  setTimeout(typeCode, pi > C.code.length ? 60 : 45);
})();


const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    el.classList.add('in');

    el.querySelectorAll('[data-n]').forEach(b => {
      const n = +b.dataset.n;
      const t0 = performance.now();

      (function count(t) {
        const k = Math.min((t - t0) / 1600, 1);
        b.textContent = Math.round(n * (1 - Math.pow(1 - k, 4))) + b.dataset.s;
        k < 1 && requestAnimationFrame(count);
      })(t0);
    });

    io.unobserve(el);
  });
}, { threshold: .2 });

document.querySelectorAll('.rv').forEach(el => io.observe(el));

addEventListener('scroll', () => {
  const d = document.documentElement;
  $('prog').style.width = scrollY / (d.scrollHeight - innerHeight) * 100 + '%';
}, { passive: true });


let squashed = 0;
const hero = document.querySelector('.hero');
const score = $('score');
const updateScore = () => score.textContent = `Bugs squashed: ${squashed}`;
updateScore();

function boom(x, y) {
  for (let k = 0; k < 10; k++) {
    const s = document.createElement('i');
    s.className = 'spark';
    s.style.cssText = `left:${x}px;top:${y}px;background:${k % 2 ? '#FFD60A' : '#2447FF'};--x:${Math.cos(k) * 70}px;--y:${Math.sin(k) * 70}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  }
}

function spawn() {
  if (document.hidden || hero.querySelectorAll('.bug').length > 4) return;

  const bug = document.createElement('div');
  bug.className = 'bug';
  bug.textContent = '🐞';
  bug.setAttribute('role', 'button');
  bug.setAttribute('aria-label', 'Squash bug');

  const y = Math.random() * 80 + 8;
  const fromLeft = Math.random() < .5;

  bug.style.top = y + '%';
  bug.style.left = fromLeft ? '-5%' : '105%';
  hero.appendChild(bug);

  const anim = bug.animate(
    [
      { left: fromLeft ? '-5%' : '105%', top: y + '%' },
      { left: fromLeft ? '105%' : '-5%', top: (y + Math.random() * 30 - 15) + '%' }
    ],
    { duration: 7000 + Math.random() * 5000, easing: 'ease-in-out' }
  );

  anim.onfinish = () => bug.remove();

  bug.onclick = e => {
    if (bug.classList.contains('dead')) return;

    bug.classList.add('dead');
    squashed++;
    updateScore();
    boom(e.clientX, e.clientY);
    setTimeout(() => bug.remove(), 400);
  };
}

setInterval(spawn, 1700);
spawn();


const stage = $('stage');
const avatar = $('av');

stage.onmousemove = e => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;
  avatar.style.transform = `translate(${x * 26}px,${y * 20}px) rotate(${x * 8}deg)`;
};

stage.onmouseleave = () => avatar.style.transform = '';

document.querySelectorAll('.tilt').forEach(card => {
  card.onmousemove = e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;

    card.style.transform = `perspective(700px) rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg) translateY(-6px)`;
    card.style.setProperty('--mx', x * 100 + '%');
    card.style.setProperty('--my', y * 100 + '%');
  };

  card.onmouseleave = () => card.style.transform = '';
});

document.querySelectorAll('.mag').forEach(btn => {
  btn.onmousemove = e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
  };

  btn.onmouseleave = () => btn.style.transform = '';
});

const cursor = $('cur');
let lastSpark = 0;

addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursor.classList.toggle('big', !!e.target.closest('a,button,.bug,.tilt,.stat'));

  const now = performance.now();
  const canTrail =
    now - lastSpark > 70 &&
    matchMedia('(pointer:fine)').matches &&
    !matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (canTrail) {
    lastSpark = now;

    const s = document.createElement('i');
    s.className = 'spark';
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:#FFD60A;--x:${Math.random() * 30 - 15}px;--y:${Math.random() * 40 + 10}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  }
});

// =====================================================
// PART 1: THE DATA (islands, quests, stories)
// boss: true  = a bigger challenge at the end of an island
// A quest can have: code box, quiz, and/or puzzle.
// =====================================================
const courses = [
  {
    id: "web",
    title: "Web Island",
    icon: "🌐",
    description: "Start with the basics, then build your own website.",
    lessons: [
      // ---------- Warm-up: only tapping, no typing ----------
      {
        id: "k-computer",
        title: "Meet the computer",
        story: "Hi, friend! I am Bit. I am a robot, and robots love computers. Let’s find out what a computer is!",
        explain: `
          <p>A computer is a smart machine. It follows <b>steps</b> that people give it.</p>
          <p>Phones, tablets and game consoles are computers too! 📱🎮</p>
          <p>A computer cannot think alone. It needs <b>people</b> to tell it what to do.</p>`,
        quiz: [
          { q: "Which one is a computer?", options: ["🪨 A rock", "📱 A phone", "🍎 An apple"], answer: 1 },
          { q: "Who tells a computer what to do?", options: ["👧 People", "🌙 The moon", "🐟 A fish"], answer: 0 }
        ]
      },
      {
        id: "k-steps",
        title: "Bit’s morning",
        story: "Oh no! I forgot how to brush my teeth. Can you help me put the steps in the right order?",
        explain: `
          <p>A computer needs steps in the <b>right order</b>.</p>
          <p>A list of steps is called an <b>algorithm</b>. Say it like this: AL-go-rith-um. 🎤</p>
          <p>You use algorithms every day: brushing teeth, making a sandwich, getting dressed!</p>`,
        puzzle: {
          prompt: "How does Bit brush his teeth?",
          steps: ["🪥 Put toothpaste on the brush", "😁 Brush all your teeth", "🚰 Rinse your mouth", "🧼 Put the brush away"]
        }
      },
      {
        id: "k-bug",
        title: "Catch the bug",
        story: "Oh no! A little bug is hiding in my code. Bugs make programs go wrong. Let’s catch it!",
        explain: `
          <p>A <b>bug</b> is a mistake in a program. 🐛</p>
          <p>Finding and fixing a bug is called <b>debugging</b>.</p>
          <p>Even the best coders make bugs! That is okay. We just fix them.</p>`,
        quiz: [
          { q: "What is a bug in a program?", options: ["🐛 A mistake", "🪰 A real insect in the phone", "🎮 A game level"], answer: 0 },
          { q: "Is it okay to make mistakes when you code?", options: ["👍 Yes, we fix them!", "👎 No, never", "🤫 Only experts can"], answer: 0 }
        ]
      },
      {
        id: "k-safe",
        title: "The safe castle",
        story: "I built a castle to keep my secrets safe. You can learn the castle rules too!",
        explain: `
          <p>On the internet, keep your <b>secrets</b> safe:</p>
          <ul>
            <li>Never share your password. 🔑</li>
            <li>Do not tell strangers your address or your school. 🏠</li>
            <li>If something feels strange, tell a person you trust. 🤝</li>
          </ul>`,
        quiz: [
          { q: "Who can know your password?", options: ["📢 Everybody", "🔒 Only you", "👤 A stranger online"], answer: 1 },
          { q: "A stranger online asks where you live. What do you do?", options: ["🏠 Tell them", "🤝 Say nothing and tell a person you trust", "📸 Send a photo"], answer: 1 }
        ]
      },

      // ---------- The web: HTML, CSS, JavaScript ----------
      {
        id: "how-the-web-works",
        title: "The dark lighthouse",
        story: "Bit’s ship just landed on Web Island, but the lighthouse is dark. To turn it on, you must understand how messages travel on the web.",
        explain: `
          <p>When you open a website, your <b>browser</b> (Chrome, Firefox...) asks a
          <b>server</b> (a computer far away) for the page.</p>
          <p>Think of a restaurant: you are the guest, the browser is the waiter,
          and the server is the kitchen. You order, the waiter brings the food.</p>
          <p>The server sends back 3 things: <b>HTML</b> (structure),
          <b>CSS</b> (looks), <b>JavaScript</b> (actions).</p>`,
        code: `<h1>My first page</h1>\n<p>The browser reads this and shows it!</p>`,
        quiz: [
          { q: "What is a browser?", options: ["A kitchen", "A program that shows websites", "A cable"], answer: 1 },
          { q: "Which computer sends you the website?", options: ["The server", "The mouse", "The printer"], answer: 0 }
        ]
      },
      {
        id: "html-basics",
        title: "The torn map",
        story: "A pirate tore the island map into pieces! Rebuild it with HTML tags, the building blocks of every page.",
        explain: `
          <p>HTML uses <b>tags</b>. A tag is a word in angle brackets, like <code>&lt;p&gt;</code>.</p>
          <p>Most tags have an opening and a closing part:
          <code>&lt;p&gt;Hello&lt;/p&gt;</code></p>
          <p>Common tags: <code>h1</code> = big heading, <code>p</code> = text,
          <code>a</code> = link, <code>img</code> = image, <code>ul</code> and <code>li</code> = list.</p>
          <p><b>Try it:</b> change the text in the box and press Run.</p>`,
        code: `<h1>About me</h1>\n<p>My name is ... and I want to work in IT.</p>\n<ul>\n  <li>I like coding</li>\n  <li>I am learning HTML</li>\n</ul>\n<a href="#">A link</a>`,
        quiz: [
          { q: "Which tag makes a big heading?", options: ["<h1>", "<p>", "<li>"], answer: 0 },
          { q: "Which tag makes a link?", options: ["<img>", "<a>", "<ul>"], answer: 1 }
        ]
      },
      {
        id: "css-basics",
        title: "The gray village",
        story: "The village is gray and sad. Bring back the colors with CSS, and the villagers will cheer!",
        explain: `
          <p>CSS changes how HTML looks: colors, size, space.</p>
          <p>A CSS rule has a <b>selector</b> (what to change) and
          <b>properties</b> (how to change it):</p>
          <pre>h1 {\n  color: blue;\n  font-size: 40px;\n}</pre>
          <p><b>Try it:</b> change <code>blue</code> to <code>red</code> and press Run.</p>`,
        code: `<style>\n  h1 { color: blue; font-size: 40px; }\n  p  { background: yellow; padding: 10px; }\n</style>\n\n<h1>Hello CSS</h1>\n<p>I can change colors!</p>`,
        quiz: [
          { q: "What does CSS do?", options: ["Changes the look", "Stores data", "Runs the server"], answer: 0 },
          { q: "Which property changes text color?", options: ["size", "color", "padding"], answer: 1 }
        ]
      },
      {
        id: "js-basics",
        title: "The sleepy door",
        story: "A magic door will not open. It needs to react when you click. Teach it with JavaScript!",
        explain: `
          <p>JavaScript makes a page <b>do things</b>: react to clicks, calculate, change text.</p>
          <p>A <b>variable</b> is a box with a name that stores a value:
          <code>let name = "Anna";</code></p>
          <p>A <b>function</b> is a small program you can use again and again.</p>
          <p><b>Try it:</b> press the button in the result, then change the message.</p>`,
        code: `<button onclick="sayHello()">Click me</button>\n<p id="text">Nothing yet...</p>\n\n<script>\n  // A function: runs when the button is clicked\n  function sayHello() {\n    let message = "Hello, I am learning JavaScript!";\n    document.getElementById("text").textContent = message;\n  }\n</script>`,
        quiz: [
          { q: "What is a variable?", options: ["A box that stores a value", "A type of cable", "A website"], answer: 0 },
          { q: "What does JavaScript do?", options: ["Makes the page do things", "Prints paper", "Cleans the PC"], answer: 0 }
        ]
      },
      {
        id: "web-boss",
        title: "Boss: the Bug Monster",
        boss: true,
        story: "The Bug Monster blocks the bridge! Defeat it by fixing its bug and answering 4 questions. You can do it!",
        explain: `
          <p>The monster ate a closing tag. Look at the code below: the heading
          is opened with <code>&lt;h1&gt;</code> but not closed correctly.</p>
          <p><b>Try it:</b> fix the bug (the closing tag is <code>&lt;/h1&gt;</code>) and press Run.
          Then answer the questions.</p>`,
        code: `<h1>My page<h1>\n<p>Bit says: find the bug!</p>`,
        quiz: [
          { q: "Which language is the structure of a page?", options: ["HTML", "CSS", "JavaScript"], answer: 0 },
          { q: "Which language is the look of a page?", options: ["HTML", "CSS", "JavaScript"], answer: 1 },
          { q: "Which language makes a page react to clicks?", options: ["HTML", "CSS", "JavaScript"], answer: 2 },
          { q: "What does a server do?", options: ["Sends the website to your browser", "Prints the page", "Colors the text"], answer: 0 }
        ]
      }
    ]
  },

  // These islands are "soon". Later you add "lessons: [...]" and remove "soon".
  { id: "net",   title: "Network Island",  icon: "📡", description: "IP, DNS, Wi-Fi, troubleshooting.", soon: true },
  { id: "py",    title: "Python Jungle",   icon: "🐍", description: "Your first real programming language.", soon: true },
  { id: "db",    title: "Data Cave",       icon: "🗄️", description: "How data is stored and found.", soon: true },
  { id: "sec",   title: "Secret Fortress", icon: "🔐", description: "Protect systems and people.", soon: true },
  { id: "cloud", title: "Cloud Kingdom",   icon: "☁️", description: "Servers, Linux, Docker.", soon: true },
  { id: "git",   title: "Git Harbor",      icon: "🔧", description: "Save and share your code.", soon: true }
];

// Which island does a quest belong to?
function courseOf(id) {
  return courses.find(c => (c.lessons || []).some(l => l.id === id));
}

// =====================================================
// PART 2: THE HERO (Bit) drawn as a small picture
// =====================================================
function bit(size) {
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" style="flex:none">
    <g stroke-width="4" stroke-linecap="round" style="stroke:var(--line)">
      <line x1="50" y1="26" x2="50" y2="15"/>
      <circle cx="50" cy="11" r="6" style="fill:var(--pink)"/>
      <rect x="16" y="26" width="68" height="54" rx="20" style="fill:var(--blue)"/>
      <circle cx="37" cy="50" r="7" fill="#fff"/>
      <circle cx="63" cy="50" r="7" fill="#fff"/>
    </g>
    <circle cx="38" cy="51" r="3" fill="#1d2766"/>
    <circle cx="64" cy="51" r="3" fill="#1d2766"/>
    <path d="M42 65 Q50 72 58 65" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="26" cy="62" r="5" style="fill:var(--pink)" opacity="0.85"/>
    <circle cx="74" cy="62" r="5" style="fill:var(--pink)" opacity="0.85"/>
  </svg>`;
}

// Makes < and > safe to show as text
function esc(t) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Bit reads text out loud (uses the voice that is built into the device)
function canSpeak() { return "speechSynthesis" in window; }
function speak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.95;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// =====================================================
// PART 3: SAVE GAME (XP, level, streak, badges)
// Saved on this device. With an account it is also saved online.
// =====================================================
const LEVELS = ["Newbie", "Explorer", "Coder", "Builder", "Hacker", "Engineer", "Wizard"];

const WARMUP_IDS = ["k-computer", "k-steps", "k-bug", "k-safe"];

const BADGES = [
  { id: "first",   icon: "🌱", name: "First quest",     test: s => s.done.length >= 1 },
  { id: "perfect", icon: "🎯", name: "Perfect quest",   test: s => s.perfect >= 1 },
  { id: "streak3", icon: "🔥", name: "3-day streak",    test: s => s.streak >= 3 },
  { id: "lv3",     icon: "⭐", name: "Level 3",         test: s => levelOf(s.xp) >= 2 },
  { id: "play",    icon: "🎈", name: "Warm-up cleared", test: s => WARMUP_IDS.every(id => s.done.includes(id)) },
  { id: "web",     icon: "🏝️", name: "Island cleared",
    test: s => courses.find(c => c.id === "web").lessons.every(l => s.done.includes(l.id)) }
];

function getSave() {
  const empty = { mode: "pro", done: [], xp: 0, streak: 0, last: "", badges: [], perfect: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem("save"));
    if (saved) {
      const s = Object.assign(empty, saved);
      s.mode = "pro";   // there is only one mode now (old "kids" saves are moved over)
      return s;
    }
  } catch (e) {}
  return empty;
}
function putSave(s) {
  try { localStorage.setItem("save", JSON.stringify(s)); } catch (e) {}
}
function levelOf(xp) { return Math.floor(xp / 100); }
function levelName(lv) { return LEVELS[Math.min(lv, LEVELS.length - 1)]; }

// A quest is open if it is the first one of its island, or the quest before it is done
function isUnlocked(id, s) {
  const c = courseOf(id);
  if (!c) return false;
  const i = c.lessons.findIndex(l => l.id === id);
  return i === 0 || s.done.includes(c.lessons[i - 1].id);
}

// Called when a quest is solved: gives XP, streak, badges
function completeQuest(lesson, perfect) {
  const s = getSave();
  const firstTime = !s.done.includes(lesson.id);
  const levelBefore = levelOf(s.xp);
  let gained = 0;

  if (firstTime) {
    s.done.push(lesson.id);
    gained = 50 + (lesson.boss ? 50 : 0) + (perfect ? 20 : 0);
    if (perfect) s.perfect++;
    s.xp += gained;
  }

  // Streak: playing on days in a row
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (s.last !== today) {
    s.streak = (s.last === yesterday) ? s.streak + 1 : 1;
    s.last = today;
  }

  // New badges?
  const newBadges = [];
  BADGES.forEach(b => {
    if (!s.badges.includes(b.id) && b.test(s)) {
      s.badges.push(b.id);
      newBadges.push(b);
    }
  });

  putSave(s);
  updateProgress();
  // If you are logged in, save to your account too (syncUp lives in auth.js)
  if (typeof syncUp === "function") syncUp();
  return { s, firstTime, gained, newBadges, leveledUp: levelOf(s.xp) > levelBefore };
}

function updateProgress() {
  const s = getSave();
  document.getElementById("progress").textContent =
    "⭐ Lv " + (levelOf(s.xp) + 1) + " · " + s.xp + " XP";
}

// =====================================================
// PART 3B: PROFILE (nickname + avatar, saved ONLY on this device)
// =====================================================
const AVATARS = ["bit", "🦊", "🐼", "🐙", "🦄", "🐯", "🚀", "🎮", "🌟"];

function getProfile() {
  const p = { name: "", avatar: "bit" };
  try {
    const saved = JSON.parse(localStorage.getItem("itl-profile"));
    if (saved) {
      if (typeof saved.name === "string") p.name = saved.name.slice(0, 20);
      if (AVATARS.includes(saved.avatar)) p.avatar = saved.avatar;
    }
  } catch (e) {}
  return p;
}
function putProfile(p) {
  try { localStorage.setItem("itl-profile", JSON.stringify(p)); } catch (e) {}
}

// The avatar as a picture: Bit, or an emoji in a round frame
function avatarHtml(avatar, size) {
  if (avatar === "bit") return bit(size);
  return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.55)}px" aria-hidden="true">${avatar}</span>`;
}

// =====================================================
// PART 4: PRIVACY, PROFILE, HOME
// =====================================================
const app = document.getElementById("app");

// Delete everything on this device
function deleteLocalData() {
  try {
    localStorage.removeItem("save");
    localStorage.removeItem("itl-age");
    localStorage.removeItem("itl-profile");
  } catch (e) {}
  if (typeof clearAuthStorage === "function") clearAuthStorage();
  updateProgress();
  location.hash = "#home";
  route();
}

// Privacy information page
function showParents() {
  app.innerHTML = `
    <a class="back" href="#home">← Back</a>
    <h1>Privacy and parents</h1>
    <div class="card plain">
      <p>IT Learning is made for learning, not for collecting data.</p>
      <ul>
        <li><b>Without an account:</b> nothing is collected. Your progress, nickname and avatar are saved only on this device.</li>
        <li><b>With an account (optional):</b> only for people who are old enough. It stores an email address and your learning progress, so you can continue on several devices. You can delete the account at any time in “My account”.</li>
        <li>No ads, no in-app purchases and no tracking.</li>
        <li>No links to other websites inside the lessons.</li>
        <li>Bit can read lessons out loud with the voice that is built into your device.</li>
      </ul>
      <p>You can delete all progress on this device at any time. An account is deleted in “My account”.</p>
      <button id="reset">Delete all progress on this device</button>
    </div>`;
  document.getElementById("reset").onclick = () => {
    if (confirm("Delete all progress on this device?")) deleteLocalData();
  };
}

// Profile page: nickname, avatar, stats, account, settings
function showProfile() {
  const s = getSave();
  const p = getProfile();
  const lv = levelOf(s.xp);
  const loggedIn = typeof currentUser !== "undefined" && currentUser;
  let chosen = p.avatar;

  const picker = AVATARS.map(a =>
    `<button type="button" class="pick-av ${a === chosen ? "sel" : ""}" data-a="${a}" aria-label="Avatar ${a === "bit" ? "Bit" : a}">${a === "bit" ? bit(40) : a}</button>`
  ).join("");

  const accountBlock = loggedIn
    ? `<p>You are logged in as <b>${esc(currentUser.email || "your account")}</b>. Your progress is saved online.</p>
       <a class="btn-main" href="#account">Open my account</a>`
    : `<p>You are using the app as a guest. Your progress stays on this device. Create a free account to use it on all your devices.</p>
       <a class="btn-main" href="#signup">Create an account</a>
       <a class="btn-ghost" href="#login">Log in</a>`;

  app.innerHTML = `
    <a class="back" href="#home">← Back to the map</a>
    <h1>Your profile</h1>

    <div class="card plain profile-card">
      <div class="profile-top">
        <div id="avprev">${avatarHtml(chosen, 84)}</div>
        <div>
          <h2 id="nameprev">${p.name ? esc(p.name) : "Explorer"}</h2>
          <p class="sub">Level ${lv + 1} · ${levelName(lv)}</p>
        </div>
      </div>

      <label for="pname">Nickname</label>
      <input type="text" id="pname" maxlength="20" value="${esc(p.name)}" placeholder="For example: Sunny" autocomplete="off" />
      <p class="fieldhint">Please do not use your real full name. It stays on this device.</p>

      <label>Avatar</label>
      <div class="picker">${picker}</div>

      <button type="button" id="psave" class="btn-main">Save profile</button>
      <p id="pmsg" class="hintmsg" role="alert"></p>
    </div>

    <h2>Your stats</h2>
    <div class="pstats">
      <div class="stat"><b>${s.xp}</b><span>XP</span></div>
      <div class="stat"><b>🔥 ${s.streak}</b><span>Day streak</span></div>
      <div class="stat"><b>${s.done.length}</b><span>Quests done</span></div>
      <div class="stat"><b>${s.badges.length}/${BADGES.length}</b><span>Badges</span></div>
    </div>

    <h2>Account</h2>
    <div class="card plain profile-card">${accountBlock}</div>

    <h2>Settings</h2>
    <div class="card plain profile-card">
      <a class="btn-ghost" href="#parents">Privacy information</a>
      <button type="button" id="pdel" class="btn-danger">Delete all progress on this device</button>
    </div>`;

  const nameBox = document.getElementById("pname");
  nameBox.oninput = () => {
    document.getElementById("nameprev").textContent = nameBox.value.trim() || "Explorer";
  };

  document.querySelectorAll(".pick-av").forEach(btn => {
    btn.onclick = () => {
      chosen = btn.dataset.a;
      document.querySelectorAll(".pick-av").forEach(b => b.classList.toggle("sel", b === btn));
      document.getElementById("avprev").innerHTML = avatarHtml(chosen, 84);
    };
  });

  document.getElementById("psave").onclick = () => {
    putProfile({ name: nameBox.value.trim().slice(0, 20), avatar: chosen });
    const msg = document.getElementById("pmsg");
    msg.textContent = "Saved!";
    msg.className = "hintmsg ok";
  };

  document.getElementById("pdel").onclick = () => {
    if (confirm("Delete all progress and your profile on this device?")) deleteLocalData();
  };
}

// The big picture on top: sky, sun, clouds, sea, island, lighthouse, boat, Bit
function scene() {
  const robot = bit(92).replace("<svg ", '<svg x="272" y="78" ');
  return `<svg class="scene-svg" viewBox="0 0 640 300" role="img" aria-label="Bit on Code Island">
    <rect class="sk" width="640" height="300"/>
    <circle class="ink fp" cx="548" cy="72" r="34"/>
    <path class="ink fc" d="M70 100 q-24 0 -24 -20 q0 -20 24 -20 q8 -24 36 -24 q30 0 36 24 q26 0 26 20 q0 20 -26 20 z"/>
    <path class="ink fc" d="M330 70 q-20 0 -20 -16 q0 -16 20 -16 q6 -20 30 -20 q24 0 30 20 q20 0 20 16 q0 16 -20 16 z"/>
    <rect class="ink fb" x="-4" y="214" width="648" height="90"/>
    <path d="M30 245 q20 -12 40 0 t40 0 M470 262 q20 -12 40 0 t40 0 M250 272 q20 -12 40 0 t40 0"
          fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path class="ink fl" d="M110 232 Q190 150 320 150 Q450 150 530 232 Z"/>
    <path class="ink" style="stroke-width:9" fill="none" d="M214 170 Q222 140 220 104"/>
    <circle class="ink fg" cx="220" cy="98" r="20"/>
    <circle class="ink fg" cx="198" cy="114" r="16"/>
    <circle class="ink fg" cx="244" cy="114" r="16"/>
    <path class="ink fc" d="M404 160 L416 98 L444 98 L456 160 Z"/>
    <path class="ink fp" d="M410 128 L450 128 L453 144 L407 144 Z"/>
    <rect class="ink fb" x="412" y="80" width="40" height="18" rx="4"/>
    <circle class="ink fp" cx="432" cy="68" r="11"/>
    <path class="ink fp" d="M120 244 h60 l-10 20 h-40 z"/>
    <path class="ink fc" d="M150 242 V212 L176 242 Z"/>
    ${robot}
  </svg>`;
}

// The winding trail of quests for one island
function trail(course, s) {
  const xs = [20, 50, 80, 50];
  const gap = 120;
  const top = 70;
  const n = course.lessons.length;
  const pts = course.lessons.map((l, i) => ({ x: xs[i % 4], y: top + i * gap }));

  let d = "M" + pts[0].x + " " + pts[0].y;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2;
    d += ` C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`;
  }

  let stops = "";
  course.lessons.forEach((l, i) => {
    const isDone = s.done.includes(l.id);
    const open = isUnlocked(l.id, s);
    const current = open && !isDone;
    const state = isDone ? "done" : current ? "current" : "locked";
    const icon = isDone ? "✓" : !open ? "🔒" : l.boss ? "👾" : "▶";
    const inner = `${current ? `<span class="here">${bit(46)}</span>` : ""}
      <span class="pdot ${l.boss ? "boss" : ""}">${icon}</span>
      <span class="plabel">${l.title}</span>`;
    const pos = `left:${pts[i].x}%;top:${pts[i].y}px`;
    stops += open
      ? `<a class="stop ${state}" style="${pos}" href="#${l.id}">${inner}</a>`
      : `<div class="stop ${state}" style="${pos}">${inner}</div>`;
  });

  return `<div class="trail" style="height:${n * gap + 30}px">
    <svg viewBox="0 0 100 ${n * gap + 30}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>
    ${stops}
  </div>`;
}

function showHome() {
  const s = getSave();
  const p = getProfile();
  const lv = levelOf(s.xp);
  const next = courses.flatMap(c => c.lessons || []).find(l => !s.done.includes(l.id));

  let html = `
    <section class="scene card">${scene()}</section>

    <section class="player card">
      <a class="avatar-link" href="#profile" aria-label="Open your profile" title="Your profile">${avatarHtml(p.avatar, 70)}</a>
      <div class="pinfo">
        <h1>${p.name ? esc(p.name) : "Code Island"}</h1>
        <p class="sub">Level ${lv + 1} · ${levelName(lv)} · 🔥 ${s.streak}</p>
        <div class="xpbar"><i style="width:${s.xp % 100}%"></i></div>
        <small>${s.xp} XP · ${100 - (s.xp % 100)} XP to the next level · <a href="#profile">Profile</a></small>
      </div>
    </section>

    <div class="say">
      ${bit(64)}
      <div class="bubble flat"><p><b>Bit:</b> ${next
        ? (p.name ? "Hi " + esc(p.name) + "! Ready for your next quest? Follow the trail!" : "Ready for your next quest? Follow the trail!")
        : "You cleared every quest. New islands are coming soon!"}</p></div>
    </div>
    ${next ? `<a class="btn pink" href="#${next.id}">Continue quest</a>` : ""}

    <h2>Your map</h2>`;

  courses.filter(c => !c.soon).forEach(course => {
    const doneCount = course.lessons.filter(l => s.done.includes(l.id)).length;
    html += `<section class="world">
      <div class="isle-head">
        <span class="icon big">${course.icon}</span>
        <div><h2>${course.title}</h2><p>${course.description}</p></div>
        <span class="pill">${doneCount}/${course.lessons.length}</span>
      </div>
      ${trail(course, s)}
    </section>`;
  });

  const soon = courses.filter(c => c.soon);
  if (soon.length) {
    html += `<h2>Coming soon</h2><div class="fog-grid">`;
    soon.forEach(course => {
      html += `<div class="fog"><span class="cloud">☁️</span>
        <b>${course.title}</b><small>${course.description}</small></div>`;
    });
    html += `</div>`;
  }

  html += `<h2>Your badges</h2><div class="badges">`;
  BADGES.forEach(b => {
    const have = s.badges.includes(b.id);
    html += `<div class="bd ${have ? "" : "off"}"><div class="em">${b.icon}</div>${b.name}</div>`;
  });
  html += `</div>
    <p class="small"><a href="#profile">Profile</a> &nbsp;|&nbsp; <a href="#parents">Privacy</a>${typeof accountLink === "function" ? accountLink() : ""}</p>`;

  app.innerHTML = html;
}

// =====================================================
// PART 5: A QUEST PAGE
// =====================================================
function showLesson(id) {
  const s = getSave();
  const course = courseOf(id);
  if (!course || !isUnlocked(id, s)) { location.hash = "#home"; return; }

  const index = course.lessons.findIndex(l => l.id === id);
  const lesson = course.lessons[index];
  const next = course.lessons[index + 1];
  const nextLink = next
    ? `<a class="btn" href="#${next.id}">Next quest →</a>`
    : `<a class="btn" href="#home">Back to the map</a>`;

  // Quiz (if the quest has one)
  let quizHtml = "";
  (lesson.quiz || []).forEach((item, qi) => {
    quizHtml += `<p><b>${qi + 1}. ${esc(item.q)}</b></p>`;
    item.options.forEach((opt, oi) => {
      quizHtml += `<button class="option" data-q="${qi}" data-o="${oi}">${esc(opt)}</button>`;
    });
  });

  // Order puzzle (if the quest has one): the steps are shown mixed up
  let puzzleHtml = "";
  if (lesson.puzzle) {
    const order = lesson.puzzle.steps.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {          // shuffle
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((v, i) => v === i)) order.push(order.shift());  // never start solved
    puzzleHtml = `<p><b>${esc(lesson.puzzle.prompt)}</b></p>
      <p class="small">Tap the steps in the right order. Start with number 1!</p>
      ${order.map(i => `<button class="option pz" data-i="${i}">${esc(lesson.puzzle.steps[i])}</button>`).join("")}
      <p id="pz-msg" class="hintmsg"></p>`;
  }

  app.innerHTML = `
    <a class="back" href="#home">← Back to the map</a>
    <h1>${lesson.boss ? "👾 " : ""}${lesson.title}</h1>

    <div class="say">
      ${bit(80)}
      <div class="bubble"><p>${lesson.story}</p></div>
    </div>
    ${canSpeak() ? `<button id="listen" class="pink-btn">🔊 Listen to Bit</button>` : ""}

    <div class="card plain">${lesson.explain}</div>

    ${lesson.code ? `
      <h2>Try it yourself</h2>
      <textarea id="code" spellcheck="false"></textarea>
      <button id="run">▶ Run</button>
      <iframe id="result" sandbox="allow-scripts" title="Result"></iframe>` : ""}

    ${lesson.puzzle ? `<h2>Help Bit</h2><div class="card plain" id="puzzle">${puzzleHtml}</div>` : ""}
    ${lesson.quiz ? `<h2>${lesson.boss ? "Boss fight" : "Quiz"}</h2><div class="card plain" id="quiz">${quizHtml}</div>` : ""}
    <div id="after">${s.done.includes(lesson.id) ? nextLink : ""}</div>
  `;

  // Listen button: Bit reads the story and the lesson
  const listen = document.getElementById("listen");
  if (listen) {
    listen.onclick = () => {
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
      const tmp = document.createElement("div");
      tmp.innerHTML = lesson.story + " " + lesson.explain;
      speak(tmp.textContent);
    };
  }

  // Code box
  if (lesson.code) {
    const box = document.getElementById("code");
    const frame = document.getElementById("result");
    box.value = lesson.code;
    frame.srcdoc = box.value;
    document.getElementById("run").onclick = () => { frame.srcdoc = box.value; };
  }

  // How many parts must be solved? (quiz and/or puzzle)
  let wrong = 0;
  let solved = 0;
  const need = (lesson.quiz ? 1 : 0) + (lesson.puzzle ? 1 : 0);
  function partDone() {
    solved++;
    if (solved === need) finish();
  }

  // Quiz: check each answer
  if (lesson.quiz) {
    const right = new Set();
    document.querySelectorAll("#quiz .option").forEach(btn => {
      btn.onclick = () => {
        const q = Number(btn.dataset.q);
        const o = Number(btn.dataset.o);
        if (o === lesson.quiz[q].answer) {
          btn.className = "option correct";
          right.add(q);
          document.querySelectorAll(`#quiz .option[data-q="${q}"]`).forEach(b => b.disabled = true);
          if (right.size === lesson.quiz.length) partDone();
        } else {
          btn.className = "option wrong";
          btn.disabled = true;
          wrong++;
        }
      };
    });
  }

  // Puzzle: tap the steps in the right order
  if (lesson.puzzle) {
    let chosen = 0;   // how many steps are already right
    const msg = document.getElementById("pz-msg");
    document.querySelectorAll(".pz").forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (i === chosen) {
          btn.className = "option pz correct";
          btn.disabled = true;
          btn.insertAdjacentHTML("afterbegin", `<b class="num">${chosen + 1}</b> `);
          chosen++;
          msg.textContent = "";
          if (chosen === lesson.puzzle.steps.length) partDone();
        } else {
          wrong++;
          msg.textContent = "Not yet. Try another step! 🙂";
        }
      };
    });
  }

  // Everything solved: show the reward
  function finish() {
    const r = completeQuest(lesson, wrong === 0);
    let html;
    if (r.firstTime) {
      html = `<div class="card reward">${bit(84)}<div>
        <h2>Quest complete!</h2>
        <p>+${r.gained} XP${wrong === 0 ? " (perfect bonus!)" : ""}</p>
        ${r.leveledUp ? `<p><b>Level up!</b> You are now a ${levelName(levelOf(r.s.xp))}.</p>` : ""}
        ${r.newBadges.map(b => `<p>${b.icon} New badge: <b>${b.name}</b></p>`).join("")}
      </div></div>`;
    } else {
      html = `<div class="card reward">${bit(84)}<div>
        <h2>Nice practice!</h2>
        <p>You already cleared this quest, so there is no new XP. Practice makes you faster.</p>
      </div></div>`;
    }
    document.getElementById("after").innerHTML = html + nextLink;
  }
}

// =====================================================
// PART 6: ROUTER (shows the right page when the link changes)
// =====================================================
function route() {
  if (canSpeak()) speechSynthesis.cancel();   // stop reading when you change the page
  const id = location.hash.replace("#", "");

  // Old links from the removed welcome screen go to the map
  if (id === "set-kids" || id === "set-pro" || id === "welcome") {
    location.hash = "#home";
    return;
  }

  // Account pages (login, sign up, ...) live in auth.js
  if (showAccountPage(id)) { window.scrollTo(0, 0); return; }

  document.body.classList.remove("kids");

  if (id === "parents") showParents();
  else if (id === "profile") showProfile();
  else if (id === "" || id === "home") showHome();
  else showLesson(id);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

updateProgress();
route();
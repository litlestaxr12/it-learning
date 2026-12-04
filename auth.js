// =====================================================
// AUTH.JS: sign up, log in, Google, password reset,
// saving progress to your account, deleting your account.
// The login code (supabase.js) is loaded ONLY when it is needed,
// and NEVER in Little Coder mode.
// =====================================================
const SUPABASE_URL = "https://ljmnqihlwcxfwrquenuh.supabase.co";
const SUPABASE_KEY = "sb_publishable_rd4qTUrQihgnlxdKznTAEQ_Cvc8jGJa";   // public key: safe to keep here
const MIN_AGE = 16;   // accounts only from this age (check the rule for your country)

// Where Supabase sends people back to (after Google or an email link)
const SITE = location.origin + location.pathname.replace(/index\.html$/, "");

let sb = null;            // the Supabase client (exists after the code is loaded)
let sbLoading = null;
let currentUser = null;
let syncing = false;

// ---------- Load the login code only when needed ----------
function loadSupabase() {
  if (sb) return Promise.resolve(sb);
  if (sbLoading) return sbLoading;
  sbLoading = new Promise((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = "supabase.js";
    tag.onload = () => {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      sb.auth.onAuthStateChange((event, session) => {
        currentUser = session ? session.user : null;
        if (event === "PASSWORD_RECOVERY") { location.hash = "#new-password"; return; }
        // setTimeout: never call Supabase directly inside this function
        if (session && (event === "SIGNED_IN" || event === "INITIAL_SESSION")) setTimeout(syncDown, 0);
        if (event === "SIGNED_OUT") refreshHome();
      });
      resolve(sb);
    };
    tag.onerror = () => { sbLoading = null; reject(new Error("load")); };
    document.head.appendChild(tag);
  });
  return sbLoading;
}

// When the app starts: if you are logged in, or you come back from Google/email, load it
window.addEventListener("DOMContentLoaded", () => {
  let hasSession = false;
  try {
    hasSession = Object.keys(localStorage).some(k => k.startsWith("sb-") && k.endsWith("-auth-token"));
  } catch (e) {}
  const returning = /[?&](code|error_description)=/.test(location.search);
  if ((hasSession || returning) && getSave().mode !== "kids") loadSupabase().catch(() => {});
});

// ---------- Small helpers ----------
function say(text, good) {
  const el = document.getElementById("msg");
  if (!el) return;
  el.textContent = text;
  el.className = "hintmsg " + (good ? "ok" : "bad");
}
function friendly(err) {
  const m = ((err && err.message) || "").toLowerCase();
  if (m.includes("invalid login")) return "Email or password is wrong.";
  if (m.includes("not confirmed")) return "Please confirm your email first. Check your inbox and spam folder.";
  if (m.includes("rate limit") || m.includes("too many")) return "Too many tries. Please wait a few minutes.";
  if (m.includes("password")) return err.message;
  if (m.includes("not enabled") || m.includes("unsupported provider")) return "Google login is not turned on yet.";
  return "Something went wrong. Please try again.";
}
function refreshHome() {
  const h = location.hash;
  if (h === "" || h === "#home" || h === "#welcome") route();
}
function clearAuthStorage() {
  try {
    Object.keys(localStorage).filter(k => k.startsWith("sb-")).forEach(k => localStorage.removeItem(k));
  } catch (e) {}
  currentUser = null;
}

// Links shown on the home and welcome page (not in Little Coder mode)
function accountLink() {
  if (getSave().mode === "kids") return "";
  return currentUser
    ? ` &nbsp;|&nbsp; <a href="#account">My account</a>`
    : ` &nbsp;|&nbsp; <a href="#login">Log in</a> &nbsp;|&nbsp; <a href="#signup">Sign up</a>`;
}

// ---------- Design helpers for the account pages ----------
const GOOGLE_LOGO = `<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/>
  <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/>
  <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
</svg>`;

// The frame around every account page: a card with an optional info panel on the left
function authShell(o) {
  const side = o.side === false ? "" : `
    <aside class="auth-side">
      <div class="auth-brand"><span class="mark"></span>IT Learning</div>
      <h2>Learn IT, step by step</h2>
      <p>Short lessons, real practice, no stress. You can start from zero.</p>
      <ul class="auth-points">
        <li>Save your progress and continue on any device</li>
        <li>Free, with no ads and no tracking</li>
        <li>Delete your account any time</li>
      </ul>
    </aside>`;
  return `
    ${o.back ? `<a class="back" href="${o.back[0]}">${o.back[1]}</a>` : ""}
    <div class="auth ${o.side === false ? "single" : ""}">
      ${side}
      <section class="auth-main">
        <h1>${o.title}</h1>
        ${o.sub ? `<p class="auth-sub">${o.sub}</p>` : ""}
        ${o.body}
      </section>
    </div>`;
}

// A password box with a Show / Hide button
function pwField(id, label, auto, extra) {
  return `<label for="${id}">${label}</label>
    <div class="pwwrap">
      <input type="password" id="${id}" autocomplete="${auto}" ${extra || ""} required />
      <button type="button" class="pwtoggle" data-for="${id}" aria-pressed="false">Show</button>
    </div>`;
}
function wirePwToggles() {
  document.querySelectorAll(".pwtoggle").forEach(btn => {
    btn.onclick = () => {
      const input = document.getElementById(btn.dataset.for);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-pressed", show ? "true" : "false");
    };
  });
}
function googleButton() {
  return `<button type="button" class="gbtn" id="google">${GOOGLE_LOGO}<span>Continue with Google</span></button>
    <div class="or"><span>or</span></div>`;
}

// ---------- Age screen (neutral: it does not say which age is needed) ----------
function ageState() {
  try { return localStorage.getItem("itl-age") || ""; } catch (e) { return ""; }
}
function setAgeState(v) {
  try { localStorage.setItem("itl-age", v); } catch (e) {}
}
function ageFrom(dateText) {
  const p = dateText.split("-").map(Number);       // "2001-05-17" -> [2001, 5, 17]
  const now = new Date();
  let age = now.getFullYear() - p[0];
  const m = (now.getMonth() + 1) - p[1];
  if (m < 0 || (m === 0 && now.getDate() < p[2])) age--;
  return age;
}

// ---------- Merge progress from this device and from the account ----------
function mergeSaves(a, b) {
  b = b || {};
  const union = (x, y) => Array.from(new Set([].concat(x || [], y || [])));
  return {
    mode: a.mode || b.mode || "",
    done: union(a.done, b.done),
    xp: Math.max(a.xp || 0, b.xp || 0),
    streak: Math.max(a.streak || 0, b.streak || 0),
    last: (a.last || "") > (b.last || "") ? (a.last || "") : (b.last || ""),
    badges: union(a.badges, b.badges),
    perfect: Math.max(a.perfect || 0, b.perfect || 0)
  };
}

async function syncDown() {
  if (!sb || !currentUser || syncing) return;
  syncing = true;
  try {
    const { data, error } = await sb.from("progress").select("data")
      .eq("user_id", currentUser.id).maybeSingle();
    if (error) return;
    const merged = mergeSaves(getSave(), data ? data.data : null);
    if (!merged.mode) merged.mode = "pro";
    putSave(merged);
    await sb.from("progress").upsert({
      user_id: currentUser.id, data: merged, updated_at: new Date().toISOString()
    });
    updateProgress();
    refreshHome();
  } catch (e) {
    // no internet: fine, we try again next time
  } finally {
    syncing = false;
  }
}

async function syncUp() {
  if (!sb || !currentUser) return;
  try {
    await sb.from("progress").upsert({
      user_id: currentUser.id, data: getSave(), updated_at: new Date().toISOString()
    });
  } catch (e) {}
}

// ---------- Which page? (called by the router in script.js) ----------
function showAccountPage(id) {
  const pages = {
    age: pageAge, signup: pageSignup, login: pageLogin,
    reset: pageReset, "new-password": pageNewPassword, account: pageAccount
  };
  const linkError = id.startsWith("error");   // expired email links come back as #error=...
  if (!pages[id] && !linkError) return false;

  // Account pages belong to Pro mode
  const s = getSave();
  if (s.mode === "kids") { s.mode = "pro"; putSave(s); }
  document.body.classList.remove("kids");

  if (linkError) pageLinkError(); else pages[id]();
  return true;
}

function pageAge() {
  if (ageState() === "ok") { location.hash = "#signup"; return; }
  if (ageState() === "no") { pageNoAccount(); return; }
  const today = new Date().toISOString().slice(0, 10);
  app.innerHTML = authShell({
    back: ["#welcome", "← Back"],
    title: "One quick question",
    sub: "Please enter your date of birth. We only use it once to check if you can create an account. We do not save it.",
    body: `
      <form id="form">
        <label for="dob">Date of birth</label>
        <input type="date" id="dob" max="${today}" required />
        <button type="submit" class="btn-main">Continue</button>
      </form>`
  });
  document.getElementById("form").onsubmit = (e) => {
    e.preventDefault();
    const age = ageFrom(document.getElementById("dob").value);
    if (age >= MIN_AGE) { setAgeState("ok"); location.hash = "#signup"; }
    else { setAgeState("no"); pageNoAccount(); }
  };
}

function pageNoAccount() {
  app.innerHTML = authShell({
    side: false,
    title: "You can learn as a guest",
    sub: "We cannot create an account for you right now. You can still play and learn everything. Your progress stays safe on this device.",
    body: `<a class="btn-main" href="#home">Continue as a guest</a>`
  });
}

function pageSignup() {
  if (ageState() !== "ok") { location.hash = "#age"; return; }
  loadSupabase().catch(() => {});
  app.innerHTML = authShell({
    back: ["#welcome", "← Back"],
    title: "Create your free account",
    sub: "Save your progress and use it on all your devices.",
    body: `
      ${googleButton()}
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" placeholder="you@example.com" required />
        ${pwField("pw", "Password", "new-password", 'minlength="8"')}
        <p class="fieldhint">At least 8 characters.</p>
        <label class="check-row"><input type="checkbox" id="agree" required />
          <span>I have read the <a href="privacy.html" target="_blank" rel="noopener">privacy policy</a>.</span></label>
        <button type="submit" class="btn-main">Create account</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
      <p class="switch">Already have an account? <a href="#login">Log in</a></p>`
  });
  wirePwToggles();
  document.getElementById("google").onclick = googleLogin;
  document.getElementById("form").onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const pw = document.getElementById("pw").value;
    if (pw.length < 8) { say("The password needs at least 8 characters."); return; }
    say("One moment...", true);
    try {
      await loadSupabase();
      const { data, error } = await sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: SITE } });
      if (error) { say(friendly(error)); return; }
      if (data.session) { location.hash = "#home"; return; }
      say("Almost done! We sent a message to " + email + ". Click the link inside to confirm, then log in.", true);
    } catch (err) {
      say("No connection. Please check your internet and try again.");
    }
  };
}

function pageLogin() {
  loadSupabase().catch(() => {});
  app.innerHTML = authShell({
    back: ["#welcome", "← Back"],
    title: "Welcome back",
    sub: "Log in to continue where you stopped.",
    body: `
      ${googleButton()}
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" placeholder="you@example.com" required />
        ${pwField("pw", "Password", "current-password")}
        <p class="fieldhint"><a href="#reset">Forgot your password?</a></p>
        <button type="submit" class="btn-main">Log in</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
      <p class="switch">New here? <a href="#signup">Create an account</a></p>`
  });
  wirePwToggles();
  document.getElementById("google").onclick = googleLogin;
  document.getElementById("form").onsubmit = async (e) => {
    e.preventDefault();
    say("One moment...", true);
    try {
      await loadSupabase();
      const { error } = await sb.auth.signInWithPassword({
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("pw").value
      });
      if (error) { say(friendly(error)); return; }
      location.hash = "#home";
    } catch (err) {
      say("No connection. Please check your internet and try again.");
    }
  };
}

// Google: new Google users could be created here, so we ask for the age once per device
async function googleLogin() {
  if (ageState() === "no") { pageNoAccount(); return; }
  if (ageState() !== "ok") { location.hash = "#age"; return; }
  const agree = document.getElementById("agree");
  if (agree && !agree.checked) { say("Please tick the privacy policy box first."); return; }
  say("One moment...", true);
  try {
    await loadSupabase();
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: SITE } });
    if (error) say(friendly(error));
  } catch (err) {
    say("No connection. Please check your internet and try again.");
  }
}

function pageReset() {
  loadSupabase().catch(() => {});
  app.innerHTML = authShell({
    back: ["#login", "← Back to log in"],
    title: "Reset your password",
    sub: "Enter your email. We send you a link to make a new password.",
    body: `
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" placeholder="you@example.com" required />
        <button type="submit" class="btn-main">Send link</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>`
  });
  document.getElementById("form").onsubmit = async (e) => {
    e.preventDefault();
    say("One moment...", true);
    try {
      await loadSupabase();
      await sb.auth.resetPasswordForEmail(document.getElementById("email").value.trim(), { redirectTo: SITE });
      say("If this email has an account, a link is on its way. Check your inbox and spam folder.", true);
    } catch (err) {
      say("No connection. Please check your internet and try again.");
    }
  };
}

function pageNewPassword() {
  app.innerHTML = authShell({
    side: false,
    title: "Choose a new password",
    sub: "Use at least 8 characters.",
    body: `
      <form id="form">
        ${pwField("pw", "New password", "new-password", 'minlength="8"')}
        <button type="submit" class="btn-main">Save password</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>`
  });
  wirePwToggles();
  document.getElementById("form").onsubmit = async (e) => {
    e.preventDefault();
    say("One moment...", true);
    try {
      await loadSupabase();
      const { error } = await sb.auth.updateUser({ password: document.getElementById("pw").value });
      if (error) { say(friendly(error)); return; }
      say("Your password is saved!", true);
      setTimeout(() => { location.hash = "#home"; }, 1200);
    } catch (err) {
      say("No connection. Please check your internet and try again.");
    }
  };
}

function pageLinkError() {
  app.innerHTML = authShell({
    side: false,
    title: "This link does not work anymore",
    sub: "Email links only work for a short time, and only once. Please log in, or ask for a new link.",
    body: `
      <a class="btn-main" href="#login">Log in</a>
      <a class="btn-ghost" href="#reset">Send a new password link</a>`
  });
}

async function pageAccount() {
  app.innerHTML = `<p>One moment...</p>`;
  try {
    await loadSupabase();
    const { data } = await sb.auth.getSession();
    if (!data.session) { location.hash = "#login"; return; }
    currentUser = data.session.user;
  } catch (err) {
    app.innerHTML = `<a class="back" href="#home">← Back</a><p>No connection. Please try again later.</p>`;
    return;
  }
  app.innerHTML = authShell({
    side: false,
    back: ["#home", "← Back to the game"],
    title: "My account",
    sub: `You are logged in as <b id="who"></b>.`,
    body: `
      <p>Your progress is saved to your account.</p>
      <button id="save" class="btn-main">Save progress now</button>
      <button id="out" class="btn-ghost">Log out</button>
      <p id="msg" class="hintmsg" role="alert"></p>
      <div class="danger-zone">
        <h2>Delete my account</h2>
        <p>This deletes your account and the progress saved online. It cannot be undone.
        The progress on this device stays.</p>
        <button id="del" class="btn-danger">Delete my account</button>
      </div>`
  });
  document.getElementById("who").textContent = currentUser.email || "your account";

  document.getElementById("save").onclick = async () => {
    await syncUp();
    say("Saved!", true);
  };
  document.getElementById("out").onclick = async () => {
    try { await sb.auth.signOut(); } catch (e) {}
    clearAuthStorage();
    location.hash = "#welcome";
  };
  document.getElementById("del").onclick = async () => {
    if (!confirm("Delete your account and all progress saved online? This cannot be undone.")) return;
    say("One moment...", true);
    try {
      const { error } = await sb.rpc("delete_my_account");
      if (error) { say("Could not delete the account. Please try again."); return; }
      try { await sb.auth.signOut({ scope: "local" }); } catch (e) {}
      clearAuthStorage();
      say("Your account is deleted.", true);
      setTimeout(() => { location.hash = "#welcome"; }, 1500);
    } catch (err) {
      say("No connection. Please try again.");
    }
  };
}
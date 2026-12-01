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
  app.innerHTML = `
    <a class="back" href="#welcome">← Back</a>
    <h1>Before we start</h1>
    <div class="card plain formcard">
      <p>Please enter your date of birth.</p>
      <form id="form">
        <label for="dob">Date of birth</label>
        <input type="date" id="dob" max="${today}" required />
        <button type="submit">Continue</button>
      </form>
    </div>`;
  document.getElementById("form").onsubmit = (e) => {
    e.preventDefault();
    const age = ageFrom(document.getElementById("dob").value);
    if (age >= MIN_AGE) { setAgeState("ok"); location.hash = "#signup"; }
    else { setAgeState("no"); pageNoAccount(); }
  };
}

function pageNoAccount() {
  app.innerHTML = `
    <h1>Play as a guest</h1>
    <div class="say">${bit(80)}<div class="bubble"><p>We cannot create an account for you right now.
      But you can play everything as a guest. Your progress stays safe on this device!</p></div></div>
    <a class="btn pink" href="#home">Back to the game</a>`;
}

function pageSignup() {
  if (ageState() !== "ok") { location.hash = "#age"; return; }
  loadSupabase().catch(() => {});
  app.innerHTML = `
    <a class="back" href="#welcome">← Back</a>
    <h1>Create your account</h1>
    <div class="card plain formcard">
      <p>Save your progress and use it on all your devices.</p>
      <button type="button" class="gbtn" id="google"><b>G</b> Continue with Google</button>
      <div class="or">or use your email</div>
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" required />
        <label for="pw">Password (at least 8 characters)</label>
        <input type="password" id="pw" autocomplete="new-password" minlength="8" required />
        <label class="check-row"><input type="checkbox" id="agree" required />
          <span>I have read the <a href="privacy.html" target="_blank" rel="noopener">privacy policy</a>.</span></label>
        <button type="submit">Create account</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
      <div class="linkrow"><a href="#login">I already have an account</a></div>
    </div>`;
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
  app.innerHTML = `
    <a class="back" href="#welcome">← Back</a>
    <h1>Log in</h1>
    <div class="card plain formcard">
      <button type="button" class="gbtn" id="google"><b>G</b> Continue with Google</button>
      <div class="or">or use your email</div>
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" required />
        <label for="pw">Password</label>
        <input type="password" id="pw" autocomplete="current-password" required />
        <button type="submit">Log in</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
      <div class="linkrow"><a href="#reset">Forgot your password?</a><a href="#signup">Create an account</a></div>
    </div>`;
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
  app.innerHTML = `
    <a class="back" href="#login">← Back</a>
    <h1>Forgot your password?</h1>
    <div class="card plain formcard">
      <p>Enter your email. We send you a link to make a new password.</p>
      <form id="form">
        <label for="email">Email</label>
        <input type="email" id="email" autocomplete="email" required />
        <button type="submit">Send link</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
    </div>`;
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
  app.innerHTML = `
    <h1>Make a new password</h1>
    <div class="card plain formcard">
      <form id="form">
        <label for="pw">New password (at least 8 characters)</label>
        <input type="password" id="pw" autocomplete="new-password" minlength="8" required />
        <button type="submit">Save password</button>
      </form>
      <p id="msg" class="hintmsg" role="alert"></p>
    </div>`;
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
  app.innerHTML = `
    <h1>This link does not work anymore</h1>
    <div class="card plain formcard">
      <p>Email links only work for a short time, and only once.
      Please log in, or ask for a new link.</p>
      <a class="btn" href="#login">Log in</a>
      <a class="btn pink" href="#reset">New password link</a>
    </div>`;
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
  app.innerHTML = `
    <a class="back" href="#home">← Back to the game</a>
    <h1>My account</h1>
    <div class="card plain formcard">
      <p>You are logged in as <b id="who"></b>.</p>
      <p>Your progress is saved to your account.</p>
      <button id="save">Save progress now</button>
      <button id="out">Log out</button>
      <p id="msg" class="hintmsg" role="alert"></p>
    </div>
    <h2>Delete my account</h2>
    <div class="card plain formcard">
      <p>This deletes your account and the progress saved online. It cannot be undone.
      The progress on this device stays.</p>
      <button id="del" class="danger">Delete my account</button>
    </div>`;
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
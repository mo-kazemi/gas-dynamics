// Storage + sign-in adapter. Two implementations with the same interface:
//   Firebase (Auth + Firestore) when config.js has a FIREBASE apiKey,
//   Demo (this browser's localStorage) otherwise.
// Paths are "collection/doc", e.g. "state/S7".
import { FIREBASE, INSTRUCTOR_UID, NICK_DOMAIN } from "./config.js?v=20261202182507";

export const NICK_RE = /^[a-z0-9_]{3,16}$/;
const BLOCK = ["fuck", "shit", "bitch", "cunt", "nigg", "fag", "dick", "pussy", "slut", "whore", "rape", "nazi"];
export function checkNick(raw) {
  const nick = String(raw || "").trim().toLowerCase();
  if (!NICK_RE.test(nick)) return { ok: false, msg: `Nickname "${String(raw || "").trim()}" won't work: use 3–16 letters, numbers or _ (no spaces, dots, dashes or @).` };
  if (BLOCK.some(w => nick.includes(w))) return { ok: false, msg: "Please pick a different nickname." };
  return { ok: true, nick };
}

function msify(v) {
  if (v && typeof v === "object") {
    if (typeof v.toMillis === "function") return v.toMillis();
    if (Array.isArray(v)) return v.map(msify);
    const o = {};
    for (const k of Object.keys(v)) o[k] = msify(v[k]);
    return o;
  }
  return v;
}

// ------------------------------------------------------------------ Firebase
async function firebaseBackend() {
  const V = "10.12.2";
  const appM = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const authM = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const app = appM.initializeApp(FIREBASE);
  const auth = authM.getAuth(app);
  const db = fs.getFirestore(app);
  const ref = p => fs.doc(db, ...p.split("/"));
  let me = null, firstDone;
  const first = new Promise(r => firstDone = r);
  const listeners = new Set();
  authM.onAuthStateChanged(auth, async u => {
    if (!u) me = null;
    else if (u.uid === INSTRUCTOR_UID) me = { uid: u.uid, nick: "instructor", instructor: true };
    else {
      let nick = (u.email || "").split("@")[0];
      try { const s = await fs.getDoc(ref("users/" + u.uid)); if (s.exists()) nick = s.data().nick; } catch (e) {}
      me = { uid: u.uid, nick, instructor: false };
    }
    listeners.forEach(cb => cb(me));
    firstDone();
  });
  const email = nick => `${nick}@${NICK_DOMAIN}`;
  const friendly = e => {
    const c = (e && e.code) || "";
    if (c.includes("email-already-in-use")) return "That nickname is taken. Pick another, or sign in if it is yours.";
    if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return "Nickname or password is wrong.";
    if (c.includes("weak-password")) return "Use a password of at least 6 characters.";
    if (c.includes("too-many-requests")) return "Too many tries. Wait a minute and try again.";
    if (c.includes("permission-denied")) return "Not allowed. Ask your instructor.";
    return (e && e.message) || String(e);
  };
  return {
    mode: "firebase",
    now: () => fs.serverTimestamp(),
    onAuth(cb) { listeners.add(cb); cb(me); return () => listeners.delete(cb); },
    async ready() { await first; return me; },
    async signUp(rawNick, pw) {
      const c = checkNick(rawNick); if (!c.ok) throw new Error(c.msg);
      try {
        const cred = await authM.createUserWithEmailAndPassword(auth, email(c.nick), pw);
        await fs.setDoc(ref("nicknames/" + c.nick), { uid: cred.user.uid });
        await fs.setDoc(ref("users/" + cred.user.uid), { nick: c.nick, created: fs.serverTimestamp() });
        me = { uid: cred.user.uid, nick: c.nick, instructor: false };
        listeners.forEach(cb => cb(me));
        return me;
      } catch (e) { throw new Error(friendly(e)); }
    },
    async signIn(rawNick, pw) {
      const nick = String(rawNick || "").trim().toLowerCase();
      try { const c = await authM.signInWithEmailAndPassword(auth, email(nick), pw); return await this._who(c.user); }
      catch (e) { throw new Error(friendly(e)); }
    },
    async signInInstructor(em, pw) {
      let u;
      try { const c = await authM.signInWithEmailAndPassword(auth, em, pw); u = await this._who(c.user); } catch (e) { throw new Error(friendly(e)); }
      if (!u || !u.instructor) { await authM.signOut(auth); throw new Error("This account is not the instructor account in config.js."); }
      return u;
    },
    async _who(u) {
      if (u.uid === INSTRUCTOR_UID) return me = { uid: u.uid, nick: "instructor", instructor: true };
      let nick = (u.email || "").split("@")[0];
      try { const s = await fs.getDoc(ref("users/" + u.uid)); if (s.exists()) nick = s.data().nick; } catch (e) {}
      return me = { uid: u.uid, nick, instructor: false };
    },
    async signOut() { await authM.signOut(auth); },
    async get(p) { const s = await fs.getDoc(ref(p)); return s.exists() ? msify(s.data()) : null; },
    async set(p, data, merge = true) { try { await fs.setDoc(ref(p), data, { merge }); } catch (e) { throw new Error(friendly(e)); } },
    watch(p, cb) { return fs.onSnapshot(ref(p), s => cb(s.exists() ? msify(s.data()) : null), () => cb(null)); },
    async where(coll, field, val) {
      const q = fs.query(fs.collection(db, coll), fs.where(field, "==", val));
      const s = await fs.getDocs(q); return s.docs.map(d => ({ id: d.id, ...msify(d.data()) }));
    },
    watchWhere(coll, field, val, cb) {
      const q = fs.query(fs.collection(db, coll), fs.where(field, "==", val));
      return fs.onSnapshot(q, s => cb(s.docs.map(d => ({ id: d.id, ...msify(d.data()) }))), () => cb([]));
    },
    async list(coll) { const s = await fs.getDocs(fs.collection(db, coll)); return s.docs.map(d => ({ id: d.id, ...msify(d.data()) })); },
  };
}

// ------------------------------------------------------------------ Demo
function demoBackend() {
  const KEY = "gdsite-demo-db";
  const mem = { db: { docs: {}, accounts: {} } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { docs: {}, accounts: {} }; } catch (e) { return mem.db; } };
  const save = d => { mem.db = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} bump(); };
  const sess = {
    get() { try { return JSON.parse(sessionStorage.getItem("gdsite-demo-me")); } catch (e) { return mem.me || null; } },
    set(v) { mem.me = v; try { v ? sessionStorage.setItem("gdsite-demo-me", JSON.stringify(v)) : sessionStorage.removeItem("gdsite-demo-me"); } catch (e) {} },
  };
  const watchers = new Set();
  const bump = () => watchers.forEach(w => w());
  addEventListener("storage", e => { if (e.key === KEY) bump(); });
  setInterval(bump, 1500);
  const authL = new Set();
  const hash = s => { let h = 5381; for (const ch of s) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
  const merge = (a, b) => {
    const o = { ...(a || {}) };
    for (const k of Object.keys(b)) o[k] = (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) ? merge(o[k], b[k]) : b[k];
    return o;
  };
  const clone = v => v == null ? null : JSON.parse(JSON.stringify(v));
  const docsIn = coll => Object.entries(load().docs).filter(([p]) => p.startsWith(coll + "/") && p.split("/").length === 2).map(([p, d]) => ({ id: p.split("/")[1], ...clone(d) }));
  const setMe = v => { sess.set(v); authL.forEach(cb => cb(v)); };
  return {
    mode: "demo",
    now: () => Date.now(),
    onAuth(cb) { authL.add(cb); cb(sess.get()); return () => authL.delete(cb); },
    async ready() { return sess.get(); },
    async signUp(rawNick, pw) {
      const c = checkNick(rawNick); if (!c.ok) throw new Error(c.msg);
      if (!pw || pw.length < 6) throw new Error("Use a password of at least 6 characters.");
      const d = load();
      if (d.accounts[c.nick]) throw new Error("That nickname is taken. Pick another, or sign in if it is yours.");
      const uid = "u_" + Math.random().toString(36).slice(2, 10);
      d.accounts[c.nick] = { uid, pw: hash(pw) };
      d.docs["nicknames/" + c.nick] = { uid };
      d.docs["users/" + uid] = { nick: c.nick, created: Date.now() };
      save(d);
      const me = { uid, nick: c.nick, instructor: false }; setMe(me); return me;
    },
    async signIn(rawNick, pw) {
      const nick = String(rawNick || "").trim().toLowerCase();
      const a = load().accounts[nick];
      if (!a || a.pw !== hash(pw || "")) throw new Error("Nickname or password is wrong.");
      const me = { uid: a.uid, nick, instructor: false }; setMe(me); return me;
    },
    async signInInstructor() { const me = { uid: "instructor-demo", nick: "instructor", instructor: true }; setMe(me); return me; },
    async signOut() { setMe(null); },
    async get(p) { return clone(load().docs[p]); },
    async set(p, data, m = true) { const d = load(); d.docs[p] = m ? merge(d.docs[p], data) : data; save(d); },
    watch(p, cb) { let last; const w = () => { const v = JSON.stringify(load().docs[p] ?? null); if (v !== last) { last = v; cb(JSON.parse(v)); } }; watchers.add(w); w(); return () => watchers.delete(w); },
    async where(coll, f, v) { return docsIn(coll).filter(d => d[f] === v); },
    watchWhere(coll, f, v, cb) { let last; const w = () => { const r = docsIn(coll).filter(d => d[f] === v); const s = JSON.stringify(r); if (s !== last) { last = s; cb(r); } }; watchers.add(w); w(); return () => watchers.delete(w); },
    async list(coll) { return docsIn(coll); },
    resetDemo() { save({ docs: {}, accounts: {} }); setMe(null); },
  };
}

let _b;
export function backend() {
  if (!_b) _b = (FIREBASE && FIREBASE.apiKey) ? firebaseBackend() : Promise.resolve(demoBackend());
  return _b;
}

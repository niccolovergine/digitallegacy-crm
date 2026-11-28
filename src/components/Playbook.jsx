import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { sbFetch } from "./ListaNomi";
import { SEZIONI, SITUAZIONI, ROUTINE_CHECK, TRACKER_VOCI, ALL_CARDS, CARD_BY_ID } from "../playbookData";

// ── Salvataggio: Supabase (tabella playbook_note) con copia locale come rete di sicurezza ──
function usePlaybookStore(auth) {
  const uid = auth?.userId, tok = auth?.token;
  const LS = "dl_playbook_" + uid;
  const [vals, setVals] = useState(() => { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (_) { return {}; } });
  const [mode, setMode] = useState("…"); // "cloud" | "local"
  const timers = useRef({});
  const valsRef = useRef(vals);
  valsRef.current = vals;

  useEffect(() => {
    let alive = true;
    sbFetch("/rest/v1/playbook_note?select=k,v&user_id=eq." + uid + "&limit=5000", { _token: tok })
      .then(rows => {
        if (!alive) return;
        const m = {}; (rows || []).forEach(r => { m[r.k] = r.v; });
        // se in locale ci sono cose non ancora sul cloud, le teniamo e le riallineiamo
        const loc = valsRef.current;
        const merged = { ...loc, ...m };
        setVals(merged); setMode("cloud");
        Object.keys(loc).forEach(k => { if (m[k] === undefined && loc[k]) push(k, loc[k]); });
      })
      .catch(() => { if (alive) setMode("local"); });
    return () => { alive = false; };
    // eslint-disable-next-line
  }, [uid]);

  const push = (k, v) => {
    if (!v) return sbFetch("/rest/v1/playbook_note?user_id=eq." + uid + "&k=eq." + encodeURIComponent(k), { method: "DELETE", _token: tok, headers: { Prefer: "return=minimal" } }).catch(() => setMode("local"));
    return sbFetch("/rest/v1/playbook_note?on_conflict=user_id,k", { method: "POST", _token: tok, headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ user_id: uid, k, v }) }).catch(() => setMode("local"));
  };

  const setVal = useCallback((k, v) => {
    setVals(prev => {
      const n = { ...prev }; if (v) n[k] = v; else delete n[k];
      try { localStorage.setItem(LS, JSON.stringify(n)); } catch (_) {}
      return n;
    });
    clearTimeout(timers.current[k]);
    timers.current[k] = setTimeout(() => { if (mode !== "local") push(k, v); }, 700);
    // eslint-disable-next-line
  }, [mode, uid, tok]);

  return { vals, setVal, mode };
}

const GOLD = "#d4a017";
const box = { background: "var(--bg2, rgba(255,255,255,.04))", border: "1px solid var(--border)", borderRadius: 14 };
const chip = (on) => ({ padding: "8px 14px", borderRadius: 999, border: "1px solid " + (on ? "transparent" : "var(--border)"), background: on ? "linear-gradient(135deg,var(--a1),var(--a2))" : "transparent", color: on ? "#fff" : "var(--text)", fontWeight: 700, fontSize: 13.5, cursor: "pointer", whiteSpace: "nowrap" });

function textOf(card) {
  const out = [card.t, ...(card.tag || [])];
  card.corpo.forEach(b => {
    const v = b.p || b.rec || b.att || b.rif || b.es || b.scr || b.ch || b.q;
    if (v) out.push(v);
    ["l", "n", "chk", "f"].forEach(k => b[k] && out.push(...b[k]));
  });
  return out.join(" \n ").toLowerCase();
}
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();


// Copia negli appunti: prima l'API moderna, se fallisce il metodo "vecchio" (funziona ovunque). Mostra "Copiato ✓".
function CopiaBtn({ testo }) {
  const [ok, setOk] = useState(null);
  const vecchio = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = testo; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, testo.length);
      const r = document.execCommand("copy"); document.body.removeChild(ta); return r;
    } catch (_) { return false; }
  };
  const copia = async () => {
    let r = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(testo); r = true; } } catch (_) {}
    if (!r) r = vecchio();
    setOk(r); setTimeout(() => setOk(null), 2200);
  };
  return <button onClick={copia} style={{ marginTop: 8, ...chip(ok === true), padding: "5px 12px", fontSize: 12.5, ...(ok === false ? { borderColor: "#ef4444", color: "#ef4444" } : {}) }}>
    {ok === true ? "Copiato ✓" : ok === false ? "Non riesco: seleziona e copia a mano" : "Copia"}</button>;
}

function Campo({ k, ph, vals, setVal, rows = 3 }) {
  return <textarea value={vals[k] || ""} onChange={e => setVal(k, e.target.value)} placeholder={ph || "Scrivi qui…"} rows={rows}
    style={{ width: "100%", boxSizing: "border-box", marginTop: 6, padding: "10px 12px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 14.5, fontFamily: "inherit", resize: "vertical" }} />;
}

function Blocco({ b, i, card, vals, setVal }) {
  const key = (s) => s + ":" + card.id + ":" + i;
  const callout = (label, text, col) => (
    <div style={{ margin: "10px 0", padding: "10px 12px", borderLeft: "4px solid " + col, background: col + "18", borderRadius: 8, fontSize: 14.5, lineHeight: 1.5 }}>
      <b style={{ color: col, fontSize: 12, letterSpacing: .6 }}>{label}</b><div style={{ marginTop: 2 }}>{text}</div>
    </div>);
  if (b.p) return <p style={{ margin: "8px 0", lineHeight: 1.55, fontSize: 14.5 }}>{b.p}</p>;
  if (b.q) return <div style={{ margin: "12px 0", padding: "14px 16px", borderRadius: 12, background: "linear-gradient(135deg,var(--a1)22,var(--a2)22)", fontWeight: 800, fontSize: 16, lineHeight: 1.45 }}>{b.q}</div>;
  if (b.l) return <ul style={{ margin: "8px 0", paddingLeft: 20, lineHeight: 1.55, fontSize: 14.5 }}>{b.l.map((x, j) => <li key={j} style={{ marginBottom: 3 }}>{x}</li>)}</ul>;
  if (b.n) return <ol style={{ margin: "8px 0", paddingLeft: 22, lineHeight: 1.55, fontSize: 14.5 }}>{b.n.map((x, j) => <li key={j} style={{ marginBottom: 3 }}>{x}</li>)}</ol>;
  if (b.rec) return callout("RICORDA", b.rec, "#3b82f6");
  if (b.att) return callout("ATTENZIONE", b.att, "#ef4444");
  if (b.ch) return callout("PRINCIPIO DI CHIUSURA", b.ch, GOLD);
  if (b.scr) return (
    <div style={{ margin: "10px 0", padding: "12px 14px", borderRadius: 12, border: "1px dashed " + GOLD, background: GOLD + "12" }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: GOLD, letterSpacing: .6, marginBottom: 4 }}>📋 SCRIPT</div>
      <div style={{ fontSize: 15, lineHeight: 1.55, fontStyle: "italic" }}>{b.scr}</div>
      <CopiaBtn testo={b.scr.replace(/^“|”$/g, "")} />
    </div>);
  if (b.rif || b.es) return (
    <div style={{ margin: "10px 0" }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: "var(--a1)", letterSpacing: .6 }}>{b.rif ? "✍️ RIFLESSIONE" : "✍️ ESERCIZIO"}</div>
      <div style={{ fontSize: 14.5, lineHeight: 1.5, fontWeight: 600 }}>{b.rif || b.es}</div>
      <Campo k={key("n")} vals={vals} setVal={setVal} />
    </div>);
  if (b.chk) return (
    <div style={{ margin: "8px 0", display: "grid", gap: 6 }}>
      {b.chk.map((x, j) => { const k = key("k") + ":" + j; const on = !!vals[k]; return (
        <label key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 14.5, lineHeight: 1.45 }}>
          <input type="checkbox" checked={on} onChange={e => setVal(k, e.target.checked ? "1" : "")} style={{ marginTop: 3, width: 18, height: 18, accentColor: "var(--a1)" }} />
          <span style={{ textDecoration: on ? "line-through" : "none", opacity: on ? .65 : 1 }}>{x}</span>
        </label>); })}
    </div>);
  if (b.f) return (
    <div style={{ margin: "8px 0", display: "grid", gap: 8 }}>
      {b.f.map((x, j) => (
        <div key={j}><div style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>{x}</div>
          <Campo k={key("f") + ":" + j} vals={vals} setVal={setVal} rows={2} ph="…" /></div>))}
    </div>);
  return null;
}

function CardView({ card, vals, setVal, open, onToggle, mostraSezione }) {
  return (
    <div style={{ ...box, marginBottom: 10, overflow: "hidden" }}>
      <button onClick={onToggle} style={{ width: "100%", textAlign: "left", display: "flex", alignItems: "center", gap: 10, padding: "13px 14px", background: "transparent", border: "none", color: "var(--text)", cursor: "pointer" }}>
        <span style={{ flex: 1 }}>
          <span style={{ display: "block", fontWeight: 800, fontSize: 15.5 }}>{card.t}</span>
          {mostraSezione && <span style={{ display: "block", fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{card.sezione}</span>}
        </span>
        <span style={{ fontSize: 18, color: "var(--muted)", transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}>›</span>
      </button>
      {open && <div style={{ padding: "0 14px 14px" }}>
        {card.corpo.map((b, i) => <Blocco key={i} b={b} i={i} card={card} vals={vals} setVal={setVal} />)}
      </div>}
    </div>
  );
}


// ── Conteggi automatici dal CRM (Prospect) per la settimana ──
const FASI_F = ["INVITO","CONOSCITIVA","FUP1","FUP2","PACK","CLOSING","SUB"];
function dataRaggiunta(p, fase) {
  const idx = FASI_F.indexOf(fase); if (idx < 0) return null;
  let best = null, bi = Infinity;
  (p.storico || []).forEach(x => { const si = FASI_F.indexOf(x.fase); if (si >= idx && si < bi && x.data) { bi = si; best = x.data; } });
  if (best) return String(best).slice(0, 10);
  // senza storico: se la fase attuale è oltre, usiamo la data in cui l'ho conosciuto
  if (!(p.storico || []).length && FASI_F.indexOf(p.fase) >= idx && p.conosciutoAt) return String(p.conosciutoAt).slice(0, 10);
  return null;
}
// cosa conta ogni riga: Inviti = nuovo prospect in "Da fissare"; Presentazioni = arrivato a FUP1; Follow-up = arrivato a FUP2
const RIGHE_AUTO = ["INVITO", "FUP1", "FUP2"];
function contaSettimana(lista, da, a) {
  const out = [0, 0, 0];
  (lista || []).forEach(p => RIGHE_AUTO.forEach((f, i) => { const d = dataRaggiunta(p, f); if (d && d >= da && d <= a) out[i]++; }));
  return out;
}

// ── Routine settimanale ──
function lunedi(d) { const x = new Date(d); const g = (x.getDay() + 6) % 7; x.setDate(x.getDate() - g); x.setHours(12, 0, 0, 0); return x; }
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const lab = d => d.toLocaleDateString("it-IT", { day: "numeric", month: "short" });

function Routine({ vals, setVal, openCard, mine, team, auth }) {
  const [off, setOff] = useState(0);
  const [nomi, setNomi] = useState([]);
  useEffect(() => {
    sbFetch("/rest/v1/lista_nomi?select=created_at&user_id=eq." + auth.userId + "&limit=5000", { _token: auth.token }).then(r => setNomi((r || []).map(x => String(x.created_at || "").slice(0, 10)))).catch(() => {});
  }, [auth.userId]);
  const mon = useMemo(() => { const m = lunedi(new Date()); m.setDate(m.getDate() + off * 7); return m; }, [off]);
  const sun = new Date(mon); sun.setDate(sun.getDate() + 6);
  const wk = iso(mon);
  const da = iso(mon), a = iso(sun);
  const auto = useMemo(() => {
    const tu = [...contaSettimana(mine, da, a), nomi.filter(d => d >= da && d <= a).length];
    const sx = contaSettimana((team || []).filter(p => p._leg === "sinistra"), da, a);
    const dx = contaSettimana((team || []).filter(p => p._leg === "destra"), da, a);
    const tm = contaSettimana(team, da, a); // tutto il team, anche chi non ha ancora una gamba
    return { me: tu, sx: [...sx, null], dx: [...dx, null], tm: [...tm, null] };
  }, [mine, team, nomi, da, a]);
  const fatti = ROUTINE_CHECK.filter(r => vals["w:" + wk + ":c:" + r.id]).length;
  const num = (k, v) => setVal(k, v.replace(/[^0-9]/g, ""));
  const inp = { width: "100%", boxSizing: "border-box", padding: "8px 10px", borderRadius: 9, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15, fontWeight: 700, textAlign: "center" };
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12 }}>
        <button onClick={() => setOff(off - 1)} style={chip(false)}>‹</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Settimana {lab(mon)} – {lab(sun)}</div>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{off === 0 ? "Questa settimana" : off === -1 ? "Settimana scorsa" : off > 0 ? "Futura" : ""}</div>
        </div>
        <button onClick={() => setOff(off + 1)} style={chip(false)}>›</button>
      </div>

      <div style={{ ...box, padding: 14, marginBottom: 14 }}>
        <div style={{ fontWeight: 800, marginBottom: 2 }}>📊 Execution Tracker</div>
        <div style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 10 }}>Se non conosci questi numeri, non hai un business vero!!</div>
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr repeat(4,1fr)", gap: 6, alignItems: "center", fontSize: 11.5, fontWeight: 800, color: "var(--muted)", marginBottom: 6 }}>
          <span></span><span style={{ textAlign: "center" }}>TU</span><span style={{ textAlign: "center" }}>TEAM</span><span style={{ textAlign: "center" }}>⬅️ SX</span><span style={{ textAlign: "center" }}>DX ➡️</span>
        </div>
        {TRACKER_VOCI.map((v, i) => (
          <div key={v} style={{ display: "grid", gridTemplateColumns: "1.25fr repeat(4,1fr)", gap: 6, alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 13.5, lineHeight: 1.2 }}>{v}</span>
            {["me", "tm", "sx", "dx"].map(col => {
              const k = "w:" + wk + ":" + col + ":" + i; const au = auto[col][i]; const manuale = vals[k] !== undefined;
              return <input key={col} inputMode="numeric" value={manuale ? vals[k] : (au === null ? "" : String(au))} placeholder={au === null ? "—" : "0"}
                onChange={e => { const t = e.target.value.replace(/[^0-9]/g, ""); setVal(k, t); }}
                title={manuale ? "Modificato a mano (svuota il campo per tornare al valore automatico)" : (au === null ? "Da inserire a mano" : "Calcolato dal CRM")}
                style={{ ...inp, padding: "8px 2px", fontSize: 14.5, color: manuale ? "var(--text)" : (au === null ? "var(--text)" : "var(--a1)"), borderColor: manuale ? GOLD : "var(--border)" }} />;
            })}
          </div>))}
        <div style={{ fontSize: 11.5, color: "var(--muted)", lineHeight: 1.5, marginTop: 8 }}>
          <b style={{ color: "var(--a1)" }}>Numeri colorati</b> = calcolati dal CRM (prospect della settimana). Puoi scrivere sopra per correggerli (diventano con bordo oro): svuota il campo per tornare al valore automatico.<br />
          TEAM = tutto il team, anche chi non ha ancora una gamba assegnata (quindi può essere più di SX + DX).<br />Inviti = nuovi prospect · Presentazioni = arrivati a FUP1 · Follow-up = arrivati a FUP2 · Nuovi contatti = nomi aggiunti in Lista Nomi (solo i tuoi; per il team scrivi tu).
        </div>
      </div>

      <div style={{ ...box, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
          <div style={{ fontWeight: 800 }}>✅ Checklist della settimana</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: fatti === ROUTINE_CHECK.length ? "#22c55e" : "var(--muted)" }}>{fatti}/{ROUTINE_CHECK.length}</div>
        </div>
        <div style={{ height: 6, borderRadius: 6, background: "var(--border)", marginBottom: 12, overflow: "hidden" }}>
          <div style={{ width: (fatti / ROUTINE_CHECK.length * 100) + "%", height: "100%", background: "linear-gradient(90deg,var(--a1),var(--a2))", transition: "width .25s" }} />
        </div>
        {ROUTINE_CHECK.map(r => { const k = "w:" + wk + ":c:" + r.id; const on = !!vals[k]; return (
          <div key={r.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0", borderTop: "1px solid var(--border)" }}>
            <input type="checkbox" checked={on} onChange={e => setVal(k, e.target.checked ? "1" : "")} style={{ marginTop: 3, width: 18, height: 18, accentColor: "var(--a1)" }} />
            <div style={{ flex: 1, fontSize: 14.5, lineHeight: 1.4, textDecoration: on ? "line-through" : "none", opacity: on ? .65 : 1 }}>{r.t}</div>
            <button onClick={() => openCard(r.card)} title="Apri la scheda" style={{ border: "none", background: "transparent", color: "var(--a1)", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>Scheda ›</button>
          </div>); })}
      </div>

      <div style={{ ...box, padding: 14, marginTop: 14 }}>
        <div style={{ fontWeight: 800, marginBottom: 6 }}>🗓️ Ogni 3 mesi</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => openCard("b-kpi-team")} style={chip(false)}>KPI — Team check</button>
          <button onClick={() => openCard("b-kpi-self")} style={chip(false)}>KPI — Self check</button>
        </div>
      </div>
    </div>
  );
}

export function PlaybookView({ auth, mine, team }) {
  const { vals, setVal, mode } = usePlaybookStore(auth);
  const [tab, setTab] = useState("sit");
  const [q, setQ] = useState("");
  const [sit, setSit] = useState(null);
  const [aperte, setAperte] = useState({});
  const [focus, setFocus] = useState(null);
  const [back, setBack] = useState(null); // da dove arrivo: tab, ricerca e situazione
  const toggle = id => setAperte(a => ({ ...a, [id]: !a[id] }));
  const openCard = id => { setBack({ tab, q, sit }); setFocus(id); setAperte(a => ({ ...a, [id]: true })); setQ(""); setTab("cerca1"); };
  const tornaIndietro = () => { const b = back || { tab: "wb", q: "", sit: null }; setFocus(null); setQ(b.q || ""); setSit(b.sit || null); setTab(b.tab === "cerca1" ? "wb" : b.tab); setBack(null); };

  const indice = useMemo(() => ALL_CARDS.map(c => ({ c, txt: norm(textOf(c)) })), []);
  const risultati = useMemo(() => {
    const t = norm(q.trim()); if (t.length < 2) return [];
    const parole = t.split(/\s+/);
    return indice.filter(x => parole.every(p => x.txt.includes(p))).map(x => x.c);
  }, [q, indice]);

  const sitSel = SITUAZIONI.find(s => s.id === sit);
  const noteSalvate = useMemo(() => {
    const out = [];
    Object.entries(vals).forEach(([k, v]) => {
      if (!v) return;
      const p = k.split(":");
      if (p[0] === "n") { const c = CARD_BY_ID[p[1]]; if (c) { const b = c.corpo[+p[2]]; out.push({ k, c, label: b?.rif || b?.es || "", v }); } }
      else if (p[0] === "f") { const c = CARD_BY_ID[p[1]]; if (c) { const b = c.corpo[+p[2]]; out.push({ k, c, label: (b?.f || [])[+p[3]] || "", v }); } }
    });
    return out;
  }, [vals]);

  const tabs = [["sit", "🧭 Situazioni"], ["wb", "📖 Workbook"], ["rt", "✅ Routine"], ["note", "✍️ Le mie note" + (noteSalvate.length ? " (" + noteSalvate.length + ")" : "")]];
  const mostraRisultati = q.trim().length >= 2;
  const focusCard = focus && CARD_BY_ID[focus];

  return (
    <div className="page-wrap" style={{ maxWidth: 820, margin: "0 auto", padding: "1.2rem 1rem 6rem" }}>
      <div style={{ marginBottom: 12 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>📘 Playbook</h1>
        <div style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 2 }}>Leadership Day Workbook · JTD · Volume 1 — tutto a portata di mano</div>
      </div>

      <input value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 Cerca: mollare, feedback, spillover, follow-up…"
        style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--bg2, var(--bg))", color: "var(--text)", fontSize: 15, marginBottom: 12 }} />

      {!mostraRisultati && (
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 10 }}>
          {tabs.map(([id, l]) => <button key={id} onClick={() => { setTab(id); setSit(null); setFocus(null); }} style={chip(tab === id)}>{l}</button>)}
        </div>)}

      {mostraRisultati && (
        <div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>{risultati.length} {risultati.length === 1 ? "risultato" : "risultati"}</div>
          {risultati.length === 0 && <div style={{ ...box, padding: 16, color: "var(--muted)" }}>Nessuna scheda trovata. Prova con un’altra parola.</div>}
          {risultati.map(c => <CardView key={c.id} card={c} vals={vals} setVal={setVal} open={!!aperte[c.id]} onToggle={() => toggle(c.id)} mostraSezione />)}
        </div>)}

      {!mostraRisultati && tab === "cerca1" && focusCard && (
        <div>
          <button onClick={tornaIndietro} style={{ ...chip(false), marginBottom: 10 }}>← Indietro</button>
          <CardView card={{ ...focusCard }} vals={vals} setVal={setVal} open={true} onToggle={() => {}} mostraSezione />
        </div>)}

      {!mostraRisultati && tab === "sit" && !sitSel && (
        <div>
          <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 10 }}>Cosa sta succedendo? Tocca la situazione e trovi subito cosa fare.</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 10 }}>
            {SITUAZIONI.map(s => (
              <button key={s.id} onClick={() => { setSit(s.id); setAperte(a => { const n = { ...a }; s.cards.forEach((id, i) => { n[id] = i === 0; }); return n; }); }}
                style={{ ...box, textAlign: "left", padding: "13px 14px", cursor: "pointer", color: "var(--text)", display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 26 }}>{s.e}</span>
                <span><span style={{ display: "block", fontWeight: 800, fontSize: 14.5, lineHeight: 1.25 }}>{s.q}</span>
                  <span style={{ display: "block", fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}>{s.d}</span></span>
              </button>))}
          </div>
        </div>)}

      {!mostraRisultati && tab === "sit" && sitSel && (
        <div>
          <button onClick={() => setSit(null)} style={{ ...chip(false), marginBottom: 10 }}>← Tutte le situazioni</button>
          <h2 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 900 }}>{sitSel.e} {sitSel.q}</h2>
          {sitSel.cards.map(id => CARD_BY_ID[id] && <CardView key={id} card={CARD_BY_ID[id]} vals={vals} setVal={setVal} open={!!aperte[id]} onToggle={() => toggle(id)} mostraSezione />)}
        </div>)}

      {!mostraRisultati && tab === "wb" && (
        <div>
          {SEZIONI.map(s => (
            <div key={s.id} style={{ marginBottom: 18 }}>
              <div style={{ fontWeight: 900, fontSize: 16.5, margin: "6px 2px 8px" }}>{s.emoji} {s.titolo}</div>
              {s.cards.map(c => <CardView key={c.id} card={{ ...c, sezione: s.titolo }} vals={vals} setVal={setVal} open={!!aperte[c.id]} onToggle={() => toggle(c.id)} />)}
            </div>))}
        </div>)}

      {!mostraRisultati && tab === "rt" && <Routine vals={vals} setVal={setVal} openCard={openCard} mine={mine} team={team} auth={auth} />}

      {!mostraRisultati && tab === "note" && (
        <div>
          {noteSalvate.length === 0 && <div style={{ ...box, padding: 16, color: "var(--muted)", lineHeight: 1.5 }}>Qui compaiono le tue riflessioni ed esercizi compilati. Aprile da una scheda del Workbook e scrivi: restano salvate.</div>}
          {noteSalvate.map(n => (
            <div key={n.k} style={{ ...box, padding: 14, marginBottom: 10 }}>
              <button onClick={() => openCard(n.c.id)} style={{ border: "none", background: "transparent", padding: 0, color: "var(--a1)", fontWeight: 800, fontSize: 13, cursor: "pointer", marginBottom: 4 }}>{n.c.t} ›</button>
              {n.label && <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>{n.label}</div>}
              <div style={{ fontSize: 14.5, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{n.v}</div>
            </div>))}
        </div>)}

      <div style={{ marginTop: 24, fontSize: 11.5, color: "var(--muted)", textAlign: "center", lineHeight: 1.5 }}>
        Materiale del Leadership Day Workbook JTD · uso interno del team Digital Legacy
        {mode === "local" && <div style={{ color: "#f59e0b", marginTop: 4 }}>Le tue note sono salvate solo su questo dispositivo (manca la tabella sul database).</div>}
      </div>
    </div>
  );
}

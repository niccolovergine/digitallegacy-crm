import { useState } from "react";

// % che XConnectly paga su ogni livello di profondità (solo affiliate contano come livello)
export const XC_CPA = 220; // $ una tantum per cliente eToro qualificato
export const XC_PERC = { 1:40, 2:20, 3:15, 4:15, 5:10 };

// eToro conteggia il 15 del mese i depositi del mese precedente e li paga verso il 20.
// Se un deposito non risulta pagato oltre il 20 del mese dopo, lo segnaliamo "in ritardo". (Cambia qui se cambia la regola.)
export const XC_GIORNO_PAGAMENTO = 20;
const isoLocal = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function scadenzaPagamento(dataDeposito) {
  const [y,m] = String(dataDeposito||"").slice(0,10).split("-").map(Number);
  if (!y || !m) return null;
  return (m===12?y+1:y)+"-"+String(m===12?1:m+1).padStart(2,"0")+"-"+String(XC_GIORNO_PAGAMENTO).padStart(2,"0");
}
const giorniOltre = (scad, oggi) => Math.floor((Date.parse(oggi+"T12:00:00")-Date.parse(scad+"T12:00:00"))/86400000);

const card = { background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:16 };
const inp  = { padding:"6px 8px", fontSize:12.5, borderRadius:8, minWidth:0 };


// "iscritto da": mostra lo sponsor e permette di correggerlo con quello vero di XConnectly
function SponsorEdit({ nome, corretto, options, onPick }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState("");
  const [msg, setMsg] = useState("");
  const b = { background:"none", border:"none", cursor:"pointer", fontFamily:"inherit", fontSize:11.5, fontWeight:700, color:"var(--a2)", padding:0 };
  function conferma() {
    const norm = x => String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
    const t = norm(txt);
    if (!t) { setMsg("Scrivi un nome"); return; }
    const hit = options.filter(o => norm(o.label) === t);
    const parole = t.split(" ");
    const part = hit.length ? hit : options.filter(o => parole.every(w => norm(o.label).includes(w)));
    if (part.length === 0) { setMsg("Nessuno con questo nome"); return; }
    if (part.length > 1) { setMsg("Più persone: scegli dalla lista"); return; }
    onPick(part[0].id); setOpen(false); setTxt(""); setMsg("");
  }
  return (
    <div>
      <div style={{fontSize:11.5,color:"var(--muted)"}}>
        {"iscritto da "+nome}{" "}
        {!open && <button style={b} onClick={()=>setOpen(true)}>{"✏️ cambia"}</button>}
      </div>
      {corretto && !open && <div style={{fontSize:11,color:"#059669",fontWeight:700}}>{"✔ Sponsor corretto da te"}</div>}
      {open && (
        <div style={{marginTop:6,display:"flex",flexDirection:"column",gap:6,maxWidth:300}}>
          <div style={{fontSize:11.5,fontWeight:700,color:"var(--text)"}}>{"Chi l'ha iscritto su XConnectly?"}</div>
          <input list="xc-sponsor-list" value={txt} onChange={e=>{setTxt(e.target.value);setMsg("");}} placeholder="Scrivi il nome e scegli" style={inp} autoFocus />
          <datalist id="xc-sponsor-list">{options.map(o=><option key={o.id} value={o.label} />)}</datalist>
          {msg && <div style={{fontSize:11.5,color:"#dc2626",fontWeight:700}}>{msg}</div>}
          <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
            <button onClick={conferma} style={{...b,color:"#fff",background:"var(--a1)",padding:"5px 12px",borderRadius:8}}>Salva</button>
            <button onClick={()=>{setOpen(false);setMsg("");}} style={{...b,color:"var(--muted)"}}>Annulla</button>
            {corretto && <button onClick={()=>{onPick(null);setOpen(false);setMsg("");}} style={b}>{"↩︎ Torna automatico"}</button>}
          </div>
        </div>
      )}
    </div>
  );
}

// data sempre gg/mm/aaaa (il campo "date" del browser cambia ordine in base alla lingua del computer e fa confondere giorno e mese)
function DataIT({ value, onSave, style }) {
  const toIt = v => { const [y,m,g] = String(v||"").slice(0,10).split("-"); return (y&&m&&g) ? g+"/"+m+"/"+y : ""; };
  const [txt, setTxt] = useState(toIt(value));
  const [err, setErr] = useState(false);
  const last = toIt(value);
  if (last !== txt && !err && document.activeElement?.dataset?.dataIt !== "1") { setTimeout(()=>setTxt(last),0); }
  function commit() {
    const t = txt.trim();
    if (!t) { setErr(false); if (value) onSave(null); return; }
    const m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    const g = m && +m[1], mo = m && +m[2], y = m && +m[3];
    const ok = m && mo>=1 && mo<=12 && g>=1 && g<=new Date(y,mo,0).getDate();
    if (!ok) { setErr(true); return; }
    setErr(false);
    const iso = y+"-"+String(mo).padStart(2,"0")+"-"+String(g).padStart(2,"0");
    setTxt(String(g).padStart(2,"0")+"/"+String(mo).padStart(2,"0")+"/"+y);
    if (iso !== String(value||"").slice(0,10)) onSave(iso);
  }
  // se giorno e mese si possono scambiare (es. 09/11 <-> 11/09) mostro il tasto per invertirli
  const [vy,vm,vd] = String(value||"").slice(0,10).split("-").map(Number);
  const scambiabile = !!(vy && vm && vd && vd<=12 && vd!==vm);
  const inverti = () => onSave(vy+"-"+String(vd).padStart(2,"0")+"-"+String(vm).padStart(2,"0"));
  return <span style={{display:"inline-flex",gap:6,alignItems:"center"}}>
    <input data-data-it="1" inputMode="numeric" placeholder="gg/mm/aaaa" value={txt} onChange={e=>setTxt(e.target.value)} onBlur={commit}
      onKeyDown={e=>{ if(e.key==="Enter") e.target.blur(); }} title={err?"Scrivi la data come gg/mm/aaaa, per esempio 09/11/2026":"gg/mm/aaaa"}
      style={{...style, borderColor: err?"#dc2626":undefined}} />
    {scambiabile && <button type="button" onClick={inverti} title={"Scambia giorno e mese: diventa "+String(vm).padStart(2,"0")+"/"+String(vd).padStart(2,"0")+"/"+vy}
      style={{background:"none",border:"1px solid var(--border2)",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:700,color:"var(--a2)",padding:"4px 8px"}}>⇄ inverti</button>}
  </span>;
}

// 🔍 Verifica con XConnectly: confronta quello che mostra XConnectly (solo numeri per tier) con quello che prevede il CRM
function VerificaXC({ affPerTier, depositi, usd }) {
  const KEY = "dl_xcver";
  const base = { open:false, chips:["","","","",""], mese:"", prima:true, euro:["","","","",""] };
  const [st, setSt] = useState(() => { try { return { ...base, ...JSON.parse(localStorage.getItem(KEY)||"{}") }; } catch(e) { return base; } });
  const upd = patch => setSt(o => { const n = { ...o, ...patch }; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch(e){} return n; });
  const setArr = (k,i,v) => upd({ [k]: st[k].map((x,j)=>j===i?v:x) });
  const num = v => (v===""||v==null) ? null : Number(String(v).replace(",","."));
  const T = [1,2,3,4,5];
  const th = { textAlign:"left", fontSize:10.5, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", letterSpacing:.6, padding:"4px 8px" };
  const td = { padding:"5px 8px", fontSize:13, color:"var(--text)", verticalAlign:"top" };

  // mese dei depositi da confrontare
  const meseDep = (() => {
    if (!st.mese) return "";
    if (!st.prima) return st.mese;
    const [y,m] = st.mese.split("-").map(Number);
    return (m===1?y-1:y)+"-"+String(m===1?12:m-1).padStart(2,"0");
  })();
  const depMese = meseDep ? depositi.filter(d => String(d.data||"").slice(0,7)===meseDep) : [];
  const crmN = l => depMese.filter(d=>d.lvl===l).length;
  const xcN = i => { const e = num(st.euro[i]); return e==null ? null : Math.round(e/(XC_CPA*XC_PERC[i+1]/100)); };
  const haEuro = st.euro.some(x=>x!=="");

  // dove XConnectly ha più persone di quelle del CRM e dove ne ha meno → possibile persona spostata
  const delta = T.map((l,i) => xcN(i)==null ? null : xcN(i) - crmN(l));
  const piu = T.filter((l,i)=>delta[i]>0), meno = T.filter((l,i)=>delta[i]<0);

  return (
    <div style={{...card,padding:"12px 16px",margin:"0 0 16px"}}>
      <button onClick={()=>upd({open:!st.open})} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:800,fontSize:14,color:"var(--text)",padding:0,width:"100%",textAlign:"left"}}>
        {(st.open?"▾ ":"▸ ")+"🔍 Verifica con XConnectly"}
        <span style={{fontWeight:500,fontSize:12,color:"var(--muted)",marginLeft:8}}>XConnectly non ti dice chi ti ha pagato: qui confronti i suoi numeri con il CRM</span>
      </button>
      {st.open && (
        <div style={{marginTop:12,fontSize:13,color:"var(--text)",lineHeight:1.55}}>
          <div style={{fontWeight:800,marginBottom:4}}>1 · Struttura: quanti affiliate hai per livello</div>
          <div style={{color:"var(--muted)",fontSize:12,marginBottom:6}}>Scrivi i numeri che vedi su XConnectly, pagina Organisation (Tier 1, Tier 2…). Se non tornano, nel CRM c'è qualcuno segnato al livello sbagliato (o manca un affiliate).</div>
          <table style={{borderCollapse:"collapse",width:"100%",maxWidth:620}}>
            <thead><tr><th style={th}>Livello</th><th style={th}>XConnectly</th><th style={th}>CRM</th><th style={th}>Esito</th><th style={th}>Chi sono nel CRM</th></tr></thead>
            <tbody>{T.map((l,i)=>{ const x = num(st.chips[i]); const c = affPerTier[l]||[]; const ok = x!=null && x===c.length;
              return (<tr key={l} style={{borderTop:"1px solid var(--border)"}}>
                <td style={td}><b>{"Tier "+l}</b></td>
                <td style={td}><input type="number" min="0" value={st.chips[i]} onChange={e=>setArr("chips",i,e.target.value)} style={{...inp,width:64}} /></td>
                <td style={td}><b>{c.length}</b></td>
                <td style={{...td,fontWeight:800,color:x==null?"var(--muted)":ok?"#059669":"#dc2626"}}>{x==null?"—":ok?"✅ torna":(x>c.length?"❌ XC ne ha "+(x-c.length)+" in più":"❌ XC ne ha "+(c.length-x)+" in meno")}</td>
                <td style={{...td,fontSize:12,color:"var(--muted)"}}>{c.length ? c.join(", ") : "—"}</td>
              </tr>); })}</tbody>
          </table>

          <div style={{fontWeight:800,margin:"16px 0 4px"}}>2 · Pagamento mensile eToro: quante persone per livello</div>
          <div style={{color:"var(--muted)",fontSize:12,marginBottom:6}}>Su XConnectly, Payouts → periodo mensile → "Tier Summary": scrivi i $ di ogni tier. Dai $ ricavo quante persone sono (ogni persona vale $88 al Tier 1, $44 al 2, $33 al 3 e al 4, $22 al 5).</div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:8}}>
            <label style={{fontSize:12.5}}>Mese del pagamento: <input type="month" value={st.mese} onChange={e=>upd({mese:e.target.value})} style={{...inp,width:150}} /></label>
            <label style={{fontSize:12.5,display:"flex",gap:6,alignItems:"center"}}>Conta i depositi di:
              <select value={st.prima?"prima":"stesso"} onChange={e=>upd({prima:e.target.value==="prima"})} style={{...inp}}>
                <option value="prima">il mese prima (come dice eToro)</option>
                <option value="stesso">lo stesso mese</option>
              </select>
            </label>
          </div>
          <table style={{borderCollapse:"collapse",width:"100%",maxWidth:700}}>
            <thead><tr><th style={th}>Livello</th><th style={th}>$ su XConnectly</th><th style={th}>Persone (da $)</th><th style={th}>Attese dal CRM</th><th style={th}>Esito</th></tr></thead>
            <tbody>{T.map((l,i)=>{ const n = xcN(i); const c = crmN(l); const ok = n!=null && n===c;
              return (<tr key={l} style={{borderTop:"1px solid var(--border)"}}>
                <td style={td}><b>{"Tier "+l}</b> <span style={{color:"var(--muted)",fontSize:11.5}}>{usd(XC_CPA*XC_PERC[l]/100)+" a testa"}</span></td>
                <td style={td}><input type="number" min="0" step="0.01" value={st.euro[i]} onChange={e=>setArr("euro",i,e.target.value)} style={{...inp,width:84}} /></td>
                <td style={td}>{n==null?"—":<b>{n}</b>}</td>
                <td style={td}>{meseDep?<b>{c}</b>:"—"}</td>
                <td style={{...td,fontWeight:800,color:n==null||!meseDep?"var(--muted)":ok?"#059669":"#dc2626"}}>{n==null||!meseDep?"—":ok?"✅ torna":"❌ "+(n>c?"+":"")+(n-c)}</td>
              </tr>); })}</tbody>
          </table>

          {!meseDep && <div style={{marginTop:8,fontSize:12,color:"var(--muted)"}}>Scegli il mese del pagamento per vedere il confronto.</div>}
          {meseDep && (
            <div style={{marginTop:10}}>
              <div style={{fontSize:12,color:"var(--muted)",marginBottom:6}}>{"Depositi eToro nel CRM datati "+meseDep+": "+depMese.length+" (solo quelli che ti pagano, livelli 1-5)."}</div>
              {haEuro && piu.length===0 && meno.length===0 && <div style={{background:"#10b98118",border:"1px solid #10b98155",borderRadius:10,padding:"8px 12px",fontWeight:700}}>✅ I numeri per livello tornano: XConnectly sta pagando come prevede il CRM.</div>}
              {haEuro && (piu.length>0 || meno.length>0) && (
                <div style={{background:"#dc262612",border:"1px solid #dc262655",borderRadius:10,padding:"8px 12px"}}>
                  <b>Non tornano.</b>{" "}
                  {piu.length>0 && meno.length>0
                    ? "XConnectly conta persone in più al "+piu.map(l=>"Tier "+l).join(", ")+" e in meno al "+meno.map(l=>"Tier "+l).join(", ")+": probabilmente qualcuno è pagato a un livello diverso dal CRM. I sospetti sono questi:"
                    : (piu.length>0 ? "XConnectly paga più persone di quelle del CRM al "+piu.map(l=>"Tier "+l).join(", ")+": c'è un deposito che il CRM non ha (o ha in un altro mese)." : "XConnectly paga meno persone di quelle del CRM al "+meno.map(l=>"Tier "+l).join(", ")+": qualcuno non è stato ancora pagato (o è in un altro mese).")}
                  {meno.map(l=>(
                    <div key={l} style={{marginTop:6,fontSize:12.5}}>{"Persone che il CRM mette al Tier "+l+": "}<b>{depMese.filter(d=>d.lvl===l).map(d=>d.nome).join(", ")||"—"}</b></div>
                  ))}
                </div>
              )}
              {depMese.length>0 && (
                <details style={{marginTop:8}}><summary style={{cursor:"pointer",fontSize:12,fontWeight:700,color:"var(--a2)"}}>Vedi tutti i depositi del mese</summary>
                  <div style={{fontSize:12.5,marginTop:4}}>{depMese.sort((a,b)=>a.lvl-b.lvl).map((d,i)=><div key={i}>{"Tier "+d.lvl+" · "+d.nome+" · "+String(d.data).split("-").reverse().join("/")+(d.pagato?" · pagato"+(d.lp?" a livello "+d.lp:""):" · non pagato")}</div>)}</div>
                </details>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function XCView({ auth, allProfiles, downline, clienti, rows, onSave, spill, onSpill, leaderIds }) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("tutti"); // tutti | affiliate | depositanti | controllare | ritardo | spillover

  const nome = m => (((m.nome||m.email||"")+" "+(m.cognome||"")).trim()) || "—";
  const byId = {};
  (allProfiles||[]).forEach(p => { byId[p.id] = { id:p.id, nome:nome(p), sponsor:p.upline_id||p.positioned_under||null }; });
  (downline||[]).forEach(p => { byId[p.id] = { id:p.id, nome:nome(p), sponsor:p.upline_id||p.positioned_under||null }; });
  (clienti||[]).forEach(c => { byId[c.id] = { id:c.id, nome:nome(c), sponsor:c.positionedUnder||null }; });
  byId[auth.userId] = byId[auth.userId] || { id:auth.userId, nome:"Tu", sponsor:null };

  const parentOf = id => {
    const p = (allProfiles||[]).find(x=>x.id===id) || (downline||[]).find(x=>x.id===id);
    if (p) return p.positioned_under || p.upline_id || null;
    const c = (clienti||[]).find(x=>x.id===id);
    return c ? (c.positionedUnder||null) : null;
  };
  const marked = (mid, lid) => (spill||[]).some(x=>x.member_id===mid && x.leader_id===lid);
  // leader che stanno tra me e la persona (lungo il posizionamento)
  function leadersSotto(id) {
    const out = []; let cur = parentOf(id), g = 0;
    while (cur && cur !== auth.userId && g++ < 60) { if ((leaderIds||new Set()).has(cur)) out.push(cur); cur = parentOf(cur); }
    return out;
  }
  const rowOf = id => (rows||[]).find(r => r.member_id===id) || {};
  const isAff = id => id===auth.userId || !!rowOf(id).affiliate;
  // sponsor usato per i livelli: se un leader ha corretto "iscritto da", vale quello; altrimenti la persona sopra nel CRM
  const sponsorOf = id => rowOf(id).sponsor_xc || byId[id]?.sponsor || null;

  const attivi = [
    ...(downline||[]).filter(m => m.attivo!==false),
    ...(clienti||[]).filter(c => c.attivo!==false),
  ].filter((m,i,a) => m.id!==auth.userId && a.findIndex(x=>x.id===m.id)===i);

  // livello atteso: conto solo gli affiliate tra me e il depositante, lungo la linea di sponsorizzazione
  function livello(id) {
    let cur = sponsorOf(id), steps = 0, between = 0, guard = 0;
    const chain = [];
    while (cur && guard++ < 60) {
      steps++;
      if (cur === auth.userId) return { ok:true, nominale:steps, atteso:1+between, chain };
      const n = byId[cur]; if (!n) break;
      chain.push(n.nome + (isAff(cur) ? " (affiliate)" : ""));
      if (isAff(cur)) between++;
      cur = sponsorOf(cur);
    }
    return { ok:false };
  }

  const sponsorOpts = (() => {
    const mioNome = (byId[auth.userId]?.nome && byId[auth.userId].nome!=="Tu") ? byId[auth.userId].nome : (auth.profile ? nome(auth.profile) : "");
    const tutti = [{ id:auth.userId, nome:(mioNome||"Io")+" (tu)" }, ...(allProfiles||[]).map(m=>({id:m.id,nome:nome(m)})), ...(downline||[]).map(m=>({id:m.id,nome:nome(m)})), ...(clienti||[]).map(c=>({id:c.id,nome:nome(c)}))]
      .filter((m,i,a)=>m.id && a.findIndex(x=>x.id===m.id)===i);
    const conta = {}; tutti.forEach(t=>{ conta[t.nome]=(conta[t.nome]||0)+1; });
    return tutti.map(t=>({ id:t.id, label: conta[t.nome]>1 ? t.nome+" ("+t.id.slice(0,4)+")" : t.nome })).sort((a,b)=>a.label.localeCompare(b.label));
  })();

  const OGGI = isoLocal(new Date());
  const list = attivi.map(m => {
    const r = rowOf(m.id);
    const dep = !!(r.etoro || r.broker);
    const lv = livello(m.id);
    const strano = dep && lv.ok && lv.nominale !== lv.atteso;
    const pagatoGiusto = !!(r.etoro_pagato && r.etoro_livello_pagato && Number(r.etoro_livello_pagato) === lv.atteso);
    const controllato = !!r.controllato || pagatoGiusto;       // già verificato su XConnectly
    const diverso = strano && !controllato;                    // da controllare davvero
    const sotto = leadersSotto(m.id);
    const passato = sotto.length>0 && sotto.every(l=>marked(m.id,l));   // i leader sotto di me l'hanno passato a me
    // "in mano a": il primo leader (dal basso) che non l'ha passato su
    const inMano = sotto.find(l=>!marked(m.id,l)) || null;
    const mioSpill = marked(m.id, auth.userId);
    // pagamento eToro in ritardo? (solo se è un deposito che ti deve pagare: livello 1-5)
    const paga = lv.ok && lv.atteso<=5;
    const scad = (r.etoro && !r.etoro_pagato && r.etoro_data) ? scadenzaPagamento(r.etoro_data) : null;
    const ritardo = (scad && paga) ? Math.max(0, giorniOltre(scad, OGGI)) : 0;
    const senzaData = !!(r.etoro && !r.etoro_pagato && !r.etoro_data && paga);
    return { m, r, dep, lv, diverso, strano, controllato, pagatoGiusto, sotto, passato, inMano, mioSpill, scad, ritardo, senzaData };
  });

  const attiviLista = list.filter(x=>!x.mioSpill);
  const nSpill = list.filter(x=>x.mioSpill).length;
  const nAff  = attiviLista.filter(x=>x.r.affiliate).length;
  const quota = x => (x.lv.ok && x.lv.atteso<=5) ? XC_CPA*XC_PERC[x.lv.atteso]/100 : 0;
  const etDaPagare = attiviLista.filter(x=>x.r.etoro && !x.r.etoro_pagato);
  const etPagati   = attiviLista.filter(x=>x.r.etoro && x.r.etoro_pagato);
  const nEt   = etDaPagare.length;
  const eurDa = etDaPagare.reduce((a,x)=>a+quota(x),0);
  const eurIn = etPagati.reduce((a,x)=>a+quota(x),0);
  const fmt$ = n => "$"+(Math.round(n*100)/100).toLocaleString("it-IT");
  const nBr   = attiviLista.filter(x=>x.r.broker).length;
  const nCtrl = attiviLista.filter(x=>x.diverso).length;
  const inRitardo = attiviLista.filter(x=>x.ritardo>0);
  const nRit = inRitardo.length;
  const eurRit = inRitardo.reduce((a,x)=>a+quota(x),0);
  const nSenzaData = attiviLista.filter(x=>x.senzaData).length;

  // dati per la verifica con XConnectly
  const affPerTier = {};
  attiviLista.filter(x=>x.r.affiliate && x.lv.ok && x.lv.atteso<=5).forEach(x=>{ (affPerTier[x.lv.atteso] = affPerTier[x.lv.atteso]||[]).push(nome(x.m)); });
  const depositiVer = attiviLista.filter(x=>x.r.etoro && x.lv.ok && x.lv.atteso<=5).map(x=>({ nome:nome(x.m), data:x.r.etoro_data||"", lvl:x.lv.atteso, pagato:!!x.r.etoro_pagato, lp:x.r.etoro_livello_pagato?Number(x.r.etoro_livello_pagato):null }));

  const ql = q.trim().toLowerCase();
  const shown = (tab==="spillover" ? list.filter(x=>x.mioSpill) : attiviLista).filter(x =>
    (!ql || nome(x.m).toLowerCase().includes(ql) || (x.r.email||"").toLowerCase().includes(ql)) &&
    (tab==="tutti" || tab==="spillover" || (tab==="affiliate" && x.r.affiliate) || (tab==="depositanti" && x.dep) || (tab==="controllare" && x.diverso) || (tab==="ritardo" && x.ritardo>0))
  ).sort((a,b)=> (b.dep-a.dep) || nome(a.m).localeCompare(nome(b.m)));

  // ---------- REPORT (solo eToro: il broker paga sul volume e non si può controllare) ----------
  const perc = l => XC_PERC[l] || 0;
  const usd = n => "$"+(Math.round(n*100)/100).toLocaleString("it-IT");
  const dataIt = d => { if(!d) return "—"; const [y,m,g]=String(d).split("-"); return g&&m&&y ? g+"/"+m+"/"+y : d; };
  function costruisciReport() {
    const righe = attiviLista.filter(x=>x.r.etoro && x.lv.ok).map(x=>{
      const atteso = x.lv.atteso, qAtt = atteso<=5 ? XC_CPA*perc(atteso)/100 : 0;
      const lp = x.r.etoro_livello_pagato ? Number(x.r.etoro_livello_pagato) : null;
      const qPag = lp ? XC_CPA*perc(lp)/100 : null;
      const mancano = (x.r.etoro_pagato && lp && qPag < qAtt) ? qAtt - qPag : 0;
      const sbagliato = !!(x.r.etoro_pagato && lp && lp !== atteso);
      return { nome:nome(x.m), email:x.r.email||"", data:x.r.etoro_data||"", pagato:!!x.r.etoro_pagato, lp, atteso, nominale:x.lv.nominale, qAtt, qPag, mancano, sbagliato,
               mancaLivello: !!(x.r.etoro_pagato && !lp), ritardo:x.ritardo, scad:x.scad };
    });
    const gruppi = [1,2,3,4,5,6].map(l=>({ l, righe: righe.filter(r=> (r.atteso<=5?r.atteso:6)===l).sort((a,b)=>String(a.data).localeCompare(String(b.data))) }));
    const pagati = righe.filter(r=>r.pagato), daPagare = righe.filter(r=>!r.pagato), sbagl = righe.filter(r=>r.sbagliato);
    return {
      leader: (byId[auth.userId]?.nome && byId[auth.userId].nome!=="Tu") ? byId[auth.userId].nome : (auth.profile ? nome(auth.profile) : "Leader"),
      oggi: new Date().toLocaleDateString("it-IT"),
      righe, gruppi, pagati, daPagare, sbagl,
      totAtteso: righe.reduce((a,r)=>a+r.qAtt,0),
      totDaPagare: daPagare.reduce((a,r)=>a+r.qAtt,0),
      totPagatoAtteso: pagati.reduce((a,r)=>a+r.qAtt,0),
      totMancano: sbagl.reduce((a,r)=>a+r.mancano,0),
      ritardati: daPagare.filter(r=>r.ritardo>0),
      totRitardo: daPagare.filter(r=>r.ritardo>0).reduce((a,r)=>a+r.qAtt,0),
      senzaLivello: righe.filter(r=>r.mancaLivello).length,
      nBroker: attiviLista.filter(x=>x.r.broker).length,
      nSpill: list.filter(x=>x.mioSpill || !x.lv.ok).filter(x=>x.r.etoro).length,
    };
  }
  const esc = t => String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const livTit = l => l<=5 ? "Livello "+l+" · "+perc(l)+"%" : "Oltre il livello 5 · non pagato";
  function testoReport(R) {
    let t = "Verifica pagamenti eToro (CPA) – "+R.leader+" – "+R.oggi+"\n\n";
    t += "Buongiorno, vi scrivo per verificare i pagamenti eToro del mio account. Di seguito i clienti con deposito, il livello a cui dovrebbero essere pagati secondo la struttura (contando solo gli affiliate tra me e il cliente) e, dove già pagati, il livello con cui li ho ricevuti.\n\n";
    if (R.ritardati.length) t += "ATTENZIONE – "+R.ritardati.length+(R.ritardati.length===1?" deposito risulta":" depositi risultano")+(R.ritardati.length===1?" NON PAGATO":" NON PAGATI")+" OLTRE I TEMPI (i depositi di un mese vengono conteggiati il 15 del mese successivo e pagati entro circa il "+XC_GIORNO_PAGAMENTO+"): "+usd(R.totRitardo)+" dovuti. Sono segnati \"IN RITARDO\" qui sotto.\n\n";
    R.gruppi.forEach(g=>{ if(!g.righe.length) return;
      t += livTit(g.l).toUpperCase()+" ("+g.righe.length+")\n";
      g.righe.forEach(r=>{
        t += "- "+r.nome+" – "+(r.email||"email mancante")+" – deposito "+dataIt(r.data)+" – ";
        t += r.pagato ? ("PAGATO"+(r.lp?" a livello "+r.lp:" (livello non indicato)")+(r.sbagliato?" – ERRORE: doveva essere livello "+r.atteso+(r.mancano?" (differenza "+usd(r.mancano)+")":""):"")) : "NON ANCORA PAGATO (dovuto: livello "+r.atteso+")"+(r.ritardo>0?" – IN RITARDO di "+r.ritardo+(r.ritardo===1?" giorno":" giorni")+" (doveva essere pagato entro il "+dataIt(r.scad)+")":"");
        t += "\n";
      });
      t += "\n";
    });
    t += "RIEPILOGO: "+R.righe.length+" depositi eToro, "+R.pagati.length+" pagati, "+R.daPagare.length+" non ancora pagati ("+usd(R.totDaPagare)+" dovuti)"+(R.ritardati.length?", di cui "+R.ritardati.length+" in ritardo ("+usd(R.totRitardo)+")":"")+". ";
    if (R.sbagl.length) t += R.sbagl.length+" pagati a un livello diverso da quello corretto (differenza "+usd(R.totMancano)+"). ";
    t += "\n\nVi chiedo di controllare e riallineare i pagamenti. Grazie.";
    return t;
  }
  function htmlReport(R) {
    const css = "body{font-family:Arial,Helvetica,sans-serif;color:#14162e;margin:28px;font-size:12px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;color:#4f46e5}.sub{color:#555;margin-bottom:14px}.box{display:flex;gap:10px;margin:14px 0}.c{flex:1;border:1px solid #d6d3f0;border-radius:8px;padding:8px 10px}.c b{display:block;font-size:18px}table{width:100%;border-collapse:collapse;margin-bottom:6px}th,td{text-align:left;padding:5px 6px;border-bottom:1px solid #e5e5ef;vertical-align:top}th{font-size:10px;text-transform:uppercase;color:#666}.ok{color:#0b7a55;font-weight:bold}.no{color:#b45309;font-weight:bold}.err{color:#b91c1c;font-weight:bold}.note{color:#555;font-size:11px;margin-top:14px}@media print{body{margin:12mm}}";
    let h = "<!doctype html><html><head><meta charset='utf-8'><title>Report XC – "+esc(R.leader)+"</title><style>"+css+"</style></head><body>";
    h += "<h1>Report XC · pagamenti eToro</h1><div class='sub'>"+esc(R.leader)+" · "+esc(R.oggi)+"</div>";
    h += "<div class='box'><div class='c'>Depositi eToro<b>"+R.righe.length+"</b></div><div class='c'>Già pagati<b>"+R.pagati.length+"</b></div><div class='c'>Non ancora pagati<b>"+R.daPagare.length+"</b>"+esc(usd(R.totDaPagare))+" dovuti</div><div class='c'>In ritardo<b style='color:#dc2626'>"+R.ritardati.length+"</b>"+(R.ritardati.length?esc(usd(R.totRitardo))+" dovuti":"")+"</div><div class='c'>Pagati a livello sbagliato<b>"+R.sbagl.length+"</b>"+(R.sbagl.length?esc(usd(R.totMancano))+" di differenza":"")+"</div></div>";
    R.gruppi.forEach(g=>{
      if (g.l===6 && !g.righe.length) return;
      h += "<h2>"+esc(livTit(g.l))+" – "+g.righe.length+(g.righe.length===1?" persona":" persone")+"</h2>";
      if(!g.righe.length){ h += "<div class='sub'>Nessuno a questo livello.</div>"; return; }
      h += "<table><tr><th>Persona</th><th>Email</th><th>Deposito</th><th>Stato</th><th>Pagato a</th><th>Dovuto</th></tr>";
      g.righe.forEach(r=>{
        h += "<tr><td>"+esc(r.nome)+"</td><td>"+esc(r.email||"manca")+"</td><td>"+esc(dataIt(r.data))+"</td><td class='"+(r.pagato?"ok":"no")+"'>"+(r.pagato?"Pagato":"Da pagare"+(r.ritardo>0?" · <span class='err'>IN RITARDO ("+r.ritardo+" gg)</span>":""))+"</td><td class='"+(r.sbagliato?"err":"")+"'>"+(r.pagato?(r.lp?"L"+r.lp:"non indicato"):"—")+(r.sbagliato&&r.mancano?" (−"+esc(usd(r.mancano))+")":"")+"</td><td>"+(r.atteso<=5?"L"+r.atteso+" · "+esc(usd(r.qAtt)):"—")+"</td></tr>";
      });
      h += "</table>";
    });
    h += "<div class='note'>Livello calcolato contando solo gli affiliate tra te e il cliente, lungo la linea di chi ha iscritto chi. "+(R.senzaLivello?R.senzaLivello+" pagamenti senza livello indicato. ":"")+(R.nSpill?R.nSpill+" depositi eToro esclusi perché spillover. ":"")+(R.nBroker?R.nBroker+" depositi broker non inclusi (pagano sul volume).":"")+"</div></body></html>";
    return h;
  }
  const [copiato, setCopiato] = useState(false);
  function scaricaPdf() {
    const w = window.open("", "_blank");
    if (!w) { window.alert("Il browser ha bloccato la finestra: consenti i popup per questo sito e riprova."); return; }
    w.document.open(); w.document.write(htmlReport(costruisciReport())); w.document.close();
    setTimeout(()=>{ try { w.focus(); w.print(); } catch(e){} }, 400);
  }
  async function copiaEmail() {
    const t = testoReport(costruisciReport());
    try { await navigator.clipboard.writeText(t); }
    catch(e) { const ta=document.createElement("textarea"); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); }
    setCopiato(true); setTimeout(()=>setCopiato(false),2500);
  }

  // ---------- MESSAGGIO PER IL SUPPORT XC (inglese, senza importi, solo email/data/livello) ----------
  const [msgXC, setMsgXC] = useState(null);      // null = chiuso, altrimenti { testo, avvisi }
  const [copiatoXC, setCopiatoXC] = useState(false);
  function costruisciMsgXC() {
    const MESI = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const ora = new Date();
    const mp = ora.getDate() <= XC_GIORNO_PAGAMENTO ? ora.getMonth() : (ora.getMonth()+1) % 12;   // mese del prossimo pagamento
    const R = costruisciReport();
    const paga = R.righe.filter(r=>r.atteso<=5);
    const perData = (a,b)=>String(a.data).localeCompare(String(b.data));
    const verifica = paga.filter(r=>!r.pagato && !(r.ritardo>0)).sort(perData);
    const ritardo  = paga.filter(r=>!r.pagato && r.ritardo>0).sort(perData);
    const sbagliati = paga.filter(r=>r.sbagliato).sort(perData);
    const avvisi = [];
    const riga = (r,i,extra) => {
      if (!r.email) avvisi.push(r.nome+": manca l'email");
      if (!r.data) avvisi.push(r.nome+": manca la data del deposito");
      return (i+1)+". "+(r.email||"[EMAIL MISSING – "+r.nome+"]")+" – deposit "+(r.data?dataIt(r.data):"[DATE MISSING]")+" – should pay at Level "+r.atteso+(extra?extra(r):"");
    };
    let t = "Hello, could you please check the following eToro CPA cases, to be paid out alongside the "+MESI[mp]+" commissions? Thank you very much!\n";
    let n = 0;
    const sez = (arr, titolo, testo, extra) => {
      if (!arr.length) return;
      n++;
      t += "\n"+n+") "+titolo+"\n"+testo+"\n\n"+arr.map((r,i)=>riga(r,i,extra)).join("\n")+"\n";
    };
    sez(verifica, "TO VERIFY",
      "Please confirm that each user meets the CPA requirements and that it will be paid at the level indicated. If the level on your side is different, it needs to be moved to the correct one: could you please check and fix it?");
    sez(ritardo, "OVERDUE – not paid yet",
      "These deposits were not included in any payout so far. Could you please check them separately and let us know the reason? If they are eligible, please add them to this payout, at the level indicated.");
    sez(sbagliati, "ALREADY PAID AT A DIFFERENT LEVEL",
      "These were paid at a level different from the one they should be. Could you please review them and adjust the difference?",
      r=>" (paid at Level "+r.lp+")");
    if (!n) t = "";
    else t += "\nPlease let me know if you need anything else. Thanks a lot for your help!";
    return { testo:t, avvisi, conta:[verifica.length, ritardo.length, sbagliati.length] };
  }
  function apriMsgXC() { setMsgXC(costruisciMsgXC()); setCopiatoXC(false); }
  async function copiaMsgXC() {
    const t = msgXC.testo;
    try { await navigator.clipboard.writeText(t); }
    catch(e) { const ta=document.createElement("textarea"); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); }
    setCopiatoXC(true); setTimeout(()=>setCopiatoXC(false),2500);
  }

  const save = (id, patch) => onSave(id, { ...rowOf(id), ...patch });

  const stat = (l,v,c,sub) => <div style={{...card,padding:"14px 18px",minWidth:150,flex:"1 1 150px"}}><div style={{fontSize:10.5,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:.8}}>{l}</div><div style={{fontSize:24,fontWeight:900,color:c||"var(--text)",marginTop:2}}>{v}</div>{sub && <div style={{fontSize:11,color:"var(--muted)",marginTop:1}}>{sub}</div>}</div>;

  // bottone on/off grande e chiaro
  const Toggle = ({ on, label, color, onClick }) => (
    <button onClick={onClick} style={{display:"inline-flex",alignItems:"center",gap:7,padding:"8px 14px",borderRadius:99,cursor:"pointer",fontFamily:"inherit",fontSize:13,fontWeight:700,
      border:"1.5px solid "+(on?color:"var(--border2)"),background:on?color+"1f":"var(--bg2)",color:on?color:"var(--muted)"}}>
      <span style={{width:16,height:16,borderRadius:99,border:"2px solid "+(on?color:"var(--border2)"),background:on?color:"transparent",color:"#fff",fontSize:10,lineHeight:"12px",textAlign:"center"}}>{on?"✓":""}</span>{label}
    </button>
  );

  return (
    <div className="page-wrap" style={{padding:"2rem 2.2rem",maxWidth:1100,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <h1 style={{fontWeight:900,fontSize:26,color:"var(--text)",letterSpacing:-.8}}>XC</h1>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <button onClick={scaricaPdf} style={{padding:"10px 16px",borderRadius:11,border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:13,color:"#fff",background:"linear-gradient(135deg,var(--a1),var(--a2))"}}>{"📄 Report PDF"}</button>
          <button onClick={copiaEmail} style={{padding:"10px 16px",borderRadius:11,border:"1px solid var(--border2)",cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:13,color:"var(--text)",background:"var(--bg2)"}}>{copiato?"✓ Copiato":"📋 Copia per email"}</button>
          <button onClick={apriMsgXC} style={{padding:"10px 16px",borderRadius:11,border:"1.5px solid var(--a2)",cursor:"pointer",fontFamily:"inherit",fontWeight:800,fontSize:13,color:"var(--a2)",background:"var(--bg2)"}}>{"💬 Messaggio per XC"}</button>
        </div>
      </div>
      {msgXC && (
        <div style={{...card,padding:"14px 16px",margin:"10px 0 16px",borderColor:"var(--a2)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:8}}>
            <b style={{fontSize:14,color:"var(--text)"}}>{"💬 Messaggio per il support XConnectly"}</b>
            <button onClick={()=>setMsgXC(null)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--muted)",fontSize:18,fontFamily:"inherit"}}>{"✕"}</button>
          </div>
          {!msgXC.testo ? (
            <div style={{fontSize:13,color:"var(--muted)"}}>{"Nessun caso da segnalare: non ci sono depositi eToro da verificare, in ritardo o pagati a livello sbagliato."}</div>
          ) : (<>
            <div style={{fontSize:12.5,color:"var(--muted)",marginBottom:8}}>{msgXC.conta[0]+" da verificare · "+msgXC.conta[1]+" in ritardo · "+msgXC.conta[2]+" pagati a livello diverso. Puoi modificare il testo prima di copiarlo."}</div>
            {msgXC.avvisi.length>0 && (
              <div style={{fontSize:12.5,color:"#b45309",background:"#f59e0b1a",border:"1px solid #f59e0b66",borderRadius:10,padding:"8px 12px",marginBottom:8,lineHeight:1.5}}>
                <b>{"⚠️ Da completare prima di mandare:"}</b>
                {msgXC.avvisi.map((a,i)=><div key={i}>{"• "+a}</div>)}
              </div>
            )}
            <textarea value={msgXC.testo} onChange={e=>setMsgXC({...msgXC,testo:e.target.value})} rows={Math.min(24,msgXC.testo.split("\n").length+1)}
              style={{width:"100%",boxSizing:"border-box",padding:"10px 12px",borderRadius:10,border:"1px solid var(--border2)",background:"var(--bg2)",color:"var(--text)",fontFamily:"inherit",fontSize:13,lineHeight:1.5,resize:"vertical"}} />
            <div style={{marginTop:8,display:"flex",gap:8}}>
              <button onClick={copiaMsgXC} style={{padding:"10px 18px",borderRadius:11,border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:800,fontSize:13,color:"#fff",background:"linear-gradient(135deg,var(--a1),var(--a2))"}}>{copiatoXC?"✓ Copiato":"📋 Copia messaggio"}</button>
            </div>
          </>)}
        </div>
      )}
      <div style={{...card,padding:"12px 16px",margin:"10px 0 16px",fontSize:13,color:"var(--text)",lineHeight:1.55}}>
        <b>Come si usa:</b> per ogni persona premi i bottoni che valgono.<br/>
        <b>Affiliate</b> = guadagna anche lui con XConnectly · <b>eToro</b> = ha depositato su eToro · <b>Broker</b> = ha depositato su un broker · <b>Spillover</b> = non l'ho iscritto io.<br/>
        A destra vedi <b>a che livello ti deve pagare XConnectly</b>: conta solo gli affiliate tra te e lui.
      </div>

      <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:16}}>
        {stat("Affiliate",nAff,"var(--a2)")}
        {stat("eToro da incassare",fmt$(eurDa),"#10b981",nEt+(nEt===1?" persona":" persone"))}
        {stat("eToro già incassato",fmt$(eurIn),"#059669",etPagati.length+(etPagati.length===1?" persona":" persone"))}
        {stat("Da controllare",nCtrl,nCtrl?"#d97706":"var(--muted)","livello diverso dal previsto")}
        {stat("In ritardo",nRit,nRit?"#dc2626":"var(--muted)",nRit?fmt$(eurRit)+" non ancora pagati":"nessun pagamento in ritardo")}
      </div>

      <VerificaXC affPerTier={affPerTier} depositi={depositiVer} usd={usd} />

      {nRit>0 && (
        <div style={{background:"#dc262614",border:"1px solid #dc262655",borderRadius:12,padding:"10px 14px",marginBottom:14,fontSize:13,color:"var(--text)",lineHeight:1.5}}>
          {"⏰ "+nRit+(nRit===1?" deposito eToro non risulta pagato":" depositi eToro non risultano pagati")+" oltre i tempi ("+fmt$(eurRit)+"). eToro conteggia il 15 i depositi del mese prima e paga verso il "+XC_GIORNO_PAGAMENTO+": o non te li hanno pagati, o li hai incassati e non li hai segnati."}
          {" "}<button onClick={()=>setTab("ritardo")} style={{background:"none",border:"none",color:"var(--a2)",fontWeight:800,cursor:"pointer",fontFamily:"inherit",fontSize:13,textDecoration:"underline"}}>Mostrami</button>
        </div>
      )}

      {nCtrl>0 && (
        <div style={{background:"#f59e0b14",border:"1px solid #f59e0b40",borderRadius:12,padding:"10px 14px",marginBottom:14,fontSize:13,color:"var(--text)"}}>
          {"⚠️ Controlla su XConnectly: "+nCtrl+(nCtrl===1?" persona dovrebbe essere pagata a un livello diverso da quello che sembra.":" persone dovrebbero essere pagate a un livello diverso da quello che sembra.")}
          {" "}<button onClick={()=>setTab("controllare")} style={{background:"none",border:"none",color:"var(--a2)",fontWeight:800,cursor:"pointer",fontFamily:"inherit",fontSize:13,textDecoration:"underline"}}>Mostrami</button>
        </div>
      )}

      <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:14}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cerca per nome o email..." style={{flex:"1 1 200px",minWidth:180}} />
        <div style={{display:"flex",background:"var(--bg3)",borderRadius:10,padding:4,border:"1px solid var(--border)",flexWrap:"wrap"}}>
          {[["tutti","Tutti"],["affiliate","Affiliate"],["depositanti","Hanno depositato"],["controllare","Da controllare"],["ritardo","In ritardo ("+nRit+")"],["spillover","Spillover ("+nSpill+")"]].map(([k,l])=>(
            <button key={k} onClick={()=>setTab(k)} className="tabbtn"
              style={{background:tab===k?"var(--bg4)":"transparent",color:tab===k?"var(--a2)":"var(--muted)",boxShadow:tab===k?"inset 0 0 0 1px var(--sidebar-border)":"none",fontSize:11.5,padding:"6px 12px"}}>{l}</button>
          ))}
        </div>
      </div>

      {shown.length===0
        ? <div style={{...card,textAlign:"center",padding:"3rem",color:"var(--muted)",fontSize:14}}>Nessuno da mostrare qui</div>
        : <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {shown.map(({m,r,dep,lv,diverso,strano,controllato,pagatoGiusto,passato,sotto,inMano,mioSpill,scad,ritardo,senzaData})=>(
              <div key={m.id} style={{...card,padding:"14px 16px",background:passato&&!mioSpill&&!r.controllato?"#facc1522":"var(--bg2)",borderColor:ritardo>0?"#dc262688":diverso?"#f59e0b66":"var(--border)"}}>
                <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",alignItems:"flex-start"}}>
                  <div style={{minWidth:180}}>
                    <div style={{fontWeight:800,fontSize:15,color:"var(--text)"}}>{nome(m)}</div>
                    <SponsorEdit nome={byId[sponsorOf(m.id)]?.nome || "una persona fuori dal tuo team"} corretto={!!r.sponsor_xc} options={sponsorOpts.filter(o=>o.id!==m.id)} onPick={id=>save(m.id,{sponsor_xc:id,controllato:false})} />
                    {!lv.ok && <div style={{fontSize:11.5,fontWeight:700,color:"#ea580c",marginTop:3}}>{"🟠 Probabile spillover"}</div>}
                    {inMano && !mioSpill && <div style={{fontSize:11.5,color:"var(--muted)",marginTop:3}}>{"in mano a "+(byId[inMano]?.nome||"—")}</div>}
                    {passato && !mioSpill && !r.controllato && <div style={{fontSize:11.5,fontWeight:700,color:"#b45309",marginTop:3}}>{"🟡 Passato a te da "+sotto.map(l=>byId[l]?.nome||"—").join(", ")}</div>}
                  </div>
                  <div style={{textAlign:"right",minWidth:170}}>
                    {!dep ? <span style={{color:"var(--muted)",fontSize:12}}>Nessun deposito</span>
                     : !lv.ok ? <span style={{fontSize:12.5,fontWeight:700,color:"var(--muted)"}}>Non iscritto da te: non ti paga</span>
                     : <div>
                         <div style={{fontSize:15,fontWeight:900,color:lv.atteso<=5?"var(--text)":"var(--muted)"}}>
                           {lv.atteso<=5 ? "Livello "+lv.atteso+" · "+XC_PERC[lv.atteso]+"%" : "Oltre il livello 5: non paga"}
                         </div>
                         {diverso && <div style={{fontSize:12,fontWeight:700,color:"#b45309",marginTop:3}}>{"⚠️ Sembra livello "+lv.nominale+", ma deve essere pagato livello "+lv.atteso}</div>}
                         {strano && pagatoGiusto && <div style={{fontSize:12,fontWeight:700,color:"#059669",marginTop:3}}>{"✅ Pagato correttamente a livello "+lv.atteso}</div>}
                         {strano && !pagatoGiusto && r.controllato && <div style={{fontSize:12,fontWeight:700,color:"#059669",marginTop:3}}>{"✅ Controllato su XConnectly"}</div>}
                       </div>}
                  </div>
                </div>

                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:12}}>
                  <Toggle on={!!r.affiliate} label="Affiliate" color="#6d5efc" onClick={()=>save(m.id,{affiliate:!r.affiliate})} />
                  <Toggle on={!!r.etoro} label="Depositato eToro" color="#10b981" onClick={()=>save(m.id,{etoro:!r.etoro})} />
                  <Toggle on={!!r.broker} label="Depositato broker" color="#3b82f6" onClick={()=>save(m.id,{broker:!r.broker})} />
                  {(strano || (passato && !mioSpill)) && !pagatoGiusto && (
                    <Toggle on={!!r.controllato} label="✅ Controllato su XConnectly" color="#059669" onClick={()=>save(m.id,{controllato:!r.controllato})} />
                  )}
                  <Toggle on={mioSpill} label="Spillover" color="#ea580c" onClick={()=>{
                    if (mioSpill) onSpill(m.id,false);
                    else if (window.confirm("Sei sicuro che "+nome(m)+" sia spillover? Sparirà dalla tua lista e passerà al leader sopra di te.")) onSpill(m.id,true);
                  }} />
                </div>

                {(r.etoro || r.broker) && (
                  <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:12,paddingTop:12,borderTop:"1px dashed var(--border)"}}>
                    <div style={{flex:"1 1 100%",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:12,fontWeight:800,color:r.email?"var(--muted)":"#dc2626"}}>{"📧 Email di registrazione"}</span>
                      <input type="email" defaultValue={r.email||""} placeholder="La mail usata su XConnectly / eToro" onBlur={e=>{ if(e.target.value.trim()!==(r.email||"")) save(m.id,{email:e.target.value.trim()||null}); }}
                        style={{...inp,flex:"1 1 260px",maxWidth:360,borderColor:r.email?undefined:"#dc2626"}} />
                      {!r.email && <span style={{fontSize:11.5,fontWeight:700,color:"#dc2626"}}>{"⚠️ Mettila: ti serve se apri un ticket"}</span>}
                    </div>
                    {r.etoro && (
                      <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                        <span style={{fontSize:12,fontWeight:800,color:"#059669"}}>eToro</span>
                        <DataIT value={r.etoro_data} onSave={v=>save(m.id,{etoro_data:v})} style={{...inp,width:120}} />
                        <Toggle on={!!r.etoro_pagato} label="💰 Già pagato" color="#059669" onClick={()=>save(m.id,{etoro_pagato:!r.etoro_pagato})} />
                        {ritardo>0 && <span style={{fontSize:12,fontWeight:800,color:"#dc2626"}}>{"⏰ In ritardo di "+ritardo+(ritardo===1?" giorno":" giorni")+" (doveva arrivare entro il "+dataIt(scad)+")"}</span>}
                        {senzaData && <span style={{fontSize:11.5,fontWeight:700,color:"#b45309"}}>{"📅 Metti la data del deposito: serve per sapere se il pagamento è in ritardo"}</span>}
                        {r.etoro_pagato && (
                          <label style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,fontWeight:700,color:"var(--muted)"}}>
                            {"Pagato a livello"}
                            <select value={r.etoro_livello_pagato||""} onChange={e=>save(m.id,{etoro_livello_pagato:e.target.value?Number(e.target.value):null})} style={{...inp,width:90}}>
                              <option value="">—</option>
                              {[1,2,3,4,5].map(n=><option key={n} value={n}>{"L"+n}</option>)}
                            </select>
                          </label>
                        )}
                      </div>
                    )}
                    {r.broker && (
                      <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                        <span style={{fontSize:12,fontWeight:800,color:"#2563eb"}}>Broker</span>
                        <input defaultValue={r.broker_nome||""} placeholder="Quale broker?" onBlur={e=>{ if(e.target.value!==(r.broker_nome||"")) save(m.id,{broker_nome:e.target.value.trim()||null}); }} style={{...inp,width:140}} />
                        <DataIT value={r.broker_data} onSave={v=>save(m.id,{broker_data:v})} style={{...inp,width:120}} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>}
    </div>
  );
}

// Playbook — testi del "Leadership Day Workbook" (JTD · Volume 1 · 2026), trascritti fedelmente.
// Blocchi: p=paragrafo, l=elenco puntato, n=elenco numerato, rec=RICORDA, att=ATTENZIONE,
// rif=riflessione (campo da compilare), es=esercizio (campo), scr=script copiabile,
// ch=principio di chiusura, chk=checklist spuntabile, f=campi da compilare, q=frase grande.
const P = t => ({ p: t });
const L = a => ({ l: a });
const N = a => ({ n: a });
const REC = t => ({ rec: t });
const ATT = t => ({ att: t });
const RIF = t => ({ rif: t });
const ES = t => ({ es: t });
const SCR = t => ({ scr: t });
const CH = t => ({ ch: t });
const CHK = a => ({ chk: a });
const F = a => ({ f: a });
const Q = t => ({ q: t });

export const SEZIONI = [
  { id: "pre", titolo: "Prima di iniziare", emoji: "📌", cards: [
    { id: "pre-disclaimer", t: "Disclaimer", tag: ["risultati", "consulenza finanziaria"], corpo: [
      P("Tutto ciò che trovi in questo workbook, o in qualsiasi materiale collegato, NON è consulenza finanziaria e NON è pensato per garantire risultati facili o veloci."),
      P("Tutti i risultati economici, professionali e personali nella vita sono la conseguenza di duro lavoro, disciplina, costanza e responsabilità."),
      P("Questo business premia chi è disposto a crescere."),
      P("Ti auguriamo di sviluppare queste qualità, così da poter vivere la vita che il network marketing può davvero offrirti."),
    ]},
    { id: "pre-welcome", t: "Welcome", tag: ["benvenuto"], corpo: [
      P("Benvenuto in questo workbook."),
      P("Questo booklet è pensato per chi vuole passare dal “guadagnare semplicemente” con questo business al costruire vera libertà e iniziare ad accumulare ricchezza nel lungo periodo."),
      L(["Questo non è motivazione.", "Questo non è hype.", "Questo è un manuale di decisione."]),
      P("La strada è lunga. Ma chi lavora duro, cresce in fretta e resta disciplinato, si gode ogni step del percorso."),
      P("Se cerchi scorciatoie, questo non fa per te."),
      P("Se cerchi leverage, duplicazione e ricchezza di lungo periodo — sei nel posto giusto."),
      P("Ci saranno 5 SEZIONI. Ognuna ha il suo significato."),
      P("Usa questo workbook durante gli eventi. Usalo a casa. Usalo. Scrivici. Segnalo. Vivilo. Rendilo il punto di riferimento di tutto il tuo team."),
    ]},
    { id: "pre-power", t: "Power Principle", tag: ["principio", "fallire", "smettere", "mollare"], corpo: [
      P("Il principio da cui parte tutto."),
      Q("Le persone non falliscono nel Network Marketing perché “non funziona”. Falliscono perché smettono di lavorare prima che il sistema inizi a funzionare per loro."),
    ]},
  ]},

  { id: "intro", titolo: "Intro — Fondamenti & Identità", emoji: "🧱", cards: [
    { id: "intro-90", t: "Introduction — Il 90% non arriva mai qui", tag: ["perché non ce la fa", "team leader", "priorità"], corpo: [
      P("La maggior parte delle persone non è consapevole del perché non ce la fa. Facciamo insieme questo processo di presa di coscienza."),
      P("90% delle persone NON arriva mai fin qui. Quindi prima di tutto: complimenti!"),
      P("90% delle persone NON diventa mai TEAM LEADER e non fa grandi soldi qui!"),
      P("PERCHÉ?"),
      N(["Non dà priorità a questo business", "Sottovaluta lo sforzo e le skill richieste", "Non crede davvero nell’industria", "Non serve e non ama davvero le persone", "Smette di fare le attività base"]),
      P("REFLECTION"),
      L(["Alcuni di voi sono interessati a crescere qui e osservano gli altri vincere", "Alcuni di voi sono committed", "Alcuni di voi hanno preso piena responsabilità"]),
    ]},
    { id: "intro-impegno", t: "Spazio di lavoro — Impegno personale", tag: ["impegno", "committed", "commitment"], corpo: [
      CHK(["Sono qui solo per osservare", "Sono qui per provare", "Sono qui per impegnarmi", "Sono qui per prendermi piena responsabilità"]),
      ES("Scrivi: perché sei qui OGGI (non perché ti sei iscritto in passato) e quanto pensi di essere committed da 1 a 10:"),
      F(["Impegno (1–10)"]),
    ]},
    { id: "intro-resp", t: "Riflessione — Responsabilità & Decision Check", tag: ["responsabilità", "paura", "incertezza", "decisione"], corpo: [
      P("Completa la frase:"),
      F(["Se questo business funziona, sarà perché…", "Se questo business fallisce, sarà perché…"]),
      P("DECISION CHECK"),
      CHK(["Accetto che paura e incertezza fanno parte di questo business", "Capisco che la leadership parte dalla responsabilità", "Decido di agire anche quando manca chiarezza"]),
    ]},
    { id: "intro-work", t: "Work Session", tag: ["decisioni", "ordine nel caos", "paura"], corpo: [
      P("Scrivi il nome di 3 decisioni che devi prendere quest’anno. Alla numero 1 metti quella più importante:"),
      F(["1", "2", "3"]),
      P("Il Network Marketing è il business della paura e dell’incertezza. Le persone in questo mondo sono perse e hanno bisogno di qualcuno su cui appoggiarsi… un leader!"),
      P("Ed è esattamente per questo che esiste un leader:"),
      L(["Ordine nel caos", "Luce nell’oscurità", "Convinzione dove esiste dubbio"]),
    ]},
    { id: "intro-industria", t: "Conoscenza più profonda dell’industria", tag: ["studiare", "eventi", "investire", "formazione", "libri"], corpo: [
      N(["Impara da fonti affidabili", "Studia i più grandi leader dell’industria (Dexter Yager, Jim Rohn, Eric Worre, …)", "Partecipa costantemente agli eventi del settore (quanti soldi sei disposto a investire quest’anno per questo?)"]),
      F(["Importo che investirò quest’anno"]),
    ]},
    { id: "intro-timeline", t: "Timeline Mindset", tag: ["1 anno", "3 anni", "5 anni", "top 1%"], corpo: [
      L(["1 ANNO — per uscire dalla nebbia", "3 ANNI — per diventare libero", "5 ANNI — per diventare un nome"]),
      P("Hai deciso di entrare nel top 1% del mondo?"),
      CHK(["SÌ", "NON ANCORA"]),
    ]},
  ]},

  { id: "lead", titolo: "Sezione 1 — Leadership", emoji: "👑", cards: [
    { id: "l-cose", t: "Cos’è la Leadership? · I 3 livelli", tag: ["definizione", "libri", "guidare se stessi"], corpo: [
      P("Guidare se stessi · Guidare gli altri · Guidare gli altri a guidare altri"),
      P("La leadership è difficile da definire. Ecco tre definizioni potenti:"),
      N(["Qualcuno che mostra la strada non con le parole, ma con le azioni", "Chi sa guidare se stesso così bene che gli altri lo seguono automaticamente", "La capacità di influenzare gli altri a seguire un’unica direzione fino al successo"]),
      P("I 3 LIVELLI DELLA LEADERSHIP"),
      N(["Guidare se stessi", "Guidare gli altri", "Guidare gli altri a guidare altri"]),
      REC("I problemi non spariranno. TU diventerai più FORTE."),
      P("RIPETI X10:"),
      Q("“Io vincerò a prescindere.”"),
      P("LIBRI SULLA LEADERSHIP: Brian Tracy · John Maxwell · Extreme Ownership · David Goggins"),
    ]},
    { id: "l-q1", t: "Qualità N1 — Indipendente", tag: ["colpa", "upline", "responsabilità", "scuse"], corpo: [
      L(["O sei responsabile o non lo sei", "Staccati emotivamente dalla tua upline e decidi che non la incolperai mai più", "Usa la tua upline come risorsa, non come scusa", "Ciò che fai quando nessuno ti vede fa tutta la differenza", "Veniamo pagati alla luce del sole per quello che facciamo al buio"]),
      ES("Dove stai ancora dando la colpa invece di prenderti responsabilità?"),
    ]},
    { id: "l-q2", t: "Qualità N2 — Problem Solving", tag: ["problemi", "emozioni", "aiuto"], corpo: [
      L(["Allena l’occhio a trovare i problemi", "Sviluppa obiettività", "Chiedi aiuto e organizza tu la soluzione", "Controlla le emozioni e calma il sistema nervoso", "Scegli di vedere il buono", "Metti le cose in prospettiva", "Usa creatività. Allena questo muscolo.", "Differenzia problemi interni da problemi esterni"]),
      ES("Scrivi l’ultimo problema che hai affrontato e come avresti potuto gestirlo meglio."),
    ]},
    { id: "l-q3", t: "Qualità N3 — Visione", tag: ["visione", "why", "team tra 6 mesi"], corpo: [
      L(["Come sarà il tuo TEAM tra 6 mesi?", "Chi saranno i tuoi leader?", "Trova un GRANDE WHY", "Dillo al mondo", "Il tuo business non supererà mai la tua visione"]),
      ES("Scrivi la tua visione a 6 mesi per il team."),
    ]},
    { id: "l-q4", t: "Qualità N4 — Creatore di azione & produttore di risultati", tag: ["produzione", "kpi", "reattivo", "focus"], corpo: [
      N(["Non farti influenzare dal tuo vecchio team — influenzalo tu", "Non farti influenzare dall’ambiente", "Sii NON reattivo e super focalizzato", "Aumenta la produzione ogni mese. Punta in alto e non cadere nella debolezza", "Traccia la crescita della produzione (troviamo i KPI dopo)"]),
    ]},
    { id: "l-q5", t: "Qualità N5 — Costanza", tag: ["costanza", "ricaricarsi"], corpo: [
      N(["Trovi un modo per restare in carreggiata ogni mese", "Trovi un modo per ricaricarti"]),
      P("TRE ATTRIBUTI DI OGNI FUTURO LEADER: SII AFFAMATO · COACHABLE · DISPOSTO"),
      P("I mentor cercano RISULTATI. Ma prima… risultati nella mente! Fatti NOTARE."),
      L(["PRENDI LA DECISIONE DI ANDARE BIG! È uno shift mentale.", "Permettiti di pensare più in grande."]),
      Q("OGNI SUCCESSO ESTERNO DIPENDE DALLA TUA CRESCITA PERSONALE"),
    ]},
    { id: "l-vita", t: "Vita personale", tag: ["crescita personale", "migliorare"], corpo: [
      P("Adesso entriamo nell’area della VITA PERSONALE! Perché ogni successo esterno dipende dalla tua crescita personale!"),
      REC("Non c’è limite a quanto puoi crescere. Essere veloce nel capire cosa migliorare è già il 50% della soluzione. Scegli UNA sola area della tua vita e migliorala ORA."),
      ES("Quale area / cosa sai che devi migliorare?"),
    ]},
    { id: "l-abitudini", t: "Abitudini", tag: ["abitudini", "calendario"], corpo: [
      P("Le ABITUDINI plasmano la nostra vita. Tutti sono schiavi delle proprie abitudini! Possono essere buone o cattive."),
      RIF("Quali abitudini pensi ti stiano bloccando?"),
      REC("Il successo è un’abitudine. Ecco perché: fammi vedere il tuo calendario e ti farò vedere il tuo futuro. Perché nel calendario vedi chiaramente cosa fai in una giornata."),
    ]},
    { id: "l-misure", t: "Misurazioni — Time usage check", tag: ["tempo", "40 40 20", "settimana perfetta", "produzione"], corpo: [
      P("Time usage check = il tuo tempo dovrebbe essere allocato così:"),
      L(["40% Produzione personale", "40% Produzione team", "20% Crescita personale, eventi…"]),
      P("Perfect week planning = torna indietro e controlla dove hai allocato il tuo tempo la settimana scorsa."),
      F(["Produzione personale — % reale (target 40%)", "Produzione team — % reale (target 40%)", "Crescita personale & eventi — % reale (target 20%)"]),
    ]},
    { id: "l-pianificare", t: "Come pianificare — 6 / 12 mesi fino a oggi", tag: ["calendario", "pianificare", "non negoziabili", "rumore", "phase 1", "management mode"], corpo: [
      P("La pianificazione funziona al contrario."),
      P("Come abbiamo visto nel GPS, l’obiettivo è far vedere alle persone cose grandi nel futuro così possono superare piccoli problemi nel presente."),
      P("COME USARE IL CALENDARIO"),
      L(["Comprendi le priorità andando indietro dai tuoi obiettivi", "Blocca il tempo per i non negoziabili (la tua produzione e crescita vengono prima!)", "Usa correttamente strumenti diversi: Task = azioni · Eventi = impegni fissi · Allarmi = reminder urgenti"]),
      P("FACCIAMO QUESTO TEST!"),
      RIF("Qual è UN non negoziabile che devi bloccare settimanalmente / OGNI giorno?"),
      CH("Ciò che non è in agenda non esiste. Metti TUTTO nel tuo calendario."),
      P("GRANDE RISCHIO"),
      P("Vivere in “management mode” invece che in “growth mode”. Assicurati che il tuo tempo sia focalizzato su AGGIUNGERE e non su GESTIRE! RESTA IN PHASE 1!"),
      P("Ogni giorno quando ti svegli chiediti: quali sono le cose che fanno davvero avanzare il mio business? Fai quelle. Il resto è RUMORE."),
      L(["rispondere a messaggi random = rumore", "postare a caso sui social = rumore", "ecc."]),
    ]},
    { id: "l-guidare", t: "Guidare gli altri parte da te", tag: ["vendere", "sogno", "visione", "seguire"], corpo: [
      P("…e funziona su 3 livelli:"),
      N(["Vendere te stesso (sei abbastanza convinto che le persone debbano entrare qui?)", "Vivere il sogno (usa gli strumenti, vivi il team, studia l’industria. Respira ciò che vuoi offrire)", "Vendere agli altri (diventa naturale quando 1–2 sono fatti!)"]),
      REC("Non puoi vendere un sogno se stai vivendo un incubo."),
      P("LE PERSONE SEGUONO PERSONE CHE SANNO DOVE STANNO ANDANDO! Dimmi la tua visione e ti dirò se sarai seguito alla grande!"),
    ]},
    { id: "l-obiettivi", t: "Esercizio — Nuovi obiettivi", tag: ["obiettivi", "90 giorni", "180 giorni", "365 giorni"], corpo: [
      F(["90 GIORNI", "180 GIORNI", "365 GIORNI"]),
    ]},
    { id: "l-killers", t: "Killers del tuo business", tag: ["distrazioni", "relazioni", "negatività"], corpo: [
      N(["Distrazioni, pensare che “l’erba sia più verde dall’altra parte”", "Relazioni dentro al business. Ne parleremo di più in POLICIES AND PROCEDURES.", "Far entrare negatività nella tua mente."]),
      RIF("A quale tipo di negatività sei più esposto? Cosa senti che ti ferisce di più? Dillo ad alta voce e ottieni una risposta. Scrivilo qui sotto:"),
    ]},
    { id: "l-5livelli", t: "5 Livelli di Leadership", tag: ["maxwell", "posizione", "relazione", "produzione"], corpo: [
      N(["Posizione", "Relazione", "Produzione", "Leader di leader", "Leader"]),
      P("Leggi il libro: The 5 Levels of Leadership di John C. Maxwell"),
      P("Almeno fino al livello 3 devi essere costante:"),
      N(["crescere e produrre più del tuo team", "prendere tempo per passare tempo con loro, conoscerli e aprirti con loro"]),
      Q("Crea un team che non vede l’ora di unirsi — e per cui sia impossibile staccarsi."),
      P("Indipendentemente da quanto diventi bravo…"),
    ]},
    { id: "l-mollare", t: "Le persone ti lasceranno", tag: ["mollare", "abbandono", "delusione", "quit", "se ne va", "lascia"], corpo: [
      P("Le persone ti lasceranno. Fa parte della leadership. La vera domanda non è se succede, ma come lo gestisci."),
      CHK(["Accetto la delusione come parte del viaggio", "Non la prendo sul personale", "Resto focalizzato sui committed"]),
      RIF("Come reagisco di solito quando qualcuno molla? Cosa posso cambiare ora?"),
      REC("Le persone che mollano è NORMALE. Non parla di te, parla di loro!"),
    ]},
    { id: "l-profili", t: "Comunicazione con profili diversi", tag: ["comunicare", "profili", "stile", "prospect", "direzione", "incoraggiamento"], corpo: [
      P("Skill da imparare!"),
      P("Non puoi comunicare con tutti allo stesso modo. Stessi standard. Linguaggio diverso. Nel team e fuori dal team con i prospect!"),
      RIF("Chi ha bisogno di più direzione? Chi ha bisogno di più incoraggiamento? Chi ha bisogno di uno stile di comunicazione diverso?"),
      P("Persone simili stanno insieme. E cose simili si incastrano e vanno d’accordo."),
    ]},
    { id: "l-vestiti", t: "Vestiti in modo adeguato", tag: ["abbigliamento", "rappresentare"], corpo: [
      Q("Non ti vesti per impressionare — ti vesti per rappresentare."),
    ]},
    { id: "l-coach", t: "Coach o amico?", tag: ["coach", "amico", "accountable", "supporto"], corpo: [
      P("Implementa questo nella comunicazione."),
      P("Come leader indossi cappelli diversi. È importante che tu te ne renda conto. Sii chiaro su quale cappello stai indossando."),
      P("Chiedi alle persone:"),
      SCR("“Come vuoi che ti supporti — da coach o da amico?”"),
      P("E in entrambi i casi: tieni le persone accountable."),
    ]},
  ]},

  { id: "basi", titolo: "Sezione 2 — Diventa migliore nelle basi", emoji: "🛠️", cards: [
    { id: "b-tracker", t: "Execution Tracker (Tu & Team)", tag: ["numeri", "inviti", "presentazioni", "follow-up", "contatti", "target settimanali", "kpi"], corpo: [
      P("Revisione target settimanali."),
      P("TU — Inviti inviati · Presentazioni fatte · Follow-up completati · Nuovi contatti aggiunti"),
      P("TEAM — Inviti inviati · Presentazioni fatte · Follow-up completati · Nuovi contatti aggiunti"),
      ATT("Se non conosci questi numeri, non hai un business vero!!"),
      P("👉 Lo compili ogni settimana nella scheda Routine."),
    ]},
    { id: "b-invito-pratica", t: "Inviting Practice", tag: ["invito", "messaggio", "invitare"], corpo: [
      ES("Riscrivi il tuo messaggio di invito attuale:"),
      P("L’errore più grande è pensare che ora “hai fatto il tuo lavoro”. Fino a Global Director devi fare le basi ogni mese. Niente ego."),
    ]},
    { id: "b-inviting", t: "Inviting — Principi chiave da migliorare", tag: ["invitare", "contatti", "recruit up", "terze parti", "storie", "24 ore"], corpo: [
      L(["Tratta ogni contatto come se contasse", "Simile attrae simile", "Usa intelligenza emotiva", "Non essere robotico", "Riduci la distanza", "Sii attraente per attrarre", "Prenditi cura di chi sei", "Migliora la qualità del team", "Sii onesto", "Usa terze parti e storie", "Recruit UP"]),
      ES("Quante persone parlerò nelle prossime 24 ore?"),
      F(["Numero"]),
    ]},
    { id: "b-5x5", t: "Regola 5x5 — Recruiting", tag: ["reclutare", "recruiting", "25 persone", "phase 1", "dipendere"], corpo: [
      P("Regola 5x5: recluta almeno 25 persone nei primi 12–18 mesi."),
      L(["Non dipendere mai da 2–3 persone/linee.", "Amare le persone significa NON dipendere da loro.", "Nuove persone risolvono vecchi problemi.", "Resta sempre in recruiting = PHASE 1"]),
      REC("Sì, conta la quantità di lead, ma anche la qualità!! È un equilibrio!"),
      P("Spazio libero · Regola 5x5 — Allena la tua visione e disegna il tuo team futuro"),
      F(["Il mio team futuro"]),
    ]},
    { id: "b-atg", t: "ATG — Fai produrre il tuo team come dei pazzi!", tag: ["produzione team", "far agire", "ownership", "team fermo", "non produce", "gruppo"], corpo: [
      P("Quindi… analizziamo come far produrre il tuo team."),
      N(["Ogni settimana deve esserci tempo allocato per far agire le persone! Le persone non lo fanno da sole!", "Prenditi ownership dei risultati degli altri.", "Puoi farlo in gruppo o in privato. Se lo fai in gruppo, assicurati che ci sia un numero più grande di persone entusiaste, per influenzare le più negative. MEGLIO dal vivo!!"]),
    ]},
    { id: "b-target", t: "Target commerciali — Diventa presentatore", tag: ["evento", "tour", "presentare", "presentatore", "click"], corpo: [
      P("Il prossimo livello."),
      P("1 — ORGANIZZA IL TUO PRIMO EVENTO …e diventa un PRESENTATORE! → Osserva su CLICK come si fa. COME PRESENTARE?"),
      P("2 — Organizza il tuo primo TOUR → Osserva su CLICK come si fa"),
      F(["IL MIO PRIMO EVENTO — Data", "Luogo / online", "Obiettivo presenze", "IL MIO PRIMO TOUR — Date", "Città", "Chi coinvolgo"]),
      CHK(["Ho visto su CLICK come organizzare un evento", "Ho visto su CLICK come organizzare un tour", "Ho messo la data in calendario"]),
    ]},
    { id: "b-social", t: "Social Media 2.0", tag: ["social", "post", "reel", "views", "shooting", "contenuti"], corpo: [
      P("L’importanza di postare ogni giorno è sottovalutata, fammi fare un calcolo:"),
      P("1 post al giorno × 1k views a video × 7 giorni = 7k views / persona / settimana"),
      P("7k views a persona × 20 persone nel team = 140k views ≈ 140 persone che controllano gli account del team"),
      P("Vedi l’effetto leva qui?"),
      P("COSA FARE ORA?"),
      N(["Ricontrolla se i tuoi social sono ON POINT", "Stai guidando dal fronte?", "INIZIA E BASTA!"]),
      P("CTA — Organizza una sessione di shooting per il team e te! + fai cose per 30 giorni fuori dalla zona di comfort."),
      P("Usa questi GPT / guarda questo corso su CLICK."),
    ]},
    { id: "b-followup", t: "Follow-Up", tag: ["follow up", "no", "forse", "referral", "referrals", "lista", "dopo la call", "script"], corpo: [
      P("SKILL N. 2 SU CUI CONCENTRARCI"),
      P("Errori classici: dimenticarsi i NO e i FORSE."),
      L(["Sempre creare liste → rimanere sempre in contatto in modo creativo.", "Sempre chiedere referrals → la persona professionale chiude la call dove anche se il prospect non entra, lui sente che questo è un business serio! In quel caso devi solo chiedere:"]),
      P("SCRIPT — CHIEDERE REFERRALS"),
      SCR("“Mi ha fatto molto piacere questa conversazione e sono contento che alla fine abbiamo capito che non fa per te, perché noi vogliamo che entrino solo persone che possono estrarre valore. Domanda: lo raccomanderesti ad altre persone? …… Fantastico! Chi ti viene in mente? Fantastico, mi mandi il suo numero ora così lo contatto? Quando lui ti chiede, digli solo che sì, mi hai dato volentieri il suo numero perché…”"),
      REC("Tu sei RESPONSABILE dei follow-up di TUTTO il tuo team!"),
      F(["Lista follow-up (NO / FORSE) — nome", "Stato", "Prossimo contatto"]),
    ]},
    { id: "b-closing", t: "Closing", tag: ["chiudere", "chiusura", "paure", "obiezioni", "piano d’azione", "testimonianze"], corpo: [
      P("Errori classici:"),
      N(["Non affrontare il vero problema", "Non capire paure nascoste", "Mancanza di fiducia professionale", "Renderlo “su di te” invece che “su di loro”", "Non aiutarli a ragionare oggettivamente", "Non creare un piano d’azione", "Non usare testimonianze basate sul profilo"]),
      Q("Dove c’è relazione, tutto si semplifica."),
      P("HAI VISTO I VIDEO SU CLICK DEL FOLLOW-UP E CLOSING?"),
    ]},
    { id: "b-vendita", t: "Importanza di imparare la vendita", tag: ["libri", "vendita"], corpo: [
      P("Libri sulla vendita: Daniel G. · Brian Tracy · Grant Cardone"),
    ]},
    { id: "b-gps", t: "GPS — Porta le persone oltre la linea", tag: ["nuovo", "nuovi iscritti", "over the line", "gps", "onboarding", "appena entrato"], corpo: [
      P("GETTING PEOPLE STARTED"),
      P("Cosa fare con i nuovi iscritti: USA I 4 STEP GPS (obbligatorio per duplicare!!) → guardiamolo insieme!"),
      P("LA REGOLA “OVER THE LINE”"),
      P("Il più velocemente possibile. Il tuo obiettivo è far sì che ogni nuovo cliente o distributore passi “oltre la linea” il prima possibile."),
      P("La zona di rischio è prima della linea. Dopo la linea, l’impegno aumenta."),
      RIF("Cosa porta una persona OLTRE la linea? Cosa la tiene PRIMA della linea, dove mollare è facile? Usa lo spazio sotto per disegnare e scrivere entrambi i lati."),
      P("PRIMA DELLA LINEA: zona a rischio — mollare è facile · OLTRE LA LINEA: l’impegno aumenta"),
      CH("La velocità crea chiarezza. La chiarezza crea commitment. Fai ottenere i primi “risultati” e fai vedere il team crescere!"),
    ]},
    { id: "b-verbatim", t: "Learn Verbatim — Non-negoziabile", tag: ["a memoria", "nuovo iscritto", "fatti notare", "usa il sistema", "parti veloce", "prospect 2.0"], corpo: [
      P("IMPARARE A MEMORIA. Cosa deve sapere a memoria un nuovo iscritto:"),
      N(["Fatti notare", "Usa il sistema", "Parti VELOCE"]),
      P("Quando le persone entrano, sono PROSPECT 2.0. Non trattarle come se fossero committed al 100%! Continua a “vendergli” la scelta."),
      CHK(["Insegno chiaramente queste 3 regole a ogni nuovo iscritto", "Lo aiuto a ottenere i primi risultati e passare oltre la linea", "Mi assicuro di spingerlo più vicino al fuoco"]),
      CH("Più qualcuno è vicino alla community, più cresce e crede. È un GIOCO DI CREDENZE!"),
    ]},
    { id: "b-delegare", t: "Come delegare & quando", tag: ["delegare", "delega", "tell show try do", "70%", "piramide"], corpo: [
      P("Delegare NON è dire a qualcuno cosa fare. È applicare il concetto TELL · SHOW · TRY · DO (vedi sotto) e sapere A CHI stai delegando! Parti piccolo per crescere."),
      P("Prima, vedi chi è disposto a crescere perché fa sempre ciò che va fatto."),
      P("Delegare significa:"),
      N(["Dare attività che possono fare bene almeno al 70%", "Dare fiducia e convinzione", "Creare la piramide delle gerarchie (devi creare persone che sanno presentare, chiudere e lanciare affinché il team cresca!)"]),
      RIF("Cosa stai ancora facendo tu che dovrebbe essere delegato? MOLTO probabilmente non c’è NIENTE da delegare a questo livello! Ma devi dare assignment e vedere chi risponde bene!"),
    ]},
    { id: "b-relazioni", t: "Relazioni & prossimità", tag: ["prossimità", "dal vivo", "zoom", "relazioni", "fiducia"], corpo: [
      Q("Non mangiare mai da solo."),
      P("Usa il tempo che hai e spendilo con gli altri. Più sei vicino alle persone, più le puoi influenzare. Esci da Zoom. Incontra le persone dal vivo."),
      CHK(["Investo tempo in relazioni reali", "Non mi nascondo dietro gli schermi"]),
      CH("La prossimità costruisce fiducia. Senza fiducia non esiste trasferimento di conoscenza!"),
    ]},
    { id: "b-kt", t: "Knowledge Transfer — I 4 step (Tell · Show · Try · Do)", tag: ["tell show try do", "formare", "insegnare", "trasferimento", "delegare", "formazione"], corpo: [
      L(["TELL — 10% del tempo (zoom, trainings ecc.)", "SHOW — 50% del tempo (la maggior parte deve vederti fare)", "TRY — 40% del tempo (li fai fare e tu controlli! Puoi entrare nelle zoom e correggere: è l’unico modo per far crescere le persone, affrontando le paure!)", "DO — ∞ lo faranno per sempre una volta imparato"]),
      P("(Sempre in questo ordine.)"),
      ES("Scegli il tuo team e decidi per ogni persona/gruppo come si sta sviluppando questo processo! (Persona / gruppo · Tell · Show · Try · Do)"),
      F(["Persona / gruppo", "Tell", "Show", "Try", "Do"]),
    ]},
    { id: "b-crucial", t: "Crucial Conversations", tag: ["conversazione difficile", "conversazione privata", "sbloccare", "performance", "affrontare"], corpo: [
      P("A volte servono conversazioni private per sbloccare performance. Non saltarle. Più profonda è la conversazione, più profonda è la relazione."),
      RIF("Con chi devi avere una crucial conversation? Quanto sei capace di comunicare bene ciò che pensi?"),
      CH("Le conversazioni evitate creano team bloccati."),
    ]},
    { id: "b-core", t: "Core Truth", tag: ["guadagno", "leader"], corpo: [
      Q("Il tuo guadagno dipende da quante persone aiuterai a diventare leader."),
      P("Scrivi un nome che stai sviluppando intenzionalmente come leader:"),
      F(["Nome"]),
    ]},
    { id: "b-continuity", t: "The Law of Continuity", tag: ["continuità", "follow-up team", "ritmo", "costanza"], corpo: [
      P("Le persone devono essere viste con un ritmo specifico per: restare ingaggiate · ricordarsi del proprio valore · restare on track"),
      P("Devi fare follow-up al tuo team."),
      CH("La costanza batte l’intensità."),
    ]},
    { id: "b-kpi-team", t: "KPI — Team Check (ogni 3 mesi)", tag: ["kpi", "trimestre", "super recruiter", "convention", "success steps", "gold"], corpo: [
      P("Fallo e al 100% il tuo guadagno si moltiplicherà:"),
      F(["Quante persone stanno muovendo i 1–2–3 success steps (Executives → Consultants → Silvers) → diventi Gold! — Q1 / Q2 / Q3 / Q4", "Quante persone partecipano alla prossima convention — Q1 / Q2 / Q3 / Q4", "Quanti super recruiter (persone che reclutano più di 7–10 persone nei primi 30–90 giorni) — Q1 / Q2 / Q3 / Q4"]),
      CHK(["Metterò in calendario il check di questi KPI trimestralmente"]),
      CH("Ciò che misuri migliora."),
    ]},
    { id: "b-kpi-self", t: "KPI — Self Check (ogni 3 mesi)", tag: ["kpi", "trimestre", "libri", "skill"], corpo: [
      F(["Quanti recruit ho fatto personalmente?", "Quanto è connesso il mio team al sistema? (Eventi, CLICK, corporate calls, JTD)", "Quanti libri sto leggendo?", "QUALI skill sto migliorando?"]),
      CH("I leader ispezionano prima se stessi."),
    ]},
    { id: "b-power", t: "Power Leg & Spillover", tag: ["power leg", "spillover", "gamba", "money leg", "common leg", "upline", "gambe", "binario"], corpo: [
      P("CONCETTI CRUCIALI"),
      L(["Non costruire mai due gambe su una persona.", "Rovina i leader, corrompe la loro mente e la loro etica di lavoro."]),
      P("REGOLE POWER LEG"),
      L(["Il primo recruit va nella common leg", "Il secondo recruit può andare nella money leg / inner / weak leg", "Più grande la power leg = più forte il team"]),
      P("SPILLOVER"),
      L(["Lo spillover non ti è dovuto (sii grato e dillo ad alta voce → scrivi alla tua upline ora)", "Lo spillover non è “il tuo team” (non intervenire se non te lo dice la tua upline / se non organizzi il lavoro lì)", "Chiedi sempre alla upline prima di lavorare con lo spillover", "Se lo lavori, trattalo con più cura e rispetto", "Sottolinea e rinforza il lavoro che la upline sta facendo lì"]),
      RIF("Sto costruendo radici superficiali o profonde? Quanto è profondo il mio team? Quanto controllo ho in profondità?"),
      CH("Radici profonde costruiscono organizzazioni incrollabili."),
    ]},
    { id: "b-edif", t: "Edification & Appreciation", tag: ["apprezzamento", "cultura", "negatività", "promuovere", "aspettative"], corpo: [
      P("Le organizzazioni che durano nel tempo fanno uno switch da: aspettative → apprezzamento"),
      P("I grandi leader:"),
      L(["Non si aspettano nulla", "Apprezzano tutto", "Non avvelenano mai la cultura con negatività sottile"]),
      P("PIÙ diventi un grande promoter del sistema, dell’azienda, della tua upline ecc., PIÙ in fretta crescerai!"),
      P("Costruire la cultura sbagliata rende molto difficile scalare."),
      RIF("Chi puoi apprezzare pubblicamente questa settimana?"),
      CH("L’apprezzamento moltiplica la lealtà."),
    ]},
    { id: "b-recog", t: "Recognition", tag: ["riconoscimento", "celebrare", "premiare", "promozioni"], corpo: [
      P("Il riconoscimento è una leva enorme di crescita. Bilanciamento tra: vendere la destinazione ⇄ ricordare che la strada è ancora lunga"),
      P("Il recognition non è solo per i rank:"),
      L(["company promotions", "costanza", "ticket holders", "presenza e attitude", "ecc."]),
      P("Sii creativo."),
      RIF("Cosa puoi riconoscere ora? Perché ciò che riconosci viene incentivato."),
      CH("Ciò che celebri si ripete."),
    ]},
    { id: "b-whatsapp", t: "WhatsApp Group Management", tag: ["whatsapp", "gruppo", "gruppi", "negatività", "chat", "discord", "pulizia"], corpo: [
      P("Tema sottile ma importantissimo! Se non lo gestisci, ti rallenterà."),
      N(["Metti policies & procedures nella descrizione", "Gestisci la negatività solo in privato", "Rispondi sempre — sii visibilmente attivo (anche nei gruppi upline)", "Scadenza messaggi ogni 7–30 giorni", "Insegna al team come scrivere (niente negatività, domande formulate bene e rilevanti. Molte cose vanno scritte sul DISCORD dell’azienda.)", "Pulizia totale ogni 90 giorni di persone inattive"]),
      RIF("Il mio gruppo sta aggiungendo chiarezza o rumore? Evita che ogni piccolo team crei il suo gruppo e peggio ancora una “community name”. Quello che faccio tende a duplicare. Se creo un gruppo e un nome community, che messaggio sto mandando alla mia downline?"),
    ]},
    { id: "b-testimonials", t: "Testimonials", tag: ["testimonianza", "storia", "2 minuti", "prodotto", "business"], corpo: [
      P("Max 2 minuti."),
      N(["Testa il tuo testimonial", "Scrivilo", "Dillo a qualcuno / registrati e mandalo alla tua upline"]),
      P("Usa testimonianze per prodotti e business: entrambe contano."),
      F(["Il mio testimonial — Prodotto", "Il mio testimonial — Business"]),
      CH("Le storie creano convinzione più velocemente delle spiegazioni."),
    ]},
    { id: "b-relatore", t: "Come diventare un relatore (certificato)", tag: ["speaker", "relatore", "palco", "marker", "paura", "evento personale"], corpo: [
      P("Scansiona il QR code → CLICK → sezione Relator"),
      P("Final check DOPO aver visto i video (torna qui e spunta):"),
      CHK(["Conosco il processo", "Farò il mio primo evento personale (online / offline)"]),
      Q("CHI HA IL MARKER ED È SPEAKER… È CHI FA PIÙ SOLDI!! Vuoi diventarne uno? AFFRONTA LA PAURA."),
    ]},
  ]},

  { id: "dup", titolo: "Sezione 3 — Duplication", emoji: "🔁", cards: [
    { id: "d-sistemi", t: "Systems & Processes — The System Rule", tag: ["sistema", "sistemi", "personalizzare", "duplicazione", "tempo", "skill"], corpo: [
      P("Sistemi • Processi • Duplicazione"),
      P("Un sistema è qualcosa che: tutti conoscono · tutti usano · e FUNZIONA"),
      ATT("Stai estremamente attento a creare un tuo “sub-sistema”. Rompe il ciclo generale e può rovinare la duplicazione."),
      P("THE LEADERS FUNNEL CONCEPT"),
      L(["I sistemi ti comprano TEMPO", "Il tempo serve per sviluppare SKILL", "Skill = fiducia → crea LEADER", "I leader costruiscono SUCCESSO"]),
      P("Nel tuo team, entropia e caos sono normali — solo se vengono reindirizzati nei sistemi."),
      RIF("Quale sistema sono tentato di “personalizzare” invece di usare così com’è?"),
      CH("Sistemi prima. Talento dopo."),
    ]},
    { id: "d-rules", t: "Duplication Rules", tag: ["duplicazione", "terze parti", "map", "click", "sistema"], corpo: [
      L(["Il 95% delle volte fai ciò che duplica", "Non ciò che funziona solo per TE", "Vai più lento se serve — ma in un modo che tutti possono fare", "Usa terze parti anche quando potresti evitarle", "Punta il successo sul sistema, non su te stesso (quando racconti le tue storie ecc.)"]),
      P("CHECK"),
      CHK(["Prioritizzo la duplicazione rispetto all’efficienza personale", "Uso terze parti in modo costante — il mio indice è la mia metrica di successo", "Do credito al sistema per i risultati"]),
      P("STAI USANDO LA MAP, CLICK E IL SISTEMA — DA 1 A 10 QUANTO?"),
      F(["Il mio voto (1–10)"]),
      CH("Ciò che duplica scala. Ciò che non duplica, muore con te."),
    ]},
    { id: "d-connected", t: "Stay Connected — Always", tag: ["ultima persona", "invisibile", "contatto", "restare in contatto", "ultimo entrato"], corpo: [
      P("Resta in contatto con TUTTI. L’ultima persona nel tuo team è la più importante. È come il tuo prossimo respiro."),
      P("Devono: vederti · sentirti · imparare da te"),
      RIF("Chi è l’ultima persona nella mia organizzazione in questo momento? Quando è stata l’ultima volta che l’ho contattata? (data) Come?"),
      CH("La crescita si ferma quando le persone si sentono invisibili."),
    ]},
  ]},

  { id: "cult", titolo: "Sezione 4 — Culture & Communication", emoji: "🗣️", cards: [
    { id: "c-intro", t: "Cultura", tag: ["cultura"], corpo: [
      Q("La cultura non è ciò che dici. La cultura è ciò che permetti, correggi e ripeti."),
    ]},
    { id: "c-corporate", t: "Corporate & Professionalism", tag: ["corporate", "be club", "azienda", "screenshot", "upline", "professionalità"], corpo: [
      P("Come trattare corporate:"),
      L(["Sii gentile", "Ricontrolla con la upline", "Fai screenshot delle cose importanti (sono umani anche loro e possono sbagliare)"]),
      RIF("Comunico con BE corporate in modo professionale e rispettoso? (SÌ / NO)"),
      CH("La professionalità protegge tutti."),
    ]},
    { id: "c-policies", t: "Policies, Procedures, Values", tag: ["regole", "policy", "comportamenti", "diversità", "conseguenze", "correggere"], corpo: [
      P("Qui sotto troverai un documento che sei fortemente incoraggiato a leggere e studiare. In questo global team:"),
      L(["I comportamenti sbagliati non sono accettati, a prescindere dal volume generato.", "La diversità è rispettata e protetta — finché non ferisce le persone o danneggia ciò che stiamo costruendo insieme."]),
      P("Chiediti sempre:"),
      L(["Qual è la conseguenza se non faccio questa cosa?", "Qual è la conseguenza se non correggo questa cosa nel team?"]),
      CH("Ciò che non correggi, lo approvi."),
    ]},
    { id: "c-monster", t: "Kill the monster early", tag: ["problema nel team", "correggere", "comportamento sbagliato", "chiedere aiuto", "upline", "affrontare subito"], corpo: [
      P("IMPORTANT CONCEPT"),
      L(["Uccidi il mostro quando è ancora un bambino.", "Piccoli problemi ignorati diventano cancro culturale."]),
      RIF("Quale comportamento avrebbe dovuto essere affrontato prima? COME farò la prossima volta?"),
      REC("Chiedere aiuto alla tua upline o esprimere cosa sta succedendo nel team è un meccanismo di PROTEZIONE che salva tantissime “vite”! Fallo, non avere paura!"),
      CH("La correzione precoce salva le organizzazioni."),
    ]},
    { id: "c-comm", t: "Communication rules", tag: ["comunicazione", "terminologia", "rimproverare", "complimenti", "privato", "pubblico"], corpo: [
      L(["Allinea sempre la terminologia con la tua upline e con l’azienda", "Assicurati che la comunicazione arrivi fino all’ultima persona entrata", "Questo crea duplicazione e senso di appartenenza", "Rimprovera sempre in privato", "Fai complimenti sempre in pubblico"]),
      RIF("Chi è l’ultima persona nel mio team che ha bisogno di comunicazione più chiara?"),
      CH("Comunicazione chiara crea fiducia."),
    ]},
    { id: "c-libri", t: "Books on communication", tag: ["libri", "comunicazione"], corpo: [
      L(["Everyone Communicates, Few Connect — John Maxwell", "How to Win Friends and Influence People — Dale Carnegie"]),
      CHK(["Sto migliorando attivamente le mie skill di comunicazione"]),
      CH("La comunicazione è una skill imparabile."),
    ]},
    { id: "c-feedback", t: "How to give feedback", tag: ["feedback", "critica", "correggere", "privato", "aiutarti a crescere", "script"], corpo: [
      P("Sempre in privato. Sempre incorniciato così:"),
      SCR("“Te lo dico perché voglio aiutarti a crescere.”"),
      P("CHECK"),
      CHK(["Il feedback è diretto", "Il feedback è rispettoso", "Il feedback è orientato alla crescita"]),
      CH("Il feedback costruisce leader quando c’è fiducia."),
    ]},
    { id: "c-knighted", t: "Knighted Speaker — cos’è?", tag: ["fiducia", "reputazione", "speaker", "relazioni nel team", "crossline", "phase 1"], corpo: [
      P("Essere knighted speaker significa fiducia."),
      L(["La fiducia di tutta la community", "Leader con cui non hai mai lavorato contano su di te", "Tutto ciò che fai fuori dal palco conta doppio"]),
      P("È difficile da ottenere. È facile da perdere."),
      P("Modi per perderlo:"),
      L(["Relazioni sessuali dentro il team", "Mancare di rispetto alla crossline", "Non seguire policies and procedures", "Non essere in phase 1"]),
      RIF("Mi sto comportando in modo da proteggere la fiducia in ogni momento? Mi sto comportando proteggendo l’azienda, la community, il team e le altre crossline? Sto facendo cose che non vorrei che altri facessero? (SÌ / NO)"),
      CH("La reputazione richiede anni per costruirsi e secondi per perdersi."),
    ]},
    { id: "c-boss", t: "Boss vs Leader", tag: ["boss", "esempio", "umiltà", "rank", "responsabilità"], corpo: [
      L(["Resta in auto-consapevolezza e shadow work. Sii umile.", "Non dire mai alle persone di fare ciò che tu non fai.", "Il rank non ti dà mai il diritto di sviare. Più alto il rank, più alta la responsabilità."]),
      RIF("Dove devo guidare di più con l’esempio?"),
      CH("La leadership si vive, non si dichiara."),
    ]},
    { id: "c-ciclo", t: "How to close a cycle", tag: ["fine ciclo", "chiudere il ciclo", "volume", "upline", "rank", "ultimi giorni"], corpo: [
      P("Chiudere i cicli imposta la cultura del team. Assicurati di esserci e aiutare chi è in difficoltà! La maggior parte dei rank si chiude negli ultimi 1–3 giorni!"),
      P("Questo è un gioco mentale, non un gioco di rank. Passa tempo con chi sta chiudendo forte, aiutali anche se sono crossline!"),
      P("I cicli chiusi creano pelle dura. Qui sotto trovi come dovresti comunicare alla tua upline la situazione a fine ciclo:"),
      L(["VOLUME SE TUTTO VA MALE (sicuro 100%)", "VOLUME SE LE COSE VANNO NORMALI", "VOLUME SE LE COSE VANNO POSITIVE", "VOLUME SE LE COSE VANNO MOLTO BENE E CHIUDIAMO TANTE COSE"]),
      RIF("FINAL REFLECTION — Come chiuderò questo prossimo ciclo?"),
    ]},
  ]},

  { id: "cust", titolo: "Sezione 5 — Customer", emoji: "🤝", cards: [
    { id: "r-service", t: "Customer Service vs Customer Experience", tag: ["cliente", "servizio", "esperienza", "lealtà"], corpo: [
      P("Retention • Experience • Long-term value"),
      L(["CUSTOMER SERVICE risolve problemi.", "CUSTOMER EXPERIENCE costruisce lealtà."]),
      P("Libro di riferimento: Unreasonable Hospitality"),
    ]},
    { id: "r-win", t: "The Customer Has to Win", tag: ["cliente vince", "progressi", "pac", "lungo periodo"], corpo: [
      P("Il cliente deve vincere. Vincere non significa sapere tutto. Vincere significa vedere progressi."),
      P("Stiamo giocando un gioco di lungo periodo. (PAC …)"),
      RIF("Che cosa significa “vincere” per il mio cliente medio? Come posso farlo sentire meglio? Cosa posso fare per aggiungere il MIO TOCCO?"),
      CH("Il progresso crea fiducia. La fiducia crea retention."),
    ]},
    { id: "r-nonneg", t: "Be careful — Non-negotiables", tag: ["negatività", "feedback negativi", "gruppi", "canali aziendali", "ticket", "trader", "cliente arrabbiato", "lamentela"], corpo: [
      L(["NON dare potere a clienti che diventano trader sopra al tuo team", "NON permettere feedback negativi nei gruppi — gestisci solo in privato / usa i canali aziendali (i nuovi non capirebbero e andrebbero in panico)", "Usa i canali aziendali per condividere feedback e risolvere ticket. Niente negatività."]),
      P("CHECK"),
      CHK(["Proteggo l’ambiente del team", "Reindirizzo i problemi ai canali corretti"]),
      CH("Un ambiente pulito protegge la crescita."),
    ]},
    { id: "r-retention", t: "Retention = Expectation management", tag: ["retention", "aspettative", "lamentele", "risultati lenti", "expectation"], corpo: [
      P("La retention è fortemente collegata alle aspettative. (Per questo il processo con cui fai entrare le persone conta tantissimo!)"),
      P("Le persone che ricevono aspettative corrette:"),
      L(["Sono più inclini a restare e lavorare", "Non si lamentano se i risultati sono lenti", "Non ti incolpano per i loro fallimenti", "Rispettano di più la leadership"]),
      RIF("I miei clienti capiscono chiaramente cosa aspettarsi? (SÌ / NO)"),
      CH("Aspettative chiare prevengono delusione."),
    ]},
    { id: "r-90", t: "The 90-days more rule (+90)", tag: ["+90", "mollare", "vuole smettere", "disdire", "cancellare", "retention", "cliente vuole andarsene"], corpo: [
      P("Il tuo obiettivo è estendere la vita di ogni cliente o distributore di altri 90 giorni quando vuole mollare."),
      RIF("Cosa posso chiedergli di fare — o fare con lui — per guadagnare altri 90 giorni?"),
      CH("La retention si guadagna, non si forza."),
    ]},
    { id: "r-errori", t: "10 common mistakes + 1", tag: ["errori", "product of the product", "trainer", "educatori", "sistema centrale"], corpo: [
      P("Evita questi comportamenti:"),
      N(["Costruire altre community sotto quella principale troppo presto", "Lamentarsi che la tua upline potrebbe fare di più", "La mentalità del “only if”", "Ignorare le conseguenze non intenzionali", "Sovrascrivere il sistema centrale", "Spendere i soldi fuori dal business senza consapevolezza", "Aspettarsi profitti pesanti troppo presto", "Prenderti responsabilità che appartengono a WOW o al sistema BE", "Portare altri educatori a pagamento nel team", "Portare altri trainer (gratis o a pagamento) nel team"]),
      P("+1 BONUS — Non essere product of the product ovviamente è la radice di tutto il male! Essere product of the product NON significa diventare il più grande esperto, ma SÌ saper guidare un cliente nelle prime fasi."),
      RIF("Quale errore devo evitare consapevolmente da oggi? Come lo sistemo? Metti questo tempo nel calendario + trova la fonte della soluzione."),
      REC("Evitare le cose che dovresti fare è la causa del fallimento certo."),
    ]},
    { id: "r-calendario", t: "End — Eventi da bloccare in calendario", tag: ["calendario", "convention", "eventi", "pianificare", "6-12 mesi", "take control", "summit"], corpo: [
      P("Programma sempre in anticipo & metti in calendario:"),
      F(["Company conventions — data", "International NWM events — data", "Team conventions — data", "Take controls — data", "Summer initiatives — data", "WOW summits / bootcamps — data"]),
      P("Inizia a pianificare 6–12 mesi! Più grande è l’orizzonte temporale, più grande è l’obiettivo!"),
      CHK(["Il mio calendario riflette una visione di lungo periodo. Quanto lontano riesco a pensare? Fine ciclo? Trimestrale? 12 mesi?"]),
      CH("Ciò che pianifichi, lo frequenti."),
    ]},
    { id: "r-cta", t: "CTA — Le tue prossime azioni", tag: ["azioni", "20 persone", "skill", "libri", "recluta"], corpo: [
      L(["Recluta 20 nuove persone nei prossimi 30–90 giorni. Crea un NUOVO TEAM!", "Mostra alla tua downline che sei capace di guidarla (guidare gli altri!)", "Scegli 3 skill e imparale nei prossimi 90 giorni", "Compra 3 libri — la tua libreria parla più forte della tua TV"]),
      F(["Le mie 3 skill", "I miei 3 libri"]),
    ]},
    { id: "fin", t: "Principio finale", tag: ["esecuzione", "primi"], corpo: [
      Q("I leader agiscono per primi. L’ESECUZIONE NON SI FERMA MAI."),
      P("Volume 1 · 2026 — © Join The Dream"),
    ]},
  ]},
];

// Indice per situazione: "Cosa faccio se…"
export const SITUAZIONI = [
  { id: "mollare", e: "🚪", q: "Qualcuno vuole mollare", d: "Un membro o un cliente sta per andarsene", cards: ["r-90", "l-mollare", "r-retention"] },
  { id: "feedback", e: "💬", q: "Devo dare un feedback", d: "Correggere o fare un appunto a qualcuno del team", cards: ["c-feedback", "c-comm", "c-monster"] },
  { id: "conversazione", e: "🫂", q: "Devo avere una conversazione difficile", d: "Qualcosa che sto evitando", cards: ["b-crucial", "c-feedback", "c-monster"] },
  { id: "negativita", e: "☣️", q: "Qualcuno si lamenta o porta negatività", d: "Nel gruppo, o da un cliente", cards: ["r-nonneg", "b-whatsapp", "c-monster", "b-edif"] },
  { id: "whatsapp", e: "📱", q: "Gestire il gruppo WhatsApp", d: "Regole, pulizia, cosa si scrive dove", cards: ["b-whatsapp", "r-nonneg"] },
  { id: "nuovo", e: "🆕", q: "È appena entrato un nuovo", d: "Cosa fare nei primi giorni", cards: ["b-gps", "b-verbatim", "r-retention", "d-connected"] },
  { id: "invito", e: "✉️", q: "Devo invitare / scrivere a un contatto", d: "Messaggio di invito e principi", cards: ["b-invito-pratica", "b-inviting", "b-5x5"] },
  { id: "followup", e: "🔁", q: "Il prospect ha detto NO o FORSE", d: "Follow-up e referral (con script)", cards: ["b-followup", "b-closing"] },
  { id: "closing", e: "🎯", q: "Devo chiudere un prospect", d: "Errori classici di closing", cards: ["b-closing", "b-testimonials", "b-followup"] },
  { id: "delega", e: "🧩", q: "Devo delegare o formare qualcuno", d: "Tell · Show · Try · Do", cards: ["b-delegare", "b-kt", "b-core"] },
  { id: "team-fermo", e: "🧊", q: "Il team è fermo / non produce", d: "Come far agire le persone", cards: ["b-atg", "b-continuity", "d-connected", "b-recog"] },
  { id: "invisibile", e: "👻", q: "Qualcuno si sente invisibile", d: "L’ultima persona del team", cards: ["d-connected", "b-continuity", "c-comm"] },
  { id: "ciclo", e: "🏁", q: "Fine ciclo: come comunico alla upline", d: "E come chiudere forte", cards: ["c-ciclo", "r-calendario"] },
  { id: "spillover", e: "🌊", q: "Spillover e power leg", d: "Dove metto il secondo recruit? Posso lavorare lo spillover?", cards: ["b-power"] },
  { id: "settimana", e: "📅", q: "Pianificare la settimana / i miei obiettivi", d: "Tempo, non negoziabili, 90-180-365", cards: ["l-misure", "l-pianificare", "l-obiettivi", "b-tracker"] },
  { id: "kpi", e: "📊", q: "Fare il check trimestrale", d: "KPI del team e personali (ogni 3 mesi)", cards: ["b-kpi-team", "b-kpi-self"] },
  { id: "corporate", e: "🏢", q: "Devo scrivere a corporate / risolvere un ticket", d: "Come comportarsi", cards: ["c-corporate", "r-nonneg", "c-policies"] },
  { id: "cliente", e: "😊", q: "Gestire le aspettative di un cliente", d: "Perché resta e come farlo vincere", cards: ["r-retention", "r-win", "r-service"] },
  { id: "evento", e: "🎤", q: "Organizzare un evento o diventare speaker", d: "Primo evento, tour, relatore", cards: ["b-target", "b-relatore", "c-knighted"] },
  { id: "social", e: "📸", q: "Social e contenuti del team", d: "Il calcolo dell’effetto leva", cards: ["b-social"] },
  { id: "scoraggiato", e: "🔥", q: "Mi sento scoraggiato / do la colpa", d: "Responsabilità, problemi, mindset", cards: ["pre-power", "l-q1", "l-q2", "l-cose", "intro-resp"] },
  { id: "sistema", e: "⚙️", q: "Sono tentato di fare a modo mio", d: "Duplicazione e sistema", cards: ["d-sistemi", "d-rules", "r-errori"] },
];

// Routine settimanale: checklist (spuntabile ogni settimana)
export const ROUTINE_CHECK = [
  { id: "r1", t: "Ho bloccato in calendario i miei non negoziabili", card: "l-pianificare" },
  { id: "r2", t: "Ho contattato l’ultima persona entrata nel team", card: "d-connected" },
  { id: "r3", t: "Ho fatto follow-up su NO e FORSE (e chiesto referral)", card: "b-followup" },
  { id: "r4", t: "Ho dedicato tempo a far agire il team (ATG)", card: "b-atg" },
  { id: "r5", t: "Ho apprezzato / riconosciuto qualcuno in pubblico", card: "b-edif" },
  { id: "r6", t: "Ho avuto le conversazioni private che stavo evitando", card: "b-crucial" },
  { id: "r7", t: "Ho postato ogni giorno (o fatto la sessione di shooting)", card: "b-social" },
  { id: "r8", t: "Ho controllato il gruppo WhatsApp (negatività, domande, pulizia)", card: "b-whatsapp" },
  { id: "r9", t: "Ho passato tempo dal vivo con le persone", card: "b-relazioni" },
  { id: "r10", t: "Ho fatto Tell · Show · Try con almeno una persona", card: "b-kt" },
];
export const TRACKER_VOCI = ["Inviti inviati", "Presentazioni fatte", "Follow-up completati", "Nuovi contatti aggiunti"];

export const ALL_CARDS = SEZIONI.flatMap(s => s.cards.map(c => ({ ...c, sezione: s.titolo, sezId: s.id })));
export const CARD_BY_ID = Object.fromEntries(ALL_CARDS.map(c => [c.id, c]));

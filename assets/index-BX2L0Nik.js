(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={water:{name:`Wasser`,lt:`vandens`,icon:`💧`},tea:{name:`Tee`,lt:`arbatos`,icon:`🍵`},juice:{name:`Saft`,lt:`sulčių`,icon:`🧃`},coffee:{name:`Kaffee`,lt:`kavos`,icon:`☕`}},t={accept:{label:`Angenommen`,help:`Annehmen`,line:`Prašom.`,meaning:`Bitte sehr. Du bekommst das angebotene Getränk.`},decline:{label:`Abgelehnt`,help:`Ablehnen`,line:`Gerai.`,meaning:`Okay. Dein Gegenüber akzeptiert die Ablehnung.`},request:{label:`Um etwas anderes gebeten`,help:`Um etwas anderes bitten`,line:`Taip, prašom.`,meaning:`Ja, bitte sehr. Dein Gegenüber reicht dir das gewünschte Getränk.`}},n={accept:`Taip, ačiū.`,decline:`Ne, ačiū.`},r=t=>`Gal galima ${e[t].lt}?`,i=e=>`Ne, ačiū. ${r(e)}`,a=[{clip:`offer-tea`,role:`Gastgeberin`,lt:`Gal arbatos?`,de:`Möchtest du Tee?`},{clip:`request-water`,role:`Gast`,lt:i(`water`),de:`Nein, danke. Könnte ich Wasser bekommen?`},{clip:`reply-request`,role:`Gastgeberin`,lt:`Taip, prašom.`,de:`Ja, bitte sehr.`},{clip:`thanks`,role:`Gast`,lt:`Ačiū!`,de:`Danke!`}],o=[{id:`modell`,title:`Modell`,ids:[`modell`]},{id:`mit-hilfe`,title:`Mit Hilfe`,ids:[`gedeckter-tisch`,`abendessen`,`familienbesuch`]},{id:`selbststaendig`,title:`Selbstständig`,ids:[`fruehstueck`,`verwandte`,`wochenende`]},{id:`weiterueben`,title:`Weiterüben`,optional:!0,ids:[`bitte-ueben`,`nachmittag`,`hoeren`]}],s={modell:{title:`Modellgespräch`,mode:`model`,summary:`Einen ganzen Austausch hören und verstehen.`},"gedeckter-tisch":{title:`Am gedeckten Tisch`,mode:`guided`,offer:`water`,want:`water`,example:`accept`},abendessen:{title:`Zum Abendessen`,mode:`guided`,offer:`juice`,want:`water`,example:`request`},familienbesuch:{title:`Beim Familienbesuch`,mode:`guided`,offer:`tea`,goal:`Du möchtest gerade nichts trinken.`,example:`decline`},fruehstueck:{title:`Beim Frühstück`,mode:`independent`,offer:`coffee`,want:`coffee`,example:`accept`},verwandte:{title:`Bei Verwandten`,mode:`independent`,offer:`water`,goal:`Du hast schon genug getrunken.`,example:`decline`},wochenende:{title:`Am Wochenende`,mode:`independent`,offer:`coffee`,want:`tea`,example:`request`},"bitte-ueben":{title:`Um ein Getränk bitten`,mode:`drill`,summary:`Eine vertraute Bitte in kurzen Runden üben.`},nachmittag:{title:`Am Nachmittag`,mode:`independent`,offer:`tea`,want:`coffee`,example:`request`},hoeren:{title:`Nur hören`,mode:`listening`,summary:`Ein angebotenes Getränk erkennen.`,offer:`juice`}};function c(e){return e.want&&e.want!==e.offer?e.want:e.offer===`water`?`tea`:`water`}var l={id:`familientisch`,title:`Am Familientisch`,goal:`Ich kann ein Getränkeangebot verstehen und auf Litauisch annehmen, ablehnen oder um etwas anderes bitten.`,groups:o,tasks:s,modelPrompt:`Hör zu: Was wird angeboten, und was bekommt der Gast am Ende?`,modelLines:a,modelCueTimes:[0,2.64,8.112,10.416],modelDecision:{title:`Warum bittet der Gast um Wasser?`,text:`Die Gastgeberin bietet Tee an. Der Gast möchte Wasser. Deshalb sagt er erst Nein und bittet dann um Wasser.`},strategy:[`Was wurde angeboten?`,`Passt es zu deinem Wunsch?`,`Wenn nicht: Möchtest du etwas anderes oder gerade gar nichts?`],conditions:e,intentions:t,offerLabel:`Angebot`,offerClip:e=>`offer-${e}`,offerText:t=>`Gal ${e[t].lt}?`,answerPrompt:`Jemand bietet dir etwas an. Hör zu und reagiere auf Litauisch.`,phrase:(e,t)=>t===`request`?{text:i(c(e)),clip:`request-${c(e)}`}:{text:n[t],clip:t},reply:(e,n)=>({...t[n],clip:`reply-${n}`}),hearingQuestion:`Welches Getränk wurde angeboten?`,heardResult:e=>`Angeboten wurde ${e.name}.`,choiceFeedback:`Die ausgewählte Antwort passt zum Angebot und zu deinem Wunsch.`,drill:{ids:[`water`,`tea`,`juice`],items:e,prompt:`Bitte auf Litauisch um dieses Getränk.`,phrase:e=>({text:r(e),clip:`ask-${e}`}),followup:`nachmittag`,followupLabel:`Am Nachmittag versuchen`,followupPrompt:`Probiere dieselbe Bitte mit einem anderen Getränk in einem ganzen Gespräch aus.`},drillId:`bitte-ueben`,drillLabel:`Bitte üben`},u={play:`<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>`,pause:`<path fill="currentColor" stroke="none" d="M7 5h4v14H7zm6 0h4v14h-4z"/>`,back:`<path d="m12 5-7 7 7 7M5 12h14"/>`,next:`<path d="m12 5 7 7-7 7M19 12H5"/>`,down:`<path d="m6 9 6 6 6-6"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,home:`<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>`,book:`<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>`,text:`<path d="M6 20h12V4H6zM9 8h6m-6 4h6m-6 4h4"/>`,help:`<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/>`,write:`<path d="m4 20 4-.8L20 7l-3-3L5 16zM14 7l3 3"/>`,speak:`<path d="M20 11a8 8 0 0 1-8 8H4l1.7-3.4A8 8 0 1 1 20 11z"/>`,choice:`<path d="M10 6h10M10 12h10M10 18h10M4 6h.01M4 12h.01M4 18h.01"/>`,send:`<path d="m3 4 18 8-18 8 4-8zm4 8h14"/>`,check:`<path d="m5 12 4 4L19 6"/>`,download:`<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>`,retry:`<path d="M4 5v5h5M4 10a8 8 0 1 1 1 8"/>`,eye:`<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2"/>`};function d(e){return`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u[e]}</svg>`}var f=[[`krank-podcast`,`Podcast schauen`],[`krank-wortschatz`,`Wörter & Phrasen`],[`krank-verstehen`,`Hören & Lesen`],[`krank-ueben`,`Routinen üben`],[`krank-schreiben`,`Selbst schreiben`]],p={id:`krank-sein`,title:`Krank sein und ein Treffen absagen`,goal:`Ich kann auf Litauisch absagen, eine Beschwerde nennen und eine Rückfrage beantworten.`,tasks:Object.fromEntries(f.map(([e,t])=>[e,{title:t}]))},m=f.map(([e])=>e),ee=`lhi5H68qEkM`,h={nose:{lt:`Man bėga nosis.`,de:`Meine Nase läuft.`,word:{lt:`nosis`,de:`Nase`,type:`N`}},cough:{lt:`Aš kosėju.`,de:`Ich huste.`,word:{lt:`kosėti`,de:`husten`,type:`V`}},fever:{lt:`Turiu temperatūros.`,de:`Ich habe Fieber.`,word:{lt:`temperatūra`,de:`Temperatur`,type:`N`}},throat:{lt:`Man skauda gerklę.`,de:`Ich habe Halsschmerzen.`,word:{lt:`gerklė`,de:`Hals, Kehle`,type:`N`}},cancel:{lt:`Šiandien negaliu ateiti.`,de:`Ich kann heute nicht kommen.`},askFever:{lt:`Ar turi temperatūros?`,de:`Hast du Fieber?`},noFever:{lt:`Ne, neturiu temperatūros.`,de:`Nein, ich habe kein Fieber.`},askCough:{lt:`Ar kosėji?`,de:`Hustest du?`},getWell:{lt:`Sveik!`,de:`Gute Besserung!`}},te=[`nose`,`cough`,`fever`,`throat`];function ne(){let e=[`#sid:KrankSeinCore01`,`#fcicid`,`#sn:Krank sein und ein Treffen absagen`,`#st:Advanced Language`,`#mn:Language 1»3+2`,`#tn:DefaultTheme`,`#tc:BlueGray`,`#da:8`,`#ao:1`,`#fn:#	#fn:German	#fn:Lithuanian	#fn:Unused	#fn:Family	#fn:W.Type	#fn:Source	#fn:Media`,`#la:#	#la:De	#la:Lt`],t=[];for(let{de:e,lt:n,word:r}of Object.values(h))t.push([e,n,``,``,`S`,``,``]),r&&t.push([r.de,r.lt,``,`${n} (${e})`,r.type,``,``]);let n=t.map((e,t)=>[t+1,...e].join(`	`));return[...e,...n,``].join(`
`)}var re={lt:`Labas! Šiandien negaliu ateiti. Aš kosėju ir turiu temperatūros.`,de:`Hallo! Ich kann heute nicht kommen. Ich huste und habe Fieber.`},ie=[[`Milda`,`Labas! Ar šiandien ateisi vakarienės?`,`Hallo! Kommst du heute zum Abendessen?`],[`Tomas`,`Labas! Šiandien negaliu ateiti. Man skauda gerklę.`,`Hallo! Ich kann heute nicht kommen. Ich habe Halsschmerzen.`],[`Milda`,h.askFever.lt,h.askFever.de],[`Tomas`,h.noFever.lt,h.noFever.de],[`Milda`,`Supratau. Sveik!`,`Verstehe. Gute Besserung!`],[`Tomas`,`Ačiū!`,`Danke!`]],ae=[{prompt:`Welche Phrase bedeutet „Meine Nase läuft“?`,options:[`Aš kosėju.`,`Man bėga nosis.`,`Turiu temperatūros.`],correct:1,clip:`nose`},{prompt:`Setz das Wort für „Hals“ ein: Man skauda ___.`,options:[`nosį`,`galvą`,`gerklę`],correct:2,clip:`throat`},{cue:`Ich huste.`,clip:`cough`},{cue:`Ich habe Fieber.`,clip:`fever`},{cue:`Ich habe Halsschmerzen.`,clip:`throat`}],oe={opening:`Labas! Ar šiandien ateisi pas mus?`,cancel:`Šiandien negaliu ateiti. Aš kosėju.`,question:h.askFever.lt,options:[h.cough.lt,h.fever.lt,h.noFever.lt],correct:2},g={role:`Ieva fragt, ob du zum Kaffee kommst. Deine Nase läuft, aber du hustest nicht.`,opening:`Labas! Ar šiandien ateisi kavos?`,question:h.askCough.lt,hints:[[`Sag zuerst, ob du kommst. Nenne dann die Beschwerde, die deine Absage erklärt.`,`Šiandien negaliu …`,`Šiandien negaliu ateiti. Man bėga nosis.`,`guided-cancel`],[`Ieva fragt nach Husten. Laut Rollenkarte hast du keinen Husten.`,`Ne, …`,`Ne, nekosėju.`,`guided-reply`]]},se=[{role:`Lina lädt dich zum Spaziergang ein. Du hast Halsschmerzen und Fieber. Sag für heute ab und nenne zuerst die Halsschmerzen.`,opening:`Labas! Ar šiandien einam pasivaikščioti?`,question:h.askFever.lt,example:[`Šiandien negaliu. Man skauda gerklę.`,`Taip, turiu temperatūros.`]},{role:`Matas fragt, ob du ihn heute besuchst. Deine Nase läuft und du hustest. Sag ab und nenne zuerst den Schnupfen.`,opening:`Labas! Ar šiandien ateisi pas mane?`,question:h.askCough.lt,example:[`Šiandien negaliu ateiti. Man bėga nosis.`,`Taip, kosėju.`]}];function _(e,t=!1){return`<p class="${t?`own-message`:`podcast-message`}" lang="lt">${e}</p>`}function ce(e){return _(e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`),!0)}function v(e,t,n){return`<p class="feedback podcast-feedback" data-result="${e===t?`correct`:`incorrect`}" role="status">${n}</p>`}function y({button:e,audioButton:t,taskLink:n,taskHash:r,notice:i,update:a,mark:o,save:s}){let c=[],l=!1,u=(t,n,r=``,i)=>e(t,`podcast-${n}`,r,i),f=e=>n(e,`Weiter: ${p.tasks[e].title}`,`primary`),y=(e,n,r=``)=>t(e,n,{text:r});function le(e){return`<p>Paulius spricht langsam über Krankheit und typische Erkältungsbeschwerden. Wenn du magst, achte darauf, welche Beschwerden du schon erkennst.</p>
      <iframe class="podcast-player" title="Being Sick in Lithuanian – Slow Lithuanian Podcast"
        src="https://www.youtube-nocookie.com/embed/${ee}" referrerpolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
      <p class="muted"><a href="https://www.youtube.com/watch?v=${ee}" target="_blank" rel="noopener noreferrer">Auf YouTube öffnen</a>, falls der Player hier nicht lädt.</p>
      <div class="actions">${e.best?f(`krank-wortschatz`):u(`Weiter: Wörter & Phrasen`,`finish`,`krank-wortschatz`,`primary`)}</div>`}function b(e){return`<ul class="podcast-phrases">${e.map(e=>{let{lt:t,de:n,word:r}=h[e];return`<li><div><strong lang="lt">${t}</strong><p>${n}</p>${r?`<small><span lang="lt">${r.lt}</span> – ${r.de}</small>`:``}</div>
        ${y(`${t} anhören`,e)}</li>`}).join(``)}</ul>`}function x(e){return`<section><h2>Aus der Folge</h2>${b(te)}</section>
      <section><h2>Für den Chat ergänzt</h2>${b(Object.keys(h).filter(e=>!te.includes(e)))}</section>
      <div class="actions">${e.best?f(`krank-verstehen`):u(`Weiter: Hören & Lesen`,`finish`,`krank-verstehen`,`primary`)}</div>`}function ue(e){return e===`krank-wortschatz`?`<a class="lesson-download" href="data:text/plain;charset=utf-8,${encodeURIComponent(ne())}" download="Krank_sein_Kern_01.txt" aria-label="Für Memorion herunterladen">${d(`download`)}Memorion</a>`:``}function S(e,t,n,r,i=`de`){return`<div class="response-options podcast-options">${e.map((e,a)=>{let o=n===a,s=n!==void 0&&a===r,c=o&&!s,l=s?`correct`:c?`incorrect`:`neutral`,u=s?`${d(`check`)}${o?`Richtig`:`Richtige Antwort`}`:c?`${d(`close`)}Deine Antwort · falsch`:``;return`<button type="button" class="secondary" data-action="podcast-${t}" data-value="${a}"
        aria-pressed="${o}" data-result="${l}"><span lang="${i}">${e}</span>
        ${u?`<span class="podcast-result-label">${u}</span>`:``}</button>`}).join(``)}</div>`}function C(e,t,n){return`${e===t?`Richtig.`:`Das passt noch nicht.`} ${n}`}function w(e){let t=e.coming,n=e.reason;return`<section class="podcast-panel podcast-section"><h2>Einen Chat verstehen</h2>
      <p>Milda hat Tomas zum Abendessen eingeladen. Lies, wie der Chat ausgeht.</p>
      ${e.showTranslation?``:u(`Deutsche Übersetzung anzeigen`,`show-translation`,``,`quiet`)}
      <ol class="podcast-chat" aria-label="Modellchat">${ie.map(([r,i,a],o)=>`<li${t!==void 0&&o===1||n!==void 0&&o===3?` class="podcast-evidence"`:``}>
          <strong>${r}</strong><p lang="lt">${i}</p>${e.showTranslation?`<small>${a}</small>`:``}</li>`).join(``)}</ol>
      <h3>Kommt Tomas zum Abendessen?</h3>
      ${S([`Ja`,`Nein`],`coming`,t,1)}
      ${t===void 0?``:v(t,1,C(t,1,`„Šiandien negaliu ateiti“ ist die Absage.`))}
      <h3>Hat Tomas auch Fieber?</h3>
      ${S([`Nein`,`Ja`],`reason`,n,0)}
      ${n===void 0?``:v(n,0,C(n,0,`„Ne, neturiu temperatūros“ beantwortet die Rückfrage.`))}
      <details class="podcast-details"><summary>Gesprächskarte: Eine Einladung absagen</summary>
        <ol><li>Sag, dass du heute nicht kommst.</li><li>Nenne eine Beschwerde, damit dein Gegenüber den Grund versteht.</li>
        <li>Geh bei einer Rückfrage zuerst auf die erfragte Beschwerde ein.</li></ol></details>
      </section>`}function de(e){let n=e.heard!==void 0;return`<section class="podcast-panel"><h2>Eine Sprachnachricht verstehen</h2>
      <p>Welche zwei Beschwerden nennt die Person?</p>
      <div class="actions">${t(`Sprachnachricht anhören`,`listening`,{action:`play-podcast-listening`,text:`Sprachnachricht anhören`})}
        ${e.readListening?``:u(`Text zur Nachricht anzeigen`,`show-text`,``,`quiet`)}</div>
      ${e.readListening?`<div class="podcast-message"><p lang="lt">${re.lt}</p>${n?`<small>${re.de}</small>`:``}</div>`:``}
      ${e.listeningPlayed||e.readListening?S([`Halsschmerzen und Schnupfen`,`Husten und Fieber`,`Schnupfen und Fieber`],`heard`,e.heard,1):``}
      ${n?v(e.heard,1,`${e.listeningMode}: ${C(e.heard,1,`„Aš kosėju“ heißt „Ich huste“, „turiu temperatūros“ heißt „ich habe Fieber“.`)}`):``}
      </section>
      ${w(e)}<div class="actions">${f(`krank-ueben`)}</div>`}function fe(e){let t=e.practiceIndex??0,r=ae[t];if(!r)return pe(e);let i=e.drillChoice,a=e.drillRevealed,o=h[r.clip];return`<section class="podcast-panel"><p class="eyebrow">Routine ${t+1} von ${ae.length}</p>
      ${r.options?`<h2>${r.prompt}</h2>
        ${S(r.options,`drill-choice`,i,r.correct,`lt`)}
        ${i===void 0?``:v(i,r.correct,C(i,r.correct,`${o.lt} – ${o.de}`))}`:`<h2>Sag den ganzen Satz auf Litauisch</h2><p>${r.cue}</p>
        ${a?`<p lang="lt">${o.lt}</p>`:u(`Lösung aufdecken`,`reveal`,``,`primary`)}`}
      ${a||i!==void 0?`<div class="actions">${y(`Lösung anhören`,r.clip,`Lösung anhören`)}
        ${u(t===ae.length-1?`Zum Ergänzungschat`:`Nächste Übung`,`drill-next`,``,`primary`)}</div>`:``}
      </section>
      <div class="actions">${n(`krank-ueben/mit-hilfe`,`Direkt zum Chat mit Hilfe`,`quiet`)}</div>`}function pe(e){let{opening:t,cancel:r,question:i,options:a,correct:o}=oe,s=e.completionChoice!==void 0;return`<section><h2>Einen Chat ergänzen</h2><p>Du hast einen Besuch abgesagt. Du hustest, hast aber kein Fieber. Welche Antwort passt in den Chat?</p>
      ${_(t)}${_(r,!0)}${_(i)}
      ${S(a,`completion`,e.completionChoice,o,`lt`)}
      ${s?`${v(e.completionChoice,o,C(e.completionChoice,o,`Dein Gegenüber fragt nach Fieber. „Ne, neturiu temperatūros“ beantwortet genau diese Frage.`))}
        ${_(a[o],!0)}${_(h.getWell.lt)}`:``}
      <div class="actions">${n(`krank-ueben/mit-hilfe`,`Zum Chat mit Hilfe`,`primary`)}
      ${u(`Routinen wiederholen`,`restart-drills`,``,`quiet`)}</div></section>`}function me(e){let t=e.guidedTurn??0,n=e.hint??0,r=g.hints[t];return`<section><h2>Chat mit abrufbarer Hilfe</h2><p>${g.role}</p>
      ${_(g.opening)}
      ${t>0?`<p class="muted">Deine Absage</p>${_(g.question)}`:``}
      ${r?`<h3>${t===0?`Sag für heute ab und nenne den Grund.`:`Antworte auf die Rückfrage.`}</h3>
        <p>Formuliere deine Nachricht laut oder im Kopf.</p>
        ${n>=1?`<p class="podcast-message">${r[0]}</p>`:``}
        ${n>=2?`<p lang="lt">${r[1]}</p>`:``}
        ${n===3?`<div class="actions"><strong lang="lt">${r[2]}</strong>${y(`Redemittel anhören`,r[3])}</div>`:``}
        <div class="actions">${u(`Ich habe geantwortet`,`guided-next`,``,`primary`)}
        ${n<3?u([`Hinweis zur Aufgabe`,`Satzanfang zeigen`,`Ganzen Satz zeigen`][n],`hint`):``}</div>`:`<p class="muted">Deine Antwort auf die Rückfrage</p>${_(h.getWell.lt)}
        ${e.guidedResult?i(e.guidedResult):`<p>Hast du abgesagt, den Grund genannt und auf die Rückfrage geantwortet?</p>
          <div class="actions">${u(`Ja, das ist mir gelungen`,`guided-assess`,`yes`,`primary`)}
          ${u(`Ich möchte noch üben`,`guided-assess`,`no`)}</div>`}
        <div class="actions">${f(`krank-schreiben`)}${u(`Chat neu versuchen`,`guided-reset`,``,`quiet`)}</div>`}
      </section>`}function he(e){let t=e.caseIndex??0,r=se[t],a=e.seenCases?.includes(t);return e.writingResult&&c.length===0?`<p>Deine eigenen Texte werden beim Verlassen der Seite verworfen.</p>${i(e.writingResult)}
        <div class="actions">${u(`Anderen Schreibfall wählen`,`other-case`,``,`primary`)}
        ${u(`Diesen Fall wiederholen`,`repeat-case`)}</div>`:`<section><h2>Schreib eine kurze Nachricht</h2><p>${r.role}</p>
      ${c.length===0?`<p class="muted">Deine Texte bleiben nur für diesen Versuch auf der Seite.</p>`:``}
      ${c.length===0&&a?`<p class="muted">Du kennst die Musterantwort schon. Dieser Versuch zählt als Wiederholung.</p>`:``}
      ${_(r.opening)}
      ${c.length?`${ce(c[0])}${_(r.question)}`:``}
      ${c.length<2?`<form id="podcast-writing" class="reply-form">
        <label for="podcast-reply">${c.length?`Deine Antwort auf die Rückfrage`:`Deine Absage`}</label>
        <textarea id="podcast-reply" name="reply" lang="lt" rows="3" required></textarea>
        <button class="primary" type="submit">${c.length?`Antwort abschicken`:`Absage abschicken`}</button>
        </form><div class="actions">${n(`krank-ueben/mit-hilfe`,`Zum Chat mit Hilfe`,`quiet`)}
        ${u(`Anderen Schreibfall wählen`,`other-case`,``,`quiet`)}</div>`:`${ce(c[1])}${_(h.getWell.lt)}
        <div class="card podcast-section"><h3>Eine mögliche Antwort</h3>
          <p lang="lt">${r.example[0]}</p><p lang="lt">${r.example[1]}</p>
          ${e.writingResult?`${i(e.writingResult)}<div class="actions">
            ${u(`Anderen Schreibfall wählen`,`other-case`,``,`primary`)}${u(`Diesen Fall wiederholen`,`repeat-case`)}</div>`:`<form id="podcast-assessment"><fieldset class="podcast-check">
            <legend tabindex="-1">Prüf deine beiden Nachrichten</legend>
            <label><input type="checkbox" name="criterion" value="cancel"> Habe ich klar abgesagt?</label>
            <label><input type="checkbox" name="criterion" value="symptom"> Habe ich meine Beschwerde genannt?</label>
            <label><input type="checkbox" name="criterion" value="reply"> Habe ich die Rückfrage passend beantwortet?</label>
            </fieldset><button type="submit" class="primary">Selbsteinschätzung speichern</button></form>`}
        </div>`}</section>`}let T=[le,x,de,fe,he];function E(){c=[],l=!1}let D={finish:(e,t)=>{o(t,`worked`),s(),location.hash=r(e)},"show-text":()=>a({readListening:!0}),"show-translation":()=>a({showTranslation:!0}),heard:(e,t)=>{t.coming!==void 0&&t.reason!==void 0&&o(t,`worked`),a({heard:Number(e),listeningMode:t.readListening?`Leseverstehen`:`Hörverstehen`})},coming:(e,t)=>{t.heard!==void 0&&t.reason!==void 0&&o(t,`worked`),a({coming:Number(e)})},reason:(e,t)=>{t.heard!==void 0&&t.coming!==void 0&&o(t,`worked`),a({reason:Number(e)})},"drill-choice":e=>a({drillChoice:Number(e)}),reveal:()=>a({drillRevealed:!0}),"drill-next":(e,t)=>a({practiceIndex:(t.practiceIndex??0)+1,drillChoice:void 0,drillRevealed:!1}),completion:(e,t)=>{o(t,`worked`),a({completionChoice:Number(e)})},"restart-drills":()=>a({practiceIndex:0,drillChoice:void 0,drillRevealed:!1,completionChoice:void 0}),hint:(e,t)=>a({hint:(t.hint??0)+1,usedHelp:!0}),"guided-next":(e,t)=>a({guidedTurn:(t.guidedTurn??0)+1,hint:0}),"guided-assess":(e,t)=>{o(t,e===`yes`&&t.usedHelp?`guided`:`worked`),a({guidedResult:e===`no`?`Bearbeitet – du kannst den Chat erneut versuchen.`:t.usedHelp?`Mit Hilfe gelungen (Selbsteinschätzung).`:`Ohne geöffnete Hilfe gelungen (Selbsteinschätzung).`})},"guided-reset":()=>a({guidedTurn:0,hint:0,usedHelp:!1,guidedResult:void 0}),"other-case":(e,t)=>{E(),a({caseIndex:((t.caseIndex??0)+1)%se.length,writingResult:void 0})},"repeat-case":()=>{E(),a({writingResult:void 0})}};function O(e,t){if(e.id===`podcast-assessment`){let n=new FormData(e).getAll(`criterion`).length===3,r=n&&l;o(t,r?`independent`:`worked`),a({writingResult:r?`In einem neuen Fall ohne Hilfe gelungen (Selbsteinschätzung).`:n?`Als Wiederholung gelungen (Selbsteinschätzung).`:`Bearbeitet – du kannst einen weiteren Fall versuchen.`});return}let n=e.elements.reply,r=n.value.trim();if(!r){n.setCustomValidity(`Schreib zuerst eine Antwort.`),n.reportValidity();return}let i=t.caseIndex??0;c.length||(l=!t.seenCases?.includes(i)),c.push(r),c.length===2?(o(t,`worked`),a({seenCases:[...new Set([...t.seenCases??[],i])]})):a({})}return{headingAction:ue,render:(e,t,n)=>n?me(t):T[m.indexOf(e)](t),action:(e,t,n)=>D[e.slice(8)](t,n),reset:E,submit:O}}var le={cold:{name:`Kalt`,icon:`❄️`,lt:`Lauke šalta.`,de:`Draußen ist es kalt.`},rain:{name:`Regen`,icon:`🌧️`,lt:`Lauke lyja.`,de:`Draußen regnet es.`},sun:{name:`Sonne`,icon:`☀️`,lt:`Lauke šviečia saulė.`,de:`Draußen scheint die Sonne.`},wind:{name:`Wind`,icon:`🍃`,lt:`Lauke pučia vėjas.`,de:`Draußen weht der Wind.`}},b={jacket:{label:`Eine Jacke vorgeschlagen`,help:`Jacke`,icon:`🧥`,lt:`Gal apsivilk striukę?`,de:`Zieh doch eine Jacke an.`},raincoat:{label:`Einen Regenmantel vorgeschlagen`,help:`Regenmantel`,icon:`🧥`,lt:`Gal apsivilk lietpaltį?`,de:`Zieh doch einen Regenmantel an.`},cap:{label:`Einen Sonnenhut vorgeschlagen`,help:`Sonnenhut`,icon:`👒`,lt:`Gal užsidėk kepurę nuo saulės?`,de:`Setz doch einen Sonnenhut auf.`}},x={clip:`agree`,line:`Gera mintis. Einam!`,meaning:`Gute Idee. Gehen wir!`},ue={clip:`reconsider`,line:`Ar tikrai? Pažiūrėk, koks oras.`,meaning:`Bist du sicher? Schau mal, wie das Wetter ist.`},S={clip:`other`,line:`Supratau. Einam!`,meaning:`Verstanden. Gehen wir!`},C={id:`wetter-kleidung`,title:`Wetter und Kleidung`,goal:`Ich kann eine einfache Aussage zum Wetter verstehen und passende Kleidung vorschlagen.`,groups:[{id:`modell`,title:`Modell`,ids:[`wetter-modell`]},{id:`mit-hilfe`,title:`Mit Hilfe`,ids:[`wetter-spaziergang`]},{id:`selbststaendig`,title:`Selbstständig`,ids:[`wetter-besuch`]},{id:`weiterueben`,title:`Weiterüben`,optional:!0,ids:[`wetter-vorschlag`,`wetter-aufbruch`]}],tasks:{"wetter-modell":{title:`Modellgespräch`,mode:`model`},"wetter-spaziergang":{title:`Vor dem Spaziergang`,mode:`guided`,offer:`rain`,example:`raincoat`,goal:`Ihr wollt spazieren gehen. Schlag passende Kleidung vor.`},"wetter-besuch":{title:`Auf dem Weg zum Besuch`,mode:`independent`,offer:`sun`,example:`cap`,goal:`Ihr geht zu Fuß zu Besuch. Schlag passende Kleidung vor.`},"wetter-vorschlag":{title:`Kleidung vorschlagen`,mode:`drill`},"wetter-aufbruch":{title:`Noch schnell nach draußen`,mode:`independent`,offer:`wind`,example:`jacket`,goal:`Ihr geht gleich raus. Schlag passende Kleidung vor.`}},modelPrompt:`Hör zu: Wie ist es draußen, und was schlägt die andere Person vor?`,modelLines:[{clip:`cold`,role:`Am Fenster`,...le.cold},{clip:`jacket`,role:`Antwort`,...b.jacket},{clip:x.clip,role:`Am Fenster`,lt:x.line,de:x.meaning}],modelCueTimes:[0,2.424,5.304],modelDecision:{title:`Warum schlägt die Person eine Jacke vor?`,text:`Draußen ist es kalt. Eine Jacke hält warm. Deshalb schlägt die Person die Jacke vor, bevor beide losgehen.`},resource:{url:`https://www.youtube.com/watch?v=d619CybHZR0`,label:`Winter in Lithuania · Slow Lithuanian Podcast`,prompt:`Achte darauf, welche Kleidung Paulius für die Kälte empfiehlt. Die Folge ist für die Aufgabe nicht nötig.`},strategy:[`Welchen Wetterhinweis hast du gehört?`,`Was braucht ihr deshalb: etwas gegen Kälte, Regen, Sonne oder Wind?`,`Welches Kleidungsstück passt zu diesem Zweck?`],conditions:le,intentions:b,offerLabel:`Wetterhinweis`,offerClip:e=>e,offerText:e=>le[e].lt,answerPrompt:`Hör auf das Wetter und reagiere auf Litauisch.`,intentPrompt:`Was hast du vorgeschlagen?`,otherIntent:`Etwas anderes vorgeschlagen`,phrase:(e,t)=>({text:b[t].lt,clip:t}),reply:(e,t)=>t===`other`?S:t===e.example?x:ue,hearingQuestion:`Wie ist das Wetter draußen?`,heardResult:e=>`Wetterhinweis: ${e.name}.`,choiceFeedback:`Der Vorschlag passt zum Wetter.`,drill:{ids:[`jacket`,`raincoat`,`cap`],items:b,prompt:`Schlag dieses Kleidungsstück auf Litauisch vor.`,phrase:e=>({text:b[e].lt,clip:e}),followup:`wetter-aufbruch`,followupLabel:`Noch schnell nach draußen`,followupPrompt:`Hör in einem ganzen Gespräch auf einen neuen Wetterhinweis und schlag passende Kleidung vor.`},drillId:`wetter-vorschlag`,drillLabel:`Vorschlag üben`},w=document.querySelector(`#app`),de=document.querySelector(`#audio-status`),fe=`litauisch4me.pilot.v1`,pe={worked:`Bearbeitet`,guided:`Mit Hilfe gelungen`,independent:`In einem neuen Fall ohne Hilfe gelungen`},me=[`worked`,`guided`,`independent`],he=[p,l,C],T={...p.tasks,...l.tasks,...C.tasks},E=_e(),D,O,k,A=l,j,M,N=``,P,F,ge=!1;function _e(){try{let e=JSON.parse(localStorage.getItem(fe));if(e?.tasks)return e}catch{}return{last:null,tasks:{}}}function I(){try{localStorage.setItem(fe,JSON.stringify(E))}catch{ge=!0}}function L(e){return E.tasks[e]??={stage:`start`}}function R(e,t){e.outcome=t,me.indexOf(t)>me.indexOf(e.best)&&(e.best=t)}function z(e){let t=w.querySelector(`dialog[open]`);de.textContent=t?``:e,t&&(t.querySelector(`[role="status"]`).textContent=e)}function B(){let e=P;P=null,F&&=(V(F,e,!1),null),e?.pause(),z(``)}function V(e,t,n){let r=e.dataset.label,i=n?`${r.replace(/ (?:erneut )?anhören$| abspielen$/,``)} pausieren`:r;if(e.getAttribute(`aria-label`)!==i&&(e.querySelector(`svg`).outerHTML=d(n?`pause`:`play`),e.setAttribute(`aria-label`,i),e.title=i),e.hasAttribute(`data-model`)){let r=e.dataset.line===void 0?A.modelCueTimes.findLastIndex(e=>e<=t.currentTime):Number(e.dataset.line);w.querySelectorAll(`.script li`).forEach((e,t)=>{e.classList.toggle(`is-playing`,n&&t===r)})}}function H(e,t,n){if(F!==t){ye(e,n,t);return}let r=P;r.paused?(V(t,r,!0),z(`Audio läuft …`),r.play().catch(e=>ve(r,e))):(r.pause(),V(t,r,!1),z(``))}function ve(e,t){P===e&&t?.name!==`AbortError`&&(B(),z(`Audio konnte nicht abgespielt werden. Bitte versuche es erneut.`))}function ye(e,t,n){B();let r=e===`model`?`wav`:`mp3`,i=new Audio(`/litauisch4me-pilot/audio/${A.id}/${e}.${r}?v=2`);P=i,n&&(F=n,V(n,i,!0),n.hasAttribute(`data-model`)&&i.addEventListener(`timeupdate`,()=>{P===i&&!i.paused&&V(n,i,!0)})),z(`Audio läuft …`),i.addEventListener(`error`,()=>ve(i),{once:!0}),i.addEventListener(`ended`,()=>{P===i&&(B(),t?.())},{once:!0}),i.play().catch(e=>ve(i,e))}var U=(e,t,n=``,r=`secondary`)=>`<button type="button" class="${r}" data-action="${t}" data-value="${n}">${e}</button>`,be=(e,t,n,r=``,i=`quiet`)=>`<button type="button" class="${i} icon-button" data-action="${n}" data-value="${r}"
    aria-label="${t}" title="${t}">${d(e)}</button>`;function W(e,t,{action:n=`audio`,style:r=`secondary`,text:i=``,model:a=!1,line:o}={}){return`<button type="button" class="${r}${i?``:` icon-button`}" data-action="${n}" data-value="${t}"
    data-label="${e}"${a?` data-model`:``}${o===void 0?``:` data-line="${o}"`}
    aria-label="${e}" title="${e}">${d(`play`)}${i}</button>`}var G=e=>`#${O===`heute`?`heute/`:``}${e}`,K=e=>`#kurs/${e.id}`,xe=e=>`${K(A)}/${e.id}`,q=(e,t,n=`secondary`)=>`<a class="${n}" href="${G(e)}">${t}</a>`,J=e=>`<p class="feedback" role="status">${e}</p>`,Y=y({button:U,audioButton:W,taskLink:q,taskHash:G,notice:J,mark:R,save:I,update:e=>$(e,!1)});function X(e,t,n=``,r=``){let i=`<h2>${e}</h2>`;return`<section class="card">${n?`<p class="eyebrow">${n}</p>`:``}
    ${r?`<div class="card-heading">${i}${r}</div>`:i}${t}</section>`}function Se(){return`<nav class="main-navigation" aria-label="Hauptnavigation">
    <a href="#"${O===`heute`?` aria-current="page"`:``}>${d(`home`)}Heute</a>
    <a href="#kurs"${O===`kurs`?` aria-current="page"`:``}>${d(`book`)}Kurs</a>
  </nav>`}function Ce(){let e=E.last,t=Object.hasOwn(T,e)?T[e]:null,n=E.tasks[e],r=e===`krank-ueben`&&E.podcastGuided?`krank-ueben/mit-hilfe`:e,i={intent:`Du hast geantwortet und wählst als Nächstes deine Gesprächsabsicht.`,reply:`Du bist bei der Antwort deines Gegenübers.`,hearing:`Du bist bei der Frage zum Angebot.`,assessment:`Du bist bei der Selbsteinschätzung.`}[n?.stage];return`<section class="hero">
    <p class="eyebrow">Heute · A1 Einstieg</p>
    <h1>${t?`Weiterlernen`:`Bereit für Litauisch?`}</h1>
    <p class="today-task">${t?t.title:p.title}</p>
    <p>${i??(t?`Mach an deiner letzten Stelle weiter.`:`Starte mit der Folge des Slow Lithuanian Podcast.`)}</p>
    ${t?q(r,`Fortsetzen`,`primary`):q(`krank-podcast`,`Podcast schauen`,`primary`)}
  </section>
  <a class="quiet choose-task" href="#kurs">Andere Aufgabe wählen ${d(`next`)}</a>`}function we(){return`<section class="hero">
    <p class="eyebrow">A1 bis A2</p><h1>Kurs</h1>
    <p>Wähle eine Alltagssituation, die du üben möchtest.</p>
  </section>
  ${he.map(e=>`<a class="topic-tile" href="${e===p?G(m[0]):K(e)}">
    <span class="eyebrow">A1 · Im Familienalltag</span>
    <strong>${e.title}</strong>
    <span>${e.goal}</span>
    <span class="topic-action">Thema öffnen ${d(`next`)}</span>
  </a>`).join(``)}`}function Te(){return`<section class="hero">
    <a class="back" href="#kurs">${d(`back`)}Alle Themen</a>
    <p class="eyebrow">A1 · Slow Lithuanian Podcast</p>
    <h1>${A.title}</h1><p>${A.goal}</p>
  </section>
  <div class="podcast-section"><p>Empfohlene Reihenfolge – jede Station ist direkt anwählbar.</p>
    ${Ee()}</div>`}function Ee(){return`<nav aria-label="Stationen des Themenpakets">
    <ol class="podcast-path">${m.map((e,t)=>{let n=e===D,r=pe[E.tasks[e]?.best]??`Offen`;return`<li><a href="${n?location.hash:G(e)}"${n?` aria-current="step"`:``}>
        <span class="path-circle" data-fill="${r===`Offen`?`empty`:`full`}" aria-hidden="true"></span>
        <span><strong>${t+1}. ${T[e].title}</strong><small>${n?`Aktuell · `:``}${r}</small></span>
      </a></li>`}).join(``)}</ol></nav>`}function De(e,t){let n=m.indexOf(D)+1;return`<div class="podcast-layout">
    <aside class="podcast-sidebar"><h2>Lernpfad</h2><p class="muted">${A.title}</p>${Ee()}</aside>
    <div class="podcast-content">
      <header class="lesson-heading">
        <div class="podcast-topline">
          <a class="lesson-back" href="${K(A)}">${d(`back`)}Thema</a>
          <details class="podcast-mobile-path">
            <summary><span>${n} von ${m.length} · Lernpfad</span>${d(`down`)}</summary>
            ${Ee()}
          </details>
        </div>
        <div class="lesson-title"><h1>${e.title}</h1>${Y.headingAction(D)}</div>
      </header>
      <div class="podcast-body${D===`krank-wortschatz`?` podcast-vocabulary`:``}">
        ${Y.render(D,t,j)}
      </div>
    </div></div>`}function Oe(e){return`<nav class="learning-path" aria-labelledby="${e}">
    ${A.groups.map(e=>{let t=e.ids.filter(e=>me.includes(E.tasks[e]?.best)).length,n=e.ids.length,r=t===0?`empty`:t===n?`full`:`partial`,i=`${e.title} · ${t} von ${n} bearbeitet${e.optional?` · Optional`:``}`;return`<a href="${xe(e)}" aria-label="${i}"${e===k?` aria-current="location"`:``}>
        <span class="path-circle" data-fill="${r}" aria-hidden="true"></span>
        <span>${e.title}</span>
        ${e.optional?`<small>Optional</small>`:``}
      </a>`}).join(``)}
  </nav>`}function ke(){return`<section class="hero">
    <a class="back" href="#kurs">${d(`back`)}Alle Themen</a>
    <p class="eyebrow">A1 · Im Familienalltag</p>
    <h1>${A.title}</h1>
    <p>${A.goal}</p>
  </section>
  <div class="topic-layout">
    <div class="mobile-path">
      ${U(`Lernpfad · ${k.title} ${d(`down`)}`,`open-sheet`,`path`)}
      ${Z(`path-sheet`,`Lernpfad`,Oe(`path-sheet-title`))}
    </div>
    <section aria-labelledby="course-heading">
      <h2 id="course-heading">${k.title}</h2>
      <ul class="topic-tasks">${k.ids.map(e=>{let t=E.tasks[e]?.best;return`<li><a class="task-link" href="${G(e)}"><span><strong>${T[e].title}</strong>
          ${t?`<small>${pe[t]}</small>`:``}</span>${d(`next`)}</a></li>`}).join(``)}</ul>
    </section>
    <aside class="desktop-path">
      <h2 id="desktop-path-title">Lernpfad</h2>
      ${Oe(`desktop-path-title`)}
    </aside>
  </div>`}function Ae(){return`<ol class="strategy">${A.strategy.map(e=>`<li>${e}</li>`).join(``)}</ol>`}function je(){let e=A.resource;return e?`<section class="model-decision">
    <h3>Freiwilliger Hörimpuls</h3><p>${e.prompt}</p>
    <a href="${e.url}" target="_blank" rel="noopener noreferrer">${e.label} (YouTube, neuer Tab)</a>
  </section>`:``}function Z(e,t,n,r=``){return`<dialog id="${e}" class="sheet${r?` ${r}`:``}" aria-labelledby="${e}-title">
    <div class="sheet-header"><h2 id="${e}-title">${t}</h2>
      <form method="dialog"><button class="quiet icon-button" aria-label="Schließen" title="Schließen" autofocus>${d(`close`)}</button></form></div>
    <div class="sheet-content">${n}<p class="muted" role="status"></p></div>
  </dialog>`}function Me(){let t=A===l?`
      <h3>Zwei andere Antworten</h3>
      <p>Zu <span lang="lt">Gal arbatos?</span> kann der Gast auch so reagieren:</p>
      <p><strong>Annehmen:</strong> <span lang="lt">Taip, ačiū.</span> (Ja, danke.) Die Gastgeberin reicht Tee.</p>
      <div class="actions">${W(`Antwort zur Annahme anhören`,`accept`,{text:`Antwort`})}${W(`Fortsetzung der Annahme anhören`,`reply-accept`,{text:`Fortsetzung`})}</div>
      <p><strong>Ablehnen:</strong> <span lang="lt">Ne, ačiū.</span> (Nein, danke.) Die Gastgeberin akzeptiert das.</p>
      <div class="actions">${W(`Antwort zur Ablehnung anhören`,`decline`,{text:`Antwort`})}${W(`Fortsetzung der Ablehnung anhören`,`reply-decline`,{text:`Fortsetzung`})}</div>
      <h3>Getränke im Satz hören</h3>
      <div class="actions">${Object.entries(e).map(([e,t])=>W(`${t.name} als Angebot anhören`,`offer-${e}`,{text:t.name})).join(``)}
      ${W(`Um Tee bitten: Beispiel anhören`,`ask-tea`,{text:`Um Tee bitten`})}${W(`Um Kaffee bitten: Beispiel anhören`,`ask-coffee`,{text:`Um Kaffee bitten`})}</div>
    `:`
      <h3>Wetterhinweise</h3>
      <ul class="script">${Object.entries(A.conditions).map(([e,{lt:t,de:n}])=>`<li><div><p lang="lt">${t}</p><p class="muted">${n}</p></div>${W(`${n} Anhören`,e,{style:`quiet`})}</li>`).join(``)}</ul>
      <h3>Passende Kleidung vorschlagen</h3>
      <ul class="script">${Object.entries(A.intentions).map(([e,{lt:t,de:n}])=>`<li><div><p lang="lt">${t}</p><p class="muted">${n}</p></div>${W(`${n} Anhören`,e,{style:`quiet`})}</li>`).join(``)}</ul>`;return X(`Ein Gespräch als Beispiel`,`
    <p>${A.modelPrompt}</p>
    <ol class="script" aria-label="Modelldialog">${A.modelLines.map(({clip:e,role:t,lt:n,de:r},i)=>`<li>
        <div><p class="eyebrow">${t}</p><p lang="lt" class="spoken-line">${n}</p><p class="muted">${r}</p></div>
        ${W(`Zeile ${i+1} abspielen`,e,{style:`quiet`,model:!0,line:i})}
      </li>`).join(``)}</ol>
    <section class="model-decision" aria-labelledby="model-decision-title">
      <h3 id="model-decision-title">${A.modelDecision.title}</h3>
      <p>${A.modelDecision.text}</p>
      ${U(`${d(`book`)}Gesprächskarte`,`open-sheet`,`model`,`quiet`)}
    </section>
    ${Z(`model-sheet`,`Gesprächskarte und Beispiele`,`${Ae()}${t}`,`sheet-centered`)}
    ${je()}
    <div class="actions next">${U(`${d(`check`)}Modell als bearbeitet markieren`,`finish-model`,``,`primary`)}</div>
  `,`Modell`,W(`Ganzes Gespräch abspielen`,`model`,{style:`primary`,model:!0}))}function Ne(e){let t=A.offerLabel;return`<div class="actions offer-controls">
    <strong>${t}</strong>
    ${W(`${t}${e.offerPlayed?` erneut`:``} anhören`,``,{action:`offer`,style:e.offerPlayed||e.readOffer?`secondary`:`primary`})}
    ${be(`text`,`${t} als Text`,`open-sheet`,`offer`)}
  </div>`}function Pe(e){return Z(`offer-sheet`,`${A.offerLabel} als Text`,`
    <p lang="lt" class="spoken-line">${A.offerText(e.offer)}</p>
    <p class="muted">Wenn du den Text liest, wird deine Auswahl als Textverstehen erfasst.</p>
  `)}function Fe(e){return M===`write`?`<form class="reply-form" id="written-reply">
      <label for="reply-text">Deine Antwort auf Litauisch</label>
      <textarea id="reply-text" name="reply" lang="lt" rows="3" maxlength="500" required></textarea>
      <p class="muted">Dein Text bleibt nur für dieses Gespräch sichtbar.</p>
      <div class="actions"><button class="primary icon-button" type="submit" aria-label="Antwort senden" title="Antwort senden">${d(`send`)}</button>
        ${U(`${d(`speak`)}Laut antworten`,`composer`,``,`quiet`)}</div>
    </form>`:M===`choice`?`<section class="reply-form" aria-labelledby="choice-heading">
      <h3 id="choice-heading" tabindex="-1">Welche Antwort passt?</h3>
      <div class="response-options" lang="lt">${Object.keys(A.intentions).map(t=>U(A.phrase(e,t).text,`choose-answer`,t)).join(``)}</div>
      ${U(`Lieber frei antworten`,`composer`,``,`quiet`)}
    </section>`:`<div class="answer-actions">
    ${U(`${d(`check`)}Ich habe geantwortet`,`answered`,``,`primary`)}
    ${U(`${d(`write`)}Selbst schreiben`,`composer`,`write`)}
    ${e.mode===`guided`?U(`${d(`choice`)}Antwort auswählen`,`composer`,`choice`):``}
  </div>`}function Ie(t,n){let r=t.mode===`guided`,i=n.offerPlayed||n.readOffer;return X(t.goal??`Du möchtest ${e[t.want].name}.`,`
    <p>${i?`Antworte laut auf Litauisch oder wähle eine andere Antwortform.`:A.answerPrompt}</p>
    ${Ne(n)}
    ${i?`${Fe(t)}${r?`<div class="actions" role="group" aria-label="Hilfen am Antwortpunkt">
      ${U(`${d(`book`)}Entscheidungshilfe`,`open-sheet`,`decision`,`quiet`)}
      ${U(`${d(`speak`)}Redemittel`,`open-sheet`,`help`,`quiet`)}
    </div>`:``}`:``}
    ${Pe(t)}
    ${r&&i?`${Z(`decision-sheet`,`Entscheidungshilfe`,`${Ae()}${je()}`,`sheet-centered`)}
    ${Z(`help-sheet`,`Redemittel`,`
      <p>Du hast entschieden, wie du reagieren möchtest? Höre eine mögliche Formulierung:</p>
      <div class="actions">${Object.entries(A.intentions).map(([e,t])=>e===`request`?U(`${d(`down`)}${t.help}`,`hint`,e):W(t.help,e,{action:`hint`,text:t.help})).join(``)}</div>
      ${A===l?`<div class="hint-drinks" hidden>
        <p>Um welches Getränk möchtest du bitten?</p>
        <div class="actions">${Object.entries(e).map(([e,t])=>W(t.name,e,{action:`hint-drink`,text:t.name})).join(``)}</div>
      </div>`:``}
    `,`sheet-centered`)}`:``}
  `,r?`Gestützter Versuch`:`Ohne Antwortvorlage`)}function Le(e,t){return e.responseMode===`choice`?`<div class="own-message"><p class="eyebrow">Deine Auswahl</p><p lang="lt">${A.phrase(t,e.intent).text}</p></div>`:N&&e.responseMode===`write`?`<div class="own-message"><p class="eyebrow">Deine Nachricht</p><p lang="lt" data-written-answer></p></div>`:``}function Re(e,t){return X(A.intentPrompt??(t.responseMode===`write`?`Was wolltest du sagen?`:`Was hast du gesagt?`),`
    ${Le(t,e)}
    <p>Wähle aus, was du ausgedrückt hast. Das bestimmt, wie das Gespräch weitergeht.</p>
    <div class="actions">${Object.entries(A.intentions).map(([e,t])=>U(t.label,`intent`,e)).join(``)}
      ${A.otherIntent?U(A.otherIntent,`intent`,`other`):``}</div>
  `,`Nach deiner Antwort`)}function ze(e,t){let n=A.reply(e,t.intent);return X(`Dein Gegenüber antwortet`,`
    ${Le(t,e)}
    ${t.continued?``:`<div class="actions">${be(`text`,`Fortsetzung als Text`,`reply-text`)}</div>`}
    ${t.continued?`<p lang="lt" class="phrase">${n.line}</p><p>${n.meaning}</p>
      ${t.responseMode===`choice`?J(t.intent===e.example?A.choiceFeedback:`Die ausgewählte Antwort passt hier nicht. Vergleiche sie im nächsten Schritt mit einer passenden Antwort.`):``}
      <div class="actions next">${be(`next`,`Weiter`,`after-reply`,``,`primary`)}</div>`:``}
  `,`Gesprächsfortsetzung`,W(`Fortsetzung anhören`,``,{action:`continuation`,style:`primary`}))}function Be(e,t){let{conditions:n}=A,r=e.mode===`listening`?[`water`,`juice`,`tea`]:Object.keys(n),i=t.readOffer?t.textAnswer:t.heard,a=n[i];return X(A.hearingQuestion,`
    ${Ne(t)}
    ${Pe(e)}
    ${t.offerPlayed||t.readOffer?`<div class="actions">${r.map(e=>U(`<span aria-hidden="true">${n[e].icon}</span>${n[e].name}`,`heard`,e)).join(``)}</div>`:``}
    ${a?J(i===e.offer?`Richtig: ${n[e.offer].name}.`:`Du hast ${a.name} gewählt. ${A.heardResult(n[e.offer])}`):``}
    ${a&&e.mode!==`listening`?`<div class="actions next">${U(`Selbsteinschätzung ${d(`next`)}`,`show-example`,``,`primary`)}</div>`:``}
  `,t.readOffer?`Textverstehen`:`Hörverstehen`)}function Ve(e,t){let n=A.phrase(e,e.example),r=t.responseMode===`write`,i=t.responseMode===`choice`,a=r?`assess-writing`:`assess`,o=r?`Meine Antwort passt`:`Ja, das ist mir gelungen`;return X(i?`Welche Antwort passt hier?`:`Wie ist deine Antwort gelungen?`,`
    ${Le(t,e)}
    <p>Ein Beispiel für diesen Auftrag:</p>
    <div class="phrase audio-phrase"><span lang="lt">${n.text}</span>
      ${W(`Beispiel anhören`,n.clip,{style:`quiet`})}</div>
    ${i?``:`<p>${r?`Passt meine geschriebene Antwort zur Situation? Ist verständlich, was ich möchte?`:`Passt meine gesprochene Antwort zur Situation, und habe ich verständlich gesagt, was ich möchte?`}</p>`}
    ${r?`<p class="muted">Das ist eine Selbsteinschätzung. Andere passende Formulierungen sind möglich.</p>`:``}
    ${!i&&e.example===`request`?`<p class="muted">Bei einer Bitte gehört dazu, das gewünschte Getränk zu nennen.</p>`:``}
    ${t.outcome?J(`Dieser Versuch: ${pe[t.outcome]}.`):`<div class="actions">${U(`${d(`check`)}${o}`,a,`yes`,`primary`)}${U(`${d(`retry`)}Noch nicht`,a,`no`)}</div>`}
    ${r&&t.writingAssessment!==void 0?J(t.writingAssessment?`Deine Einschätzung: Die Antwort passt.`:`Deine Einschätzung: Die Antwort passt noch nicht.`):``}
    ${t.outcome?`<div class="actions next">${U(`${d(`retry`)}Fall wiederholen`,`retry`)}${q(A.drillId,A.drillLabel)}</div>`:``}
  `,i?`Antwortauswahl · Rückblick`:r?`Freies Schreiben · Selbsteinschätzung`:`Freies Sprechen · Selbsteinschätzung`)}function He(e){let{ids:t,items:n,prompt:r,phrase:i,followup:a,followupLabel:o,followupPrompt:s}=A.drill,c=e.drillIndex??0,l=t[c];if(!l)return X(`Jetzt wieder ins Gespräch`,`<p>${s}</p>
      <div class="actions">${q(a,o,`primary`)}${U(`${d(`retry`)}Teilübung wiederholen`,`retry`)}</div>`,`Teilübung abgeschlossen`);let u=n[l],f=i(l);return X(`Runde ${c+1} von ${t.length}`,`
    <p>${r}</p>
    <p class="drink"><span aria-hidden="true">${u.icon}</span> ${u.name??u.help}</p>
    ${e.drillRevealed?`<div class="phrase audio-phrase"><span lang="lt">${f.text}</span>
      ${W(`Beispiel anhören`,f.clip,{style:`quiet`})}</div>
      <div class="actions">${be(`next`,`Weiter`,`drill-next`,``,`primary`)}</div>`:U(`${d(`eye`)}Beispiel zeigen`,`drill-example`,``,`primary`)}
  `,`Optionale Teilübung`)}function Ue(e,t){return e.mode===`model`?Me():e.mode===`drill`?He(t):e.mode===`listening`||t.stage===`hearing`?Be(e,t):t.stage===`intent`?Re(e,t):t.stage===`reply`?ze(e,t):t.stage===`assessment`?Ve(e,t):Ie(e,t)}function Q(e=!1){F&&B();let t=T[D],n=O===`heute`,r=A===p;w.classList.toggle(`with-main-navigation`,!t),w.classList.toggle(`lesson-page`,!!t),w.classList.toggle(`podcast-page`,!!(t&&r)),w.innerHTML=t&&r?De(t,L(D)):t?`<header class="lesson-heading">
      <nav aria-label="Zurück"><a class="lesson-back" href="${n?`#`:xe(A.groups.find(e=>e.ids.includes(D)))}">${d(`back`)}${n?`Zurück zu Heute`:`Zurück zum Thema`}</a></nav>
      <p class="eyebrow">A1 · ${A.title}</p><h1>${t.title}</h1>
      </header>${Ue(t,L(D))}`:`${n?Ce():r?Te():k?ke():we()}${Se()}`;let i=w.querySelector(`#reply-text`);i&&(i.value=N);let a=w.querySelector(`[data-written-answer]`);a&&(a.textContent=N),ge&&w.insertAdjacentHTML(`beforeend`,`<p class="muted">Der Browser kann deinen Lernstand gerade nicht dauerhaft speichern.</p>`),e&&w.focus()}function We(){B(),M=null,N=``,Y.reset();let e=location.hash.slice(1),t=e.startsWith(`heute/`),n=t?e.slice(6):e;j=n===`krank-ueben/mit-hilfe`,D=j?`krank-ueben`:Object.hasOwn(T,n)?n:null;let r=he.find(t=>`#${e}`===K(t)||t.groups&&`#${e}`.startsWith(`${K(t)}/`));A=r??he.find(e=>Object.hasOwn(e.tasks,D))??l,k=r&&A.groups?.find(t=>xe(t)===`#${e}`),`#${e}`===K(A)&&(k=A.groups?.[0]),O=e===`kurs`||k||r===p||D&&!t?`kurs`:`heute`,D&&(L(D),E.last=D,D===`krank-ueben`&&(E.podcastGuided=j),I()),Q(!0),window.scrollTo(0,0)}function $(e,t=!0){Object.assign(L(D),e),I(),Q(t)}function Ge(e,t,n){H(A.offerClip(e.offer),n,()=>{t.offerPlayed||$({offerPlayed:!0})})}function Ke(e,t=w.querySelector(`[data-action="continuation"]`)){H(A.reply(T[D],e.intent).clip,t,()=>{e.continued||$({continued:!0})})}function qe(){$({stage:`assessment`,solutionSeen:!0})}function Je(e,t,n,r=null){(t.offerPlayed||t.readOffer)&&(B(),R(t,`worked`),$({responseMode:n,stage:r?`reply`:`intent`,intent:r,outcome:r?`worked`:null,eligible:n===`speech`&&e.mode===`independent`&&!t.usedHelp&&!t.solutionSeen}),r&&Ke(t))}var Ye={audio:(e,t,n,r)=>H(e,r),"play-podcast-listening":(e,t,n,r)=>{H(e,r,()=>{n.listeningPlayed||($({listeningPlayed:!0},!1),w.querySelector(`[data-action="play-podcast-listening"]`).focus({preventScroll:!0}))})},"finish-model":(e,t,n)=>{R(n,`worked`),I(),location.hash=G(A.groups.find(e=>e.id===`mit-hilfe`).ids[0])},offer:(e,t,n,r)=>Ge(t,n,r),"open-sheet":(e,t,n,r)=>{B();let i=w.querySelector(`#${e}-sheet`);i.addEventListener(`close`,()=>{i.isConnected&&(B(),i.querySelector(`[role="status"]`).textContent=``,e===`offer`?(Q(),w.querySelector(`[data-action="open-sheet"][data-value="offer"]`)?.focus({preventScroll:!0})):r.focus({preventScroll:!0}))},{once:!0}),n&&((e===`help`||e===`decision`)&&(n.usedHelp=!0),e===`offer`&&(n.readOffer=!0),I()),i.showModal()},hint:(e,t,n,r)=>{let i=w.querySelector(`.hint-drinks`);i&&(i.hidden=e!==`request`),!i||i.hidden?H(A.phrase(t,e).clip,r):(B(),i.querySelector(`button`).focus())},"hint-drink":(e,t,n,r)=>H(`request-${e}`,r),composer:(e,t,n)=>{M=e,e===`choice`&&(n.usedHelp=!0,I()),Q(),w.querySelector(`#reply-text, #choice-heading, [data-action="answered"]`)?.focus()},answered:(e,t,n)=>Je(t,n,`speech`),"choose-answer":(e,t,n)=>Je(t,n,`choice`,e),intent:e=>{$({stage:`reply`,intent:e}),Ke(L(D))},continuation:(e,t,n,r)=>Ke(n,r),"reply-text":()=>{B(),$({continued:!0})},"after-reply":(e,t)=>{B(),t.mode===`independent`?$({stage:`hearing`}):qe()},heard:(e,t,n)=>{t.mode===`listening`&&R(n,`worked`),$(n.readOffer?{textAnswer:e}:{heard:e})},"show-example":()=>qe(),assess:(e,t,n)=>{let r=`worked`;e===`yes`&&n.eligible?r=`independent`:e===`yes`&&n.usedHelp&&(r=`guided`),R(n,r),I(),Q(!0)},"assess-writing":(e,t,n)=>{R(n,`worked`),$({writingAssessment:e===`yes`})},retry:(e,t,n)=>{B(),M=null,N=``,E.tasks[D]={stage:`start`,best:n.best,solutionSeen:n.solutionSeen},I(),Q(!0)},"drill-example":()=>$({drillRevealed:!0}),"drill-next":(e,t,n)=>{B();let r=(n.drillIndex??0)+1;r===A.drill.ids.length&&R(n,`worked`),$({drillIndex:r,drillRevealed:!1})}};w.addEventListener(`click`,e=>{let t=e.target.closest(`#path-sheet a`);t?.hash===location.hash&&t.closest(`dialog`).close();let n=e.target.closest(`.podcast-mobile-path a[aria-current="step"]`);if(n){e.preventDefault();let t=n.closest(`details`);t.open=!1,t.querySelector(`summary`).focus()}let r=e.target.closest(`[data-action]`);if(!r)return;let{action:i,value:a}=r.dataset;i===`open-sheet`&&a===`path`&&k?Ye[i](a,null,null,r):D&&i.startsWith(`podcast-`)?(Y.action(i,a,L(D)),r.isConnected||(w.querySelector(`[data-action="${i}"][data-value="${a}"]`)??w).focus({preventScroll:!0})):D&&Ye[i](a,T[D],L(D),r)}),window.matchMedia(`(min-width: 48rem)`).addEventListener(`change`,e=>{e.matches&&w.querySelector(`#path-sheet[open]`)?.close()}),w.addEventListener(`input`,e=>{e.target.id===`podcast-reply`&&e.target.setCustomValidity(``),e.target.id===`reply-text`&&(N=e.target.value,e.target.setCustomValidity(``))}),w.addEventListener(`submit`,e=>{if(e.target.id===`podcast-writing`||e.target.id===`podcast-assessment`){e.preventDefault(),Y.submit(e.target,L(D)),e.target.isConnected||(w.querySelector(`#podcast-reply, #podcast-assessment legend`)??w).focus();return}if(e.target.id!==`written-reply`)return;e.preventDefault();let t=e.target.elements.reply;N=t.value.trim(),N?Je(T[D],L(D),`write`):(t.setCustomValidity(`Schreib zuerst eine Antwort.`),t.reportValidity())}),window.addEventListener(`hashchange`,We),We();
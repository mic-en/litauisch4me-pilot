(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={water:{name:`Wasser`,lt:`vandens`,icon:`💧`},tea:{name:`Tee`,lt:`arbatos`,icon:`🍵`},juice:{name:`Saft`,lt:`sulčių`,icon:`🧃`},coffee:{name:`Kaffee`,lt:`kavos`,icon:`☕`}},t={accept:{label:`Angenommen`,help:`Annehmen`,line:`Prašom.`,meaning:`Bitte sehr. Du bekommst das angebotene Getränk.`},decline:{label:`Abgelehnt`,help:`Ablehnen`,line:`Gerai.`,meaning:`Okay. Dein Gegenüber akzeptiert die Ablehnung.`},request:{label:`Um etwas anderes gebeten`,help:`Um etwas anderes bitten`,line:`Taip, prašom.`,meaning:`Ja, bitte sehr. Dein Gegenüber reicht dir das gewünschte Getränk.`}},n={accept:`Taip, ačiū.`,decline:`Ne, ačiū.`},r=t=>`Gal galima ${e[t].lt}?`,i=e=>`Ne, ačiū. ${r(e)}`,a=[{clip:`offer-tea`,role:`Gastgeberin`,lt:`Gal arbatos?`,de:`Möchtest du Tee?`},{clip:`request-water`,role:`Gast`,lt:i(`water`),de:`Nein, danke. Könnte ich Wasser bekommen?`},{clip:`reply-request`,role:`Gastgeberin`,lt:`Taip, prašom.`,de:`Ja, bitte sehr.`},{clip:`thanks`,role:`Gast`,lt:`Ačiū!`,de:`Danke!`}],o=[{id:`modell`,title:`Modell`,ids:[`modell`]},{id:`mit-hilfe`,title:`Mit Hilfe`,ids:[`gedeckter-tisch`,`abendessen`,`familienbesuch`]},{id:`selbststaendig`,title:`Selbstständig`,ids:[`fruehstueck`,`verwandte`,`wochenende`]},{id:`weiterueben`,title:`Weiterüben`,optional:!0,ids:[`bitte-ueben`,`nachmittag`,`hoeren`]}],ee={modell:{title:`Modellgespräch`,mode:`model`,summary:`Einen ganzen Austausch hören und verstehen.`},"gedeckter-tisch":{title:`Am gedeckten Tisch`,mode:`guided`,offer:`water`,want:`water`,example:`accept`},abendessen:{title:`Zum Abendessen`,mode:`guided`,offer:`juice`,want:`water`,example:`request`},familienbesuch:{title:`Beim Familienbesuch`,mode:`guided`,offer:`tea`,goal:`Du möchtest gerade nichts trinken.`,example:`decline`},fruehstueck:{title:`Beim Frühstück`,mode:`independent`,offer:`coffee`,want:`coffee`,example:`accept`},verwandte:{title:`Bei Verwandten`,mode:`independent`,offer:`water`,goal:`Du hast schon genug getrunken.`,example:`decline`},wochenende:{title:`Am Wochenende`,mode:`independent`,offer:`coffee`,want:`tea`,example:`request`},"bitte-ueben":{title:`Um ein Getränk bitten`,mode:`drill`,summary:`Eine vertraute Bitte in kurzen Runden üben.`},nachmittag:{title:`Am Nachmittag`,mode:`independent`,offer:`tea`,want:`coffee`,example:`request`},hoeren:{title:`Nur hören`,mode:`listening`,summary:`Ein angebotenes Getränk erkennen.`,offer:`juice`}};function s(e){return e.want&&e.want!==e.offer?e.want:e.offer===`water`?`tea`:`water`}var c={id:`familientisch`,title:`Am Familientisch`,goal:`Ich kann ein Getränkeangebot verstehen und auf Litauisch annehmen, ablehnen oder um etwas anderes bitten.`,groups:o,tasks:ee,modelPrompt:`Hör zu: Was wird angeboten, und was bekommt der Gast am Ende?`,modelLines:a,modelCueTimes:[0,2.64,8.112,10.416],modelDecision:{title:`Warum bittet der Gast um Wasser?`,text:`Die Gastgeberin bietet Tee an. Der Gast möchte Wasser. Deshalb sagt er erst Nein und bittet dann um Wasser.`},strategy:[`Was wurde angeboten?`,`Passt es zu deinem Wunsch?`,`Wenn nicht: Möchtest du etwas anderes oder gerade gar nichts?`],conditions:e,intentions:t,offerLabel:`Angebot`,offerClip:e=>`offer-${e}`,offerText:t=>`Gal ${e[t].lt}?`,answerPrompt:`Jemand bietet dir etwas an. Hör zu und reagiere auf Litauisch.`,phrase:(e,t)=>t===`request`?{text:i(s(e)),clip:`request-${s(e)}`}:{text:n[t],clip:t},reply:(e,n)=>({...t[n],clip:`reply-${n}`}),hearingQuestion:`Welches Getränk wurde angeboten?`,heardResult:e=>`Angeboten wurde ${e.name}.`,choiceFeedback:`Die ausgewählte Antwort passt zum Angebot und zu deinem Wunsch.`,drill:{ids:[`water`,`tea`,`juice`],items:e,prompt:`Bitte auf Litauisch um dieses Getränk.`,phrase:e=>({text:r(e),clip:`ask-${e}`}),followup:`nachmittag`,followupLabel:`Am Nachmittag versuchen`,followupPrompt:`Probiere dieselbe Bitte mit einem anderen Getränk in einem ganzen Gespräch aus.`},drillId:`bitte-ueben`,drillLabel:`Bitte üben`},l={play:`<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>`,pause:`<path fill="currentColor" stroke="none" d="M7 5h4v14H7zm6 0h4v14h-4z"/>`,back:`<path d="m12 5-7 7 7 7M5 12h14"/>`,next:`<path d="m12 5 7 7-7 7M19 12H5"/>`,down:`<path d="m6 9 6 6 6-6"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,home:`<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>`,book:`<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>`,text:`<path d="M6 20h12V4H6zM9 8h6m-6 4h6m-6 4h4"/>`,help:`<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/>`,write:`<path d="m4 20 4-.8L20 7l-3-3L5 16zM14 7l3 3"/>`,speak:`<path d="M20 11a8 8 0 0 1-8 8H4l1.7-3.4A8 8 0 1 1 20 11z"/>`,choice:`<path d="M10 6h10M10 12h10M10 18h10M4 6h.01M4 12h.01M4 18h.01"/>`,send:`<path d="m3 4 18 8-18 8 4-8zm4 8h14"/>`,check:`<path d="m5 12 4 4L19 6"/>`,retry:`<path d="M4 5v5h5M4 10a8 8 0 1 1 1 8"/>`,eye:`<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2"/>`};function u(e){return`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l[e]}</svg>`}var d={cold:{name:`Kalt`,icon:`❄️`,lt:`Lauke šalta.`,de:`Draußen ist es kalt.`},rain:{name:`Regen`,icon:`🌧️`,lt:`Lauke lyja.`,de:`Draußen regnet es.`},sun:{name:`Sonne`,icon:`☀️`,lt:`Lauke šviečia saulė.`,de:`Draußen scheint die Sonne.`},wind:{name:`Wind`,icon:`🍃`,lt:`Lauke pučia vėjas.`,de:`Draußen weht der Wind.`}},f={jacket:{label:`Eine Jacke vorgeschlagen`,help:`Jacke`,icon:`🧥`,lt:`Gal apsivilk striukę?`,de:`Zieh doch eine Jacke an.`},raincoat:{label:`Einen Regenmantel vorgeschlagen`,help:`Regenmantel`,icon:`🧥`,lt:`Gal apsivilk lietpaltį?`,de:`Zieh doch einen Regenmantel an.`},cap:{label:`Einen Sonnenhut vorgeschlagen`,help:`Sonnenhut`,icon:`👒`,lt:`Gal užsidėk kepurę nuo saulės?`,de:`Setz doch einen Sonnenhut auf.`}},p={clip:`agree`,line:`Gera mintis. Einam!`,meaning:`Gute Idee. Gehen wir!`},te={clip:`reconsider`,line:`Ar tikrai? Pažiūrėk, koks oras.`,meaning:`Bist du sicher? Schau mal, wie das Wetter ist.`},ne={clip:`other`,line:`Supratau. Einam!`,meaning:`Verstanden. Gehen wir!`},m={id:`wetter-kleidung`,title:`Wetter und Kleidung`,goal:`Ich kann eine einfache Aussage zum Wetter verstehen und passende Kleidung vorschlagen.`,groups:[{id:`modell`,title:`Modell`,ids:[`wetter-modell`]},{id:`mit-hilfe`,title:`Mit Hilfe`,ids:[`wetter-spaziergang`]},{id:`selbststaendig`,title:`Selbstständig`,ids:[`wetter-besuch`]},{id:`weiterueben`,title:`Weiterüben`,optional:!0,ids:[`wetter-vorschlag`,`wetter-aufbruch`]}],tasks:{"wetter-modell":{title:`Modellgespräch`,mode:`model`},"wetter-spaziergang":{title:`Vor dem Spaziergang`,mode:`guided`,offer:`rain`,example:`raincoat`,goal:`Ihr wollt spazieren gehen. Schlag passende Kleidung vor.`},"wetter-besuch":{title:`Auf dem Weg zum Besuch`,mode:`independent`,offer:`sun`,example:`cap`,goal:`Ihr geht zu Fuß zu Besuch. Schlag passende Kleidung vor.`},"wetter-vorschlag":{title:`Kleidung vorschlagen`,mode:`drill`},"wetter-aufbruch":{title:`Noch schnell nach draußen`,mode:`independent`,offer:`wind`,example:`jacket`,goal:`Ihr geht gleich raus. Schlag passende Kleidung vor.`}},modelPrompt:`Hör zu: Wie ist es draußen, und was schlägt die andere Person vor?`,modelLines:[{clip:`cold`,role:`Am Fenster`,...d.cold},{clip:`jacket`,role:`Antwort`,...f.jacket},{clip:p.clip,role:`Am Fenster`,lt:p.line,de:p.meaning}],modelCueTimes:[0,2.424,5.304],modelDecision:{title:`Warum schlägt die Person eine Jacke vor?`,text:`Draußen ist es kalt. Eine Jacke hält warm. Deshalb schlägt die Person die Jacke vor, bevor beide losgehen.`},resource:{url:`https://www.youtube.com/watch?v=d619CybHZR0`,label:`Winter in Lithuania · Slow Lithuanian Podcast`,prompt:`Achte darauf, welche Kleidung Paulius für die Kälte empfiehlt. Die Folge ist für die Aufgabe nicht nötig.`},strategy:[`Welchen Wetterhinweis hast du gehört?`,`Was braucht ihr deshalb: etwas gegen Kälte, Regen, Sonne oder Wind?`,`Welches Kleidungsstück passt zu diesem Zweck?`],conditions:d,intentions:f,offerLabel:`Wetterhinweis`,offerClip:e=>e,offerText:e=>d[e].lt,answerPrompt:`Hör auf das Wetter und reagiere auf Litauisch.`,intentPrompt:`Was hast du vorgeschlagen?`,otherIntent:`Etwas anderes vorgeschlagen`,phrase:(e,t)=>({text:f[t].lt,clip:t}),reply:(e,t)=>t===`other`?ne:t===e.example?p:te,hearingQuestion:`Wie ist das Wetter draußen?`,heardResult:e=>`Wetterhinweis: ${e.name}.`,choiceFeedback:`Der Vorschlag passt zum Wetter.`,drill:{ids:[`jacket`,`raincoat`,`cap`],items:f,prompt:`Schlag dieses Kleidungsstück auf Litauisch vor.`,phrase:e=>({text:f[e].lt,clip:e}),followup:`wetter-aufbruch`,followupLabel:`Noch schnell nach draußen`,followupPrompt:`Hör in einem ganzen Gespräch auf einen neuen Wetterhinweis und schlag passende Kleidung vor.`},drillId:`wetter-vorschlag`,drillLabel:`Vorschlag üben`},h=document.querySelector(`#app`),re=document.querySelector(`#audio-status`),g=`litauisch4me.pilot.v1`,_={worked:`Bearbeitet`,guided:`Mit Hilfe gelungen`,independent:`In einem neuen Fall ohne Hilfe gelungen`},v=[`worked`,`guided`,`independent`],y=[c,m],b={...c.tasks,...m.tasks},x=ae(),S,C,w,T=c,E,D=``,O,k,ie=!1;function ae(){try{let e=JSON.parse(localStorage.getItem(g));if(e?.tasks)return e}catch{}return{last:null,tasks:{}}}function A(){try{localStorage.setItem(g,JSON.stringify(x))}catch{ie=!0}}function j(e){return x.tasks[e]??={stage:`start`}}function M(e,t){e.outcome=t,v.indexOf(t)>v.indexOf(e.best)&&(e.best=t)}function N(e){let t=h.querySelector(`dialog[open]`);re.textContent=t?``:e,t&&(t.querySelector(`[role="status"]`).textContent=e)}function P(){let e=O;O=null,k&&=(F(k,e,!1),null),e?.pause(),N(``)}function F(e,t,n){let r=e.dataset.label,i=n?`${r.replace(/ (?:erneut )?anhören$| abspielen$/,``)} pausieren`:r;e.getAttribute(`aria-label`)!==i&&(e.querySelector(`svg`).outerHTML=u(n?`pause`:`play`),e.setAttribute(`aria-label`,i),e.title=i);let a=e.dataset.line===void 0?T.modelCueTimes.findLastIndex(e=>e<=t.currentTime):Number(e.dataset.line);h.querySelectorAll(`.script li`).forEach((t,r)=>{t.classList.toggle(`is-playing`,n&&e.hasAttribute(`data-model`)&&r===a)})}function I(e,t,n){if(k!==t){oe(e,n,t);return}let r=O;r.paused?(F(t,r,!0),N(`Audio läuft …`),r.play().catch(e=>L(r,e))):(r.pause(),F(t,r,!1),N(``))}function L(e,t){O===e&&t?.name!==`AbortError`&&(P(),N(`Audio konnte nicht abgespielt werden. Bitte versuche es erneut.`))}function oe(e,t,n){P();let r=e===`model`?`wav`:`mp3`,i=new Audio(`/litauisch4me-pilot/audio/${T.id}/${e}.${r}?v=2`);O=i,n&&(k=n,F(n,i,!0),n.hasAttribute(`data-model`)&&i.addEventListener(`timeupdate`,()=>{O===i&&!i.paused&&F(n,i,!0)})),N(`Audio läuft …`),i.addEventListener(`error`,()=>L(i),{once:!0}),i.addEventListener(`ended`,()=>{O===i&&(P(),t?.())},{once:!0}),i.play().catch(e=>L(i,e))}var R=(e,t,n=``,r=`secondary`)=>`<button type="button" class="${r}" data-action="${t}" data-value="${n}">${e}</button>`,z=(e,t,n,r=``,i=`quiet`)=>`<button type="button" class="${i} icon-button" data-action="${n}" data-value="${r}"
    aria-label="${t}" title="${t}">${u(e)}</button>`;function B(e,t,{action:n=`audio`,style:r=`secondary`,text:i=``,model:a=!1,line:o}={}){return`<button type="button" class="${r}${i?``:` icon-button`}" data-action="${n}" data-value="${t}"
    data-label="${e}"${a?` data-model`:``}${o===void 0?``:` data-line="${o}"`}
    aria-label="${e}" title="${e}">${u(`play`)}${i}</button>`}var V=e=>`#${C===`heute`?`heute/`:``}${e}`,H=e=>`#kurs/${e.id}`,U=e=>`${H(T)}/${e.id}`,W=(e,t,n=`secondary`)=>`<a class="${n}" href="${V(e)}">${t}</a>`,G=e=>`<p class="feedback" role="status">${e}</p>`;function K(e,t,n=``,r=``){let i=`<h2>${e}</h2>`;return`<section class="card">${n?`<p class="eyebrow">${n}</p>`:``}
    ${r?`<div class="card-heading">${i}${r}</div>`:i}${t}</section>`}function se(){return`<nav class="main-navigation" aria-label="Hauptnavigation">
    <a href="#"${C===`heute`?` aria-current="page"`:``}>${u(`home`)}Heute</a>
    <a href="#kurs"${C===`kurs`?` aria-current="page"`:``}>${u(`book`)}Kurs</a>
  </nav>`}function ce(){let e=x.last,t=Object.hasOwn(b,e)?b[e]:null,n={intent:`Du hast geantwortet und wählst als Nächstes deine Gesprächsabsicht.`,reply:`Du bist bei der Antwort deines Gegenübers.`,hearing:`Du bist bei der Frage zum Angebot.`,assessment:`Du bist bei der Selbsteinschätzung.`}[x.tasks[e]?.stage];return`<section class="hero">
    <p class="eyebrow">Heute · A1 Einstieg</p>
    <h1>${t?`Weiterlernen`:`Bereit für Litauisch?`}</h1>
    <p class="today-task">${t?t.title:`Am Familientisch`}</p>
    <p>${n??(t?`Mach an deiner letzten Stelle weiter.`:`Hör dir dein erstes Gespräch auf Litauisch an.`)}</p>
    ${t?W(e,`Fortsetzen`,`primary`):W(`modell`,`Mit dem Modellgespräch starten`,`primary`)}
  </section>
  <a class="quiet choose-task" href="#kurs">Andere Aufgabe wählen ${u(`next`)}</a>`}function le(){return`<section class="hero">
    <p class="eyebrow">A1 bis A2</p><h1>Kurs</h1>
    <p>Wähle eine Alltagssituation, die du üben möchtest.</p>
  </section>
  ${y.map(e=>`<a class="topic-tile" href="${H(e)}">
    <span class="eyebrow">A1 · Im Familienalltag</span>
    <strong>${e.title}</strong>
    <span>${e.goal}</span>
    <span class="topic-action">Thema öffnen ${u(`next`)}</span>
  </a>`).join(``)}`}function q(e){return`<nav class="learning-path" aria-labelledby="${e}">
    ${T.groups.map(e=>{let t=e.ids.filter(e=>v.includes(x.tasks[e]?.best)).length,n=e.ids.length,r=t===0?`empty`:t===n?`full`:`partial`,i=`${e.title} · ${t} von ${n} bearbeitet${e.optional?` · Optional`:``}`;return`<a href="${U(e)}" aria-label="${i}"${e===w?` aria-current="location"`:``}>
        <span class="path-circle" data-fill="${r}" aria-hidden="true"></span>
        <span>${e.title}</span>
        ${e.optional?`<small>Optional</small>`:``}
      </a>`}).join(``)}
  </nav>`}function ue(){return`<section class="hero">
    <a class="back" href="#kurs">${u(`back`)}Alle Themen</a>
    <p class="eyebrow">A1 · Im Familienalltag</p>
    <h1>${T.title}</h1>
    <p>${T.goal}</p>
  </section>
  <div class="topic-layout">
    <div class="mobile-path">
      ${R(`Lernpfad · ${w.title} ${u(`down`)}`,`open-sheet`,`path`)}
      ${J(`path-sheet`,`Lernpfad`,q(`path-sheet-title`))}
    </div>
    <section aria-labelledby="course-heading">
      <h2 id="course-heading">${w.title}</h2>
      <ul class="topic-tasks">${w.ids.map(e=>{let t=x.tasks[e]?.best;return`<li><a class="task-link" href="${V(e)}"><span><strong>${b[e].title}</strong>
          ${t?`<small>${_[t]}</small>`:``}</span>${u(`next`)}</a></li>`}).join(``)}</ul>
    </section>
    <aside class="desktop-path">
      <h2 id="desktop-path-title">Lernpfad</h2>
      ${q(`desktop-path-title`)}
    </aside>
  </div>`}function de(){return`<ol class="strategy">${T.strategy.map(e=>`<li>${e}</li>`).join(``)}</ol>`}function fe(){let e=T.resource;return e?`<section class="model-decision">
    <h3>Freiwilliger Hörimpuls</h3><p>${e.prompt}</p>
    <a href="${e.url}" target="_blank" rel="noopener noreferrer">${e.label} (YouTube, neuer Tab)</a>
  </section>`:``}function J(e,t,n,r=``){return`<dialog id="${e}" class="sheet${r?` ${r}`:``}" aria-labelledby="${e}-title">
    <div class="sheet-header"><h2 id="${e}-title">${t}</h2>
      <form method="dialog"><button class="quiet icon-button" aria-label="Schließen" title="Schließen" autofocus>${u(`close`)}</button></form></div>
    <div class="sheet-content">${n}<p class="muted" role="status"></p></div>
  </dialog>`}function pe(){let t=T===c?`
      <h3>Zwei andere Antworten</h3>
      <p>Zu <span lang="lt">Gal arbatos?</span> kann der Gast auch so reagieren:</p>
      <p><strong>Annehmen:</strong> <span lang="lt">Taip, ačiū.</span> (Ja, danke.) Die Gastgeberin reicht Tee.</p>
      <div class="actions">${B(`Antwort zur Annahme anhören`,`accept`,{text:`Antwort`})}${B(`Fortsetzung der Annahme anhören`,`reply-accept`,{text:`Fortsetzung`})}</div>
      <p><strong>Ablehnen:</strong> <span lang="lt">Ne, ačiū.</span> (Nein, danke.) Die Gastgeberin akzeptiert das.</p>
      <div class="actions">${B(`Antwort zur Ablehnung anhören`,`decline`,{text:`Antwort`})}${B(`Fortsetzung der Ablehnung anhören`,`reply-decline`,{text:`Fortsetzung`})}</div>
      <h3>Getränke im Satz hören</h3>
      <div class="actions">${Object.entries(e).map(([e,t])=>B(`${t.name} als Angebot anhören`,`offer-${e}`,{text:t.name})).join(``)}
      ${B(`Um Tee bitten: Beispiel anhören`,`ask-tea`,{text:`Um Tee bitten`})}${B(`Um Kaffee bitten: Beispiel anhören`,`ask-coffee`,{text:`Um Kaffee bitten`})}</div>
    `:`
      <h3>Wetterhinweise</h3>
      <ul class="script">${Object.entries(T.conditions).map(([e,{lt:t,de:n}])=>`<li><div><p lang="lt">${t}</p><p class="muted">${n}</p></div>${B(`${n} Anhören`,e,{style:`quiet`})}</li>`).join(``)}</ul>
      <h3>Passende Kleidung vorschlagen</h3>
      <ul class="script">${Object.entries(T.intentions).map(([e,{lt:t,de:n}])=>`<li><div><p lang="lt">${t}</p><p class="muted">${n}</p></div>${B(`${n} Anhören`,e,{style:`quiet`})}</li>`).join(``)}</ul>`;return K(`Ein Gespräch als Beispiel`,`
    <p>${T.modelPrompt}</p>
    <ol class="script" aria-label="Modelldialog">${T.modelLines.map(({clip:e,role:t,lt:n,de:r},i)=>`<li>
        <div><p class="eyebrow">${t}</p><p lang="lt" class="spoken-line">${n}</p><p class="muted">${r}</p></div>
        ${B(`Zeile ${i+1} abspielen`,e,{style:`quiet`,model:!0,line:i})}
      </li>`).join(``)}</ol>
    <section class="model-decision" aria-labelledby="model-decision-title">
      <h3 id="model-decision-title">${T.modelDecision.title}</h3>
      <p>${T.modelDecision.text}</p>
      ${R(`${u(`book`)}Gesprächskarte`,`open-sheet`,`model`,`quiet`)}
    </section>
    ${J(`model-sheet`,`Gesprächskarte und Beispiele`,`${de()}${t}`,`sheet-centered`)}
    ${fe()}
    <div class="actions next">${R(`${u(`check`)}Modell als bearbeitet markieren`,`finish-model`,``,`primary`)}</div>
  `,`Modell`,B(`Ganzes Gespräch abspielen`,`model`,{style:`primary`,model:!0}))}function me(e){let t=T.offerLabel;return`<div class="actions offer-controls">
    <strong>${t}</strong>
    ${B(`${t}${e.offerPlayed?` erneut`:``} anhören`,``,{action:`offer`,style:e.offerPlayed||e.readOffer?`secondary`:`primary`})}
    ${z(`text`,`${t} als Text`,`open-sheet`,`offer`)}
  </div>`}function he(e){return J(`offer-sheet`,`${T.offerLabel} als Text`,`
    <p lang="lt" class="spoken-line">${T.offerText(e.offer)}</p>
    <p class="muted">Wenn du den Text liest, wird deine Auswahl als Textverstehen erfasst.</p>
  `)}function ge(e){return E===`write`?`<form class="reply-form" id="written-reply">
      <label for="reply-text">Deine Antwort auf Litauisch</label>
      <textarea id="reply-text" name="reply" lang="lt" rows="3" maxlength="500" required></textarea>
      <p class="muted">Dein Text bleibt nur für dieses Gespräch sichtbar.</p>
      <div class="actions"><button class="primary icon-button" type="submit" aria-label="Antwort senden" title="Antwort senden">${u(`send`)}</button>
        ${R(`${u(`speak`)}Laut antworten`,`composer`,``,`quiet`)}</div>
    </form>`:E===`choice`?`<section class="reply-form" aria-labelledby="choice-heading">
      <h3 id="choice-heading" tabindex="-1">Welche Antwort passt?</h3>
      <div class="response-options" lang="lt">${Object.keys(T.intentions).map(t=>R(T.phrase(e,t).text,`choose-answer`,t)).join(``)}</div>
      ${R(`Lieber frei antworten`,`composer`,``,`quiet`)}
    </section>`:`<div class="answer-actions">
    ${R(`${u(`check`)}Ich habe geantwortet`,`answered`,``,`primary`)}
    ${R(`${u(`write`)}Selbst schreiben`,`composer`,`write`)}
    ${e.mode===`guided`?R(`${u(`choice`)}Antwort auswählen`,`composer`,`choice`):``}
  </div>`}function _e(t,n){let r=t.mode===`guided`,i=n.offerPlayed||n.readOffer;return K(t.goal??`Du möchtest ${e[t.want].name}.`,`
    <p>${i?`Antworte laut auf Litauisch oder wähle eine andere Antwortform.`:T.answerPrompt}</p>
    ${me(n)}
    ${i?`${ge(t)}${r?`<div class="actions" role="group" aria-label="Hilfen am Antwortpunkt">
      ${R(`${u(`book`)}Entscheidungshilfe`,`open-sheet`,`decision`,`quiet`)}
      ${R(`${u(`speak`)}Redemittel`,`open-sheet`,`help`,`quiet`)}
    </div>`:``}`:``}
    ${he(t)}
    ${r&&i?`${J(`decision-sheet`,`Entscheidungshilfe`,`${de()}${fe()}`,`sheet-centered`)}
    ${J(`help-sheet`,`Redemittel`,`
      <p>Du hast entschieden, wie du reagieren möchtest? Höre eine mögliche Formulierung:</p>
      <div class="actions">${Object.entries(T.intentions).map(([e,t])=>e===`request`?R(`${u(`down`)}${t.help}`,`hint`,e):B(t.help,e,{action:`hint`,text:t.help})).join(``)}</div>
      ${T===c?`<div class="hint-drinks" hidden>
        <p>Um welches Getränk möchtest du bitten?</p>
        <div class="actions">${Object.entries(e).map(([e,t])=>B(t.name,e,{action:`hint-drink`,text:t.name})).join(``)}</div>
      </div>`:``}
    `,`sheet-centered`)}`:``}
  `,r?`Gestützter Versuch`:`Ohne Antwortvorlage`)}function Y(e,t){return e.responseMode===`choice`?`<div class="own-message"><p class="eyebrow">Deine Auswahl</p><p lang="lt">${T.phrase(t,e.intent).text}</p></div>`:D&&e.responseMode===`write`?`<div class="own-message"><p class="eyebrow">Deine Nachricht</p><p lang="lt" data-written-answer></p></div>`:``}function ve(e,t){return K(T.intentPrompt??(t.responseMode===`write`?`Was wolltest du sagen?`:`Was hast du gesagt?`),`
    ${Y(t,e)}
    <p>Wähle aus, was du ausgedrückt hast. Das bestimmt, wie das Gespräch weitergeht.</p>
    <div class="actions">${Object.entries(T.intentions).map(([e,t])=>R(t.label,`intent`,e)).join(``)}
      ${T.otherIntent?R(T.otherIntent,`intent`,`other`):``}</div>
  `,`Nach deiner Antwort`)}function ye(e,t){let n=T.reply(e,t.intent);return K(`Dein Gegenüber antwortet`,`
    ${Y(t,e)}
    ${t.continued?``:`<div class="actions">${z(`text`,`Fortsetzung als Text`,`reply-text`)}</div>`}
    ${t.continued?`<p lang="lt" class="phrase">${n.line}</p><p>${n.meaning}</p>
      ${t.responseMode===`choice`?G(t.intent===e.example?T.choiceFeedback:`Die ausgewählte Antwort passt hier nicht. Vergleiche sie im nächsten Schritt mit einer passenden Antwort.`):``}
      <div class="actions next">${z(`next`,`Weiter`,`after-reply`,``,`primary`)}</div>`:``}
  `,`Gesprächsfortsetzung`,B(`Fortsetzung anhören`,``,{action:`continuation`,style:`primary`}))}function be(e,t){let{conditions:n}=T,r=e.mode===`listening`?[`water`,`juice`,`tea`]:Object.keys(n),i=t.readOffer?t.textAnswer:t.heard,a=n[i];return K(T.hearingQuestion,`
    ${me(t)}
    ${he(e)}
    ${t.offerPlayed||t.readOffer?`<div class="actions">${r.map(e=>R(`<span aria-hidden="true">${n[e].icon}</span>${n[e].name}`,`heard`,e)).join(``)}</div>`:``}
    ${a?G(i===e.offer?`Richtig: ${n[e.offer].name}.`:`Du hast ${a.name} gewählt. ${T.heardResult(n[e.offer])}`):``}
    ${a&&e.mode!==`listening`?`<div class="actions next">${R(`Selbsteinschätzung ${u(`next`)}`,`show-example`,``,`primary`)}</div>`:``}
  `,t.readOffer?`Textverstehen`:`Hörverstehen`)}function xe(e,t){let n=T.phrase(e,e.example),r=t.responseMode===`write`,i=t.responseMode===`choice`,a=r?`assess-writing`:`assess`,o=r?`Meine Antwort passt`:`Ja, das ist mir gelungen`;return K(i?`Welche Antwort passt hier?`:`Wie ist deine Antwort gelungen?`,`
    ${Y(t,e)}
    <p>Ein Beispiel für diesen Auftrag:</p>
    <div class="phrase audio-phrase"><span lang="lt">${n.text}</span>
      ${B(`Beispiel anhören`,n.clip,{style:`quiet`})}</div>
    ${i?``:`<p>${r?`Passt meine geschriebene Antwort zur Situation? Ist verständlich, was ich möchte?`:`Passt meine gesprochene Antwort zur Situation, und habe ich verständlich gesagt, was ich möchte?`}</p>`}
    ${r?`<p class="muted">Das ist eine Selbsteinschätzung. Andere passende Formulierungen sind möglich.</p>`:``}
    ${!i&&e.example===`request`?`<p class="muted">Bei einer Bitte gehört dazu, das gewünschte Getränk zu nennen.</p>`:``}
    ${t.outcome?G(`Dieser Versuch: ${_[t.outcome]}.`):`<div class="actions">${R(`${u(`check`)}${o}`,a,`yes`,`primary`)}${R(`${u(`retry`)}Noch nicht`,a,`no`)}</div>`}
    ${r&&t.writingAssessment!==void 0?G(t.writingAssessment?`Deine Einschätzung: Die Antwort passt.`:`Deine Einschätzung: Die Antwort passt noch nicht.`):``}
    ${t.outcome?`<div class="actions next">${R(`${u(`retry`)}Fall wiederholen`,`retry`)}${W(T.drillId,T.drillLabel)}</div>`:``}
  `,i?`Antwortauswahl · Rückblick`:r?`Freies Schreiben · Selbsteinschätzung`:`Freies Sprechen · Selbsteinschätzung`)}function Se(e){let{ids:t,items:n,prompt:r,phrase:i,followup:a,followupLabel:o,followupPrompt:ee}=T.drill,s=e.drillIndex??0,c=t[s];if(!c)return K(`Jetzt wieder ins Gespräch`,`<p>${ee}</p>
      <div class="actions">${W(a,o,`primary`)}${R(`${u(`retry`)}Teilübung wiederholen`,`retry`)}</div>`,`Teilübung abgeschlossen`);let l=n[c],d=i(c);return K(`Runde ${s+1} von ${t.length}`,`
    <p>${r}</p>
    <p class="drink"><span aria-hidden="true">${l.icon}</span> ${l.name??l.help}</p>
    ${e.drillRevealed?`<div class="phrase audio-phrase"><span lang="lt">${d.text}</span>
      ${B(`Beispiel anhören`,d.clip,{style:`quiet`})}</div>
      <div class="actions">${z(`next`,`Weiter`,`drill-next`,``,`primary`)}</div>`:R(`${u(`eye`)}Beispiel zeigen`,`drill-example`,``,`primary`)}
  `,`Optionale Teilübung`)}function Ce(e,t){return e.mode===`model`?pe():e.mode===`drill`?Se(t):e.mode===`listening`||t.stage===`hearing`?be(e,t):t.stage===`intent`?ve(e,t):t.stage===`reply`?ye(e,t):t.stage===`assessment`?xe(e,t):_e(e,t)}function X(e=!1){k&&P();let t=b[S],n=C===`heute`,r=t&&!n?U(T.groups.find(e=>e.ids.includes(S))):`#`;h.classList.toggle(`with-main-navigation`,!t),h.innerHTML=t?`<nav aria-label="Zurück"><a class="back" href="${r}">${u(`back`)}${n?`Zurück zu Heute`:`Zurück zum Thema`}</a></nav>
    <p class="eyebrow">A1 · ${T.title}</p><h1>${t.title}</h1>${Ce(t,j(S))}`:`${n?ce():w?ue():le()}${se()}`;let i=h.querySelector(`#reply-text`);i&&(i.value=D);let a=h.querySelector(`[data-written-answer]`);a&&(a.textContent=D),ie&&h.insertAdjacentHTML(`beforeend`,`<p class="muted">Der Browser kann deinen Lernstand gerade nicht dauerhaft speichern.</p>`),e&&h.focus()}function we(){P(),E=null,D=``;let e=location.hash.slice(1),t=e.startsWith(`heute/`),n=t?e.slice(6):e;S=Object.hasOwn(b,n)?n:null;let r=y.find(t=>`#${e}`===H(t)||`#${e}`.startsWith(`${H(t)}/`));T=r??y.find(e=>Object.hasOwn(e.tasks,S))??c,w=r&&T.groups.find(t=>U(t)===`#${e}`),`#${e}`===H(T)&&(w=T.groups[0]),C=e===`kurs`||w||S&&!t?`kurs`:`heute`,S&&(j(S),x.last=S,A()),X(!0),window.scrollTo(0,0)}function Z(e,t=!0){Object.assign(j(S),e),A(),X(t)}function Te(e,t,n){I(T.offerClip(e.offer),n,()=>{t.offerPlayed||Z({offerPlayed:!0})})}function Q(e,t=h.querySelector(`[data-action="continuation"]`)){I(T.reply(b[S],e.intent).clip,t,()=>{e.continued||Z({continued:!0})})}function Ee(){Z({stage:`assessment`,solutionSeen:!0})}function $(e,t,n,r=null){(t.offerPlayed||t.readOffer)&&(P(),M(t,`worked`),Z({responseMode:n,stage:r?`reply`:`intent`,intent:r,outcome:r?`worked`:null,eligible:n===`speech`&&e.mode===`independent`&&!t.usedHelp&&!t.solutionSeen}),r&&Q(t))}var De={audio:(e,t,n,r)=>I(e,r),"finish-model":(e,t,n)=>{M(n,`worked`),A(),location.hash=V(T.groups.find(e=>e.id===`mit-hilfe`).ids[0])},offer:(e,t,n,r)=>Te(t,n,r),"open-sheet":(e,t,n,r)=>{P();let i=h.querySelector(`#${e}-sheet`);i.addEventListener(`close`,()=>{i.isConnected&&(P(),i.querySelector(`[role="status"]`).textContent=``,e===`offer`?(X(),h.querySelector(`[data-action="open-sheet"][data-value="offer"]`)?.focus({preventScroll:!0})):r.focus({preventScroll:!0}))},{once:!0}),n&&((e===`help`||e===`decision`)&&(n.usedHelp=!0),e===`offer`&&(n.readOffer=!0),A()),i.showModal()},hint:(e,t,n,r)=>{let i=h.querySelector(`.hint-drinks`);i&&(i.hidden=e!==`request`),!i||i.hidden?I(T.phrase(t,e).clip,r):(P(),i.querySelector(`button`).focus())},"hint-drink":(e,t,n,r)=>I(`request-${e}`,r),composer:(e,t,n)=>{E=e,e===`choice`&&(n.usedHelp=!0,A()),X(),h.querySelector(`#reply-text, #choice-heading, [data-action="answered"]`)?.focus()},answered:(e,t,n)=>$(t,n,`speech`),"choose-answer":(e,t,n)=>$(t,n,`choice`,e),intent:e=>{Z({stage:`reply`,intent:e}),Q(j(S))},continuation:(e,t,n,r)=>Q(n,r),"reply-text":()=>{P(),Z({continued:!0})},"after-reply":(e,t)=>{P(),t.mode===`independent`?Z({stage:`hearing`}):Ee()},heard:(e,t,n)=>{t.mode===`listening`&&M(n,`worked`),Z(n.readOffer?{textAnswer:e}:{heard:e})},"show-example":()=>Ee(),assess:(e,t,n)=>{let r=`worked`;e===`yes`&&n.eligible?r=`independent`:e===`yes`&&n.usedHelp&&(r=`guided`),M(n,r),A(),X(!0)},"assess-writing":(e,t,n)=>{M(n,`worked`),Z({writingAssessment:e===`yes`})},retry:(e,t,n)=>{P(),E=null,D=``,x.tasks[S]={stage:`start`,best:n.best,solutionSeen:n.solutionSeen},A(),X(!0)},"drill-example":()=>Z({drillRevealed:!0}),"drill-next":(e,t,n)=>{P();let r=(n.drillIndex??0)+1;r===T.drill.ids.length&&M(n,`worked`),Z({drillIndex:r,drillRevealed:!1})}};h.addEventListener(`click`,e=>{let t=e.target.closest(`#path-sheet a`);t?.hash===location.hash&&t.closest(`dialog`).close();let n=e.target.closest(`[data-action]`);if(!n)return;let{action:r,value:i}=n.dataset;r===`open-sheet`&&i===`path`&&w?De[r](i,null,null,n):S&&De[r](i,b[S],j(S),n)}),window.matchMedia(`(min-width: 48rem)`).addEventListener(`change`,e=>{e.matches&&h.querySelector(`#path-sheet[open]`)?.close()}),h.addEventListener(`input`,e=>{e.target.id===`reply-text`&&(D=e.target.value,e.target.setCustomValidity(``))}),h.addEventListener(`submit`,e=>{if(e.target.id!==`written-reply`)return;e.preventDefault();let t=e.target.elements.reply;D=t.value.trim(),D?$(b[S],j(S),`write`):(t.setCustomValidity(`Schreib zuerst eine Antwort.`),t.reportValidity())}),window.addEventListener(`hashchange`,we),we();
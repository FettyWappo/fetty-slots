(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=class{constructor(){this.ctx=null,this.muted=!1,this.whir=null,this.tease=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e}this.ctx.state===`suspended`&&this.ctx.resume()}setMuted(e){this.muted=e,e&&(this.stopWhir(),this.stopTease())}tone(e,t,n=`square`,r=.04,i=0){if(this.muted||!this.ctx)return;let a=this.ctx.currentTime+i,o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(r,a+.01),s.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(s).connect(this.ctx.destination),o.start(a),o.stop(a+t+.02)}click(){this.tone(180,.05,`square`,.05),this.tone(90,.07,`triangle`,.04,.01)}button(){this.tone(420,.04,`square`,.03)}startWhir(){if(this.muted||!this.ctx||this.whir)return;let e=this.ctx,t=e.createBuffer(1,+e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*.4;let r=e.createBufferSource();r.buffer=t,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=420,i.Q.value=.7;let a=e.createGain();a.gain.value=.035;let o=e.createOscillator();o.type=`sawtooth`,o.frequency.value=70;let s=e.createGain();s.gain.value=.012,r.connect(i).connect(a).connect(e.destination),o.connect(s).connect(e.destination),r.start(),o.start(),this.whir={src:r,osc:o,gain:a,og:s}}stopWhir(){if(this.whir){try{this.whir.src.stop()}catch{}try{this.whir.osc.stop()}catch{}this.whir=null}}reelStop(){this.tone(140,.06,`square`,.06),this.tone(70,.09,`triangle`,.05,.015)}startTease(){if(this.muted||!this.ctx||this.tease)return;let e=this.ctx,t=e.createOscillator(),n=e.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(180,e.currentTime),t.frequency.exponentialRampToValueAtTime(520,e.currentTime+2.3),n.gain.setValueAtTime(1e-4,e.currentTime),n.gain.exponentialRampToValueAtTime(.04,e.currentTime+.2),t.connect(n).connect(e.destination),t.start(),this.tease={osc:t,g:n}}stopTease(e){if(this.tease){try{this.tease.osc.stop()}catch{}this.tease=null}e?this.bonus():(this.tone(320,.18,`triangle`,.04),this.tone(220,.28,`triangle`,.035,.12))}win(e){(e>=50?[523,659,784,1046]:[392,494,587]).forEach((e,t)=>this.tone(e,.16,`square`,.035,t*.09))}coin(){this.tone(880,.05,`square`,.025),this.tone(1320,.04,`square`,.018,.03)}bonus(){[523,659,784,988,1174].forEach((e,t)=>this.tone(e,.22,`triangle`,.045,t*.1))}cash(){this.tone(660,.08,`square`,.03),this.tone(880,.12,`square`,.03,.08)}},t={W:{3:800,2:12},S:{3:100,2:4},C:{3:50,2:2},7:{3:25,2:0},T:{3:15,2:0},B:{3:8,2:0},P:{3:4,2:1},MIXED_BAR:3},n={spins:10,multiplier:2,retriggerSpins:10},r=[[1,1,1],[0,0,0],[2,2,2],[0,1,2],[2,1,0],[0,2,0],[2,0,2],[1,0,1],[1,2,1]],i=[1,5,9],a=[`7CFCPPWPBPBPPTPPBFTPBPPBPB7T7S`.split(``),`S7F7CPPBPBPPWPCPPFTBTBTBPPBPP7`.split(``),`PCFPBPTPBPBPWP7PSFPCPTPT7B7BPB`.split(``)];function o(e){return+e}function s(e,t){let n=e.length,r=(t%n+n)%n;return[e[(r-1+n)%n],e[r],e[(r+1)%n]]}function c(e,t){let n=e.length,r=(t%n+n)%n;return{above:e[(r-2+n)%n],below:e[(r+2)%n]}}function l(e){let[n,r,i]=e;if(n===`F`||r===`F`||i===`F`)return{pay:0,kind:`none`,symbol:null};if(n===`W`&&r===`W`&&i===`W`)return{pay:t.W[3],kind:`three`,symbol:`W`};let a=[n,r,i],o=a.filter(e=>e!==`W`),s=o[0];if(o.every(e=>e===s)){let e=t[s]?.[3]||0;if(e>0)return{pay:e,kind:`three`,symbol:s}}if(a.every(e=>e===`T`||e===`B`||e===`W`))return{pay:t.MIXED_BAR,kind:`mixed-bar`,symbol:`BAR`};let c=[n,r];if(!c.includes(`F`)){let e=c.filter(e=>e!==`W`);if(e.length===0)return{pay:t.W[2],kind:`two`,symbol:`W`};let n=e[0];if(e.every(e=>e===n)){let e=t[n]?.[2]||0;if(e>0)return{pay:e,kind:`two`,symbol:n}}}return{pay:0,kind:`none`,symbol:null}}function u(e){let t=0;for(let n of e)n.includes(`F`)&&(t+=1);return t}function d(e,t,n=1){let i=e.map((e,t)=>s(a[t],e)),o=r.slice(0,t),c=[],d=0;o.forEach((e,t)=>{let r=[i[0][e[0]],i[1][e[1]],i[2][e[2]]],a=l(r);if(a.pay>0){let i=+a.pay*n;d+=i,c.push({line:t+1,pattern:e,symbols:r,payMultiple:a.pay,amount:i,kind:a.kind,symbol:a.symbol})}});let f=u(i);return{windows:i,lineWins:c,linePay:d,scatters:f,bonus:f>=3,totalPay:d}}function f(e=30){let t=new Uint32Array(1),n=Math.floor(4294967296/e)*e,r=0;do crypto.getRandomValues(t),r=t[0];while(r>=n);return r%e}function p(e){return e.includes(`F`)}function m(e){let t=27e3,i=o(e),c=0,u=0,d=0,f=0,m=0,h=0,g={zero:0,small:0,medium:0,large:0,huge:0};for(let t=0;t<30;t++){let n=s(a[0],t),o=p(n);for(let t=0;t<30;t++){let _=s(a[1],t),v=p(_);for(let t=0;t<30;t++){let y=s(a[2],t),b=p(y);o&&v&&(m+=1);let x=o&&v&&b;x&&(f+=1);let S=0;for(let t=0;t<e;t++){let e=r[t],i=l([n[e[0]],_[e[1]],y[e[2]]]);S+=i.pay}c+=S,S>0&&(d+=1),(S>0||x)&&(u+=1),S>h&&(h=S),S===0?g.zero+=1:S<i?g.small+=1:S<i*5?g.medium+=1:S<i*20?g.large+=1:g.huge+=1}}}let _=f/t,v=m/t,y=c/t,b=y/i,x=n.spins,S=x*_;if(S>=1)throw Error(`Free-game retrigger process is not finite`);let C=x/(1-S),w=y*n.multiplier,T=_*C*w,E=(y+T)/i;return{lines:e,bet:i,outcomes:t,baseRtp:b,bonusRtp:T/i,totalRtp:E,hitFrequency:u/t,lineHitFrequency:d/t,triggerFrequency:_,triggerOneIn:1/_,teaseFrequency:v,teaseOneIn:1/v,expectedFreeSpins:C,maxBaseWin:h,winBuckets:Object.fromEntries(Object.entries(g).map(([e,n])=>[e,n/t]))}}var h=`./assets/fetty-face.png`,g=`./assets/fetty-star.png`;function _(e){return`<svg class="sym-art" viewBox="0 0 120 120" aria-hidden="true">${e}</svg>`}var v={S:_(`
    <ellipse cx="60" cy="78" rx="48" ry="28" fill="#efe2c4" stroke="#c4ae86" stroke-width="2"/>
    <ellipse cx="58" cy="80" rx="34" ry="18" fill="#7a3018"/>
    <ellipse cx="56" cy="76" rx="32" ry="16" fill="#b24a28"/>
    <ellipse cx="54" cy="73" rx="18" ry="8" fill="#d4653c"/>
    <path d="M32 72h46" stroke="#5a220f" stroke-width="2.2"/>
    <path d="M34 80h44" stroke="#5a220f" stroke-width="2.2"/>
    <path d="M38 87h34" stroke="#6a2c14" stroke-width="1.8"/>
    <ellipse cx="34" cy="40" rx="20" ry="16" fill="#fffdf8" stroke="#b9a57e" stroke-width="2"/>
    <ellipse cx="84" cy="36" rx="21" ry="17" fill="#fffdf8" stroke="#b9a57e" stroke-width="2"/>
    <circle cx="36" cy="41" r="8" fill="#f2b423" stroke="#c48412" stroke-width="1.2"/>
    <circle cx="86" cy="37" r="8.4" fill="#f2b423" stroke="#c48412" stroke-width="1.2"/>
    <circle cx="33" cy="38" r="2.2" fill="#fff8dc"/>
    <circle cx="83" cy="34" r="2.2" fill="#fff8dc"/>
  `),C:_(`
    <ellipse cx="62" cy="46" rx="28" ry="26" fill="#e8a433" stroke="#8a4e12" stroke-width="2.6"/>
    <ellipse cx="70" cy="40" rx="12" ry="9" fill="#f3c56a"/>
    <path d="M50 66c-2 10-1 18 2 24" stroke="#8a4e12" stroke-width="2" fill="none"/>
    <rect x="52" y="68" width="14" height="28" rx="6" fill="#f4e6c8" stroke="#8a4e12" stroke-width="2.2"/>
    <circle cx="50" cy="100" r="9" fill="#f7edd8" stroke="#8a4e12" stroke-width="2.2"/>
    <circle cx="66" cy="102" r="8.5" fill="#f7edd8" stroke="#8a4e12" stroke-width="2.2"/>
    <path d="M74 34c6 3 8 10 4 16" stroke="#fff1c8" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),7:_(`
    <text x="62" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="86" font-weight="700" fill="#7a1014">7</text>
    <text x="60" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="86" font-weight="700" fill="#e23a32">7</text>
  `),T:_(`
    <rect x="14" y="18" width="92" height="24" rx="3" fill="#1a120e" stroke="#e0c06a" stroke-width="2.4"/>
    <rect x="14" y="48" width="92" height="24" rx="3" fill="#1a120e" stroke="#e0c06a" stroke-width="2.4"/>
    <rect x="14" y="78" width="92" height="24" rx="3" fill="#1a120e" stroke="#e0c06a" stroke-width="2.4"/>
    <text x="60" y="35" text-anchor="middle" font-family="Cinzel, serif" font-size="14" fill="#f0d78c" letter-spacing="2">BAR</text>
    <text x="60" y="65" text-anchor="middle" font-family="Cinzel, serif" font-size="14" fill="#f0d78c" letter-spacing="2">BAR</text>
    <text x="60" y="95" text-anchor="middle" font-family="Cinzel, serif" font-size="14" fill="#f0d78c" letter-spacing="2">BAR</text>
  `),B:_(`
    <rect x="10" y="38" width="100" height="44" rx="5" fill="#1c1410" stroke="#e0c06a" stroke-width="3"/>
    <text x="60" y="68" text-anchor="middle" font-family="Cinzel, serif" font-size="26" fill="#f3e0a8" letter-spacing="3">BAR</text>
  `),P:_(`
    <ellipse cx="60" cy="80" rx="22" ry="18" fill="#c99212" stroke="#5c3e0c" stroke-width="2.6"/>
    <ellipse cx="32" cy="52" rx="11" ry="13" fill="#e0b020" stroke="#5c3e0c" stroke-width="2.4"/>
    <ellipse cx="48" cy="34" rx="11" ry="13" fill="#e0b020" stroke="#5c3e0c" stroke-width="2.4"/>
    <ellipse cx="72" cy="34" rx="11" ry="13" fill="#e0b020" stroke="#5c3e0c" stroke-width="2.4"/>
    <ellipse cx="90" cy="52" rx="11" ry="13" fill="#e0b020" stroke="#5c3e0c" stroke-width="2.4"/>
    <ellipse cx="60" cy="82" rx="10" ry="7" fill="#f3d27a"/>
  `)},y={W:`Fetty Wild`,S:`Steak & Eggs`,C:`Chicken Leg`,7:`Red 7`,T:`Triple Bar`,B:`Bar`,P:`Golden Paw`,F:`Free Games`},b=`fetty-reels-v1`,x=new e,S={credits:0,lines:1,lastWin:0,spinning:!1,stops:[0,8,14],freeLeft:0,freeWin:0,inBonus:!1,muted:!1,session:{spins:0,wagered:0,won:0,biggest:0,startedAt:Date.now()}},C=document.querySelector(`#app`);function w(e){return`$${Number(e).toFixed(2)}`}function T(){localStorage.setItem(b,JSON.stringify({credits:S.credits,lines:S.lines,muted:S.muted,session:S.session,stops:S.stops}))}function E(){return o(S.lines)}function D(){return[...document.querySelectorAll(`.reel`)]}function O(e){return`<div class="symbol-cell">${e===`W`?`<div class="sym sym-wild" title="Fetty Wild">
      <img src="${h}" alt="Fetty" />
      <span>WILD</span>
    </div>`:e===`F`?`<div class="sym sym-bonus" title="Free Games Bonus">
      <img src="${g}" alt="Fetty bonus star" />
      <span>BONUS</span>
    </div>`:`<div class="sym" title="${{S:`Steak and eggs`,C:`Chicken leg`,7:`Red seven`,T:`Triple bar`,B:`Bar`,P:`Golden paw`}[e]||e}">${v[e]||``}</div>`}</div>`}function k(e,t){let n=a[e],r=s(n,t),i=c(n,t),o=D()[e].querySelector(`.reel-strip`);o.style.transition=`none`,o.style.transform=`translateY(0)`,o.innerHTML=[i.above,...r,i.below].map(O).join(``);let l=j();o.style.transform=`translateY(${-l+M()}px)`}function A(){S.stops.forEach((e,t)=>k(t,e))}function j(){return D()[0].querySelector(`.symbol-cell`)?.getBoundingClientRect().height||92}function M(){let e=D()[0],t=j();return Math.max(0,(e.clientHeight-t*3)/2)}function N(){document.querySelector(`#credits`).textContent=w(S.credits),document.querySelector(`#bet`).textContent=w(S.inBonus?0:E()),document.querySelector(`#win`).textContent=w(S.lastWin),document.querySelector(`#linesLabel`).textContent=`${S.lines} LINE${S.lines===1?``:`S`} · ${w(E())}`,document.querySelector(`#muteBtn`).textContent=S.muted?`SOUND OFF`:`SOUND ON`;let e=document.querySelector(`#freeBanner`);S.inBonus?(e.classList.add(`on`),e.textContent=`FREE GAMES  ${S.freeLeft} LEFT   ·   BONUS WIN ${w(S.freeWin)}   ·   ${n.multiplier}x`):(e.classList.remove(`on`),e.textContent=``);let t=S.spinning;document.querySelector(`#spinBtn`).disabled=t,document.querySelector(`#linesBtn`).disabled=t||S.inBonus,document.querySelector(`#cashBtn`).disabled=t||S.inBonus||S.credits<=0,document.querySelector(`#buyBtn`).disabled=t||S.inBonus}function P(e){let t=document.querySelector(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(P._t),P._t=setTimeout(()=>t.classList.remove(`on`),1800)}function F(e){let t=document.querySelector(`#modal`);t.innerHTML=`<div class="modal">${e}</div>`,t.classList.add(`on`)}function I(){document.querySelector(`#modal`).classList.remove(`on`)}function L(e){F(`
    <h2>Buy-In</h2>
    <p>$1 denomination. Pick a buy-in and the cabinet loads that many credits. You can add cash later.</p>
    <div class="preset-grid">
      ${[20,50,100,200,500,1e3].map(e=>`<button class="btn" data-buy="${e}" type="button">$${e}</button>`).join(``)}
    </div>
    <div class="custom-row">
      <input id="customBuy" inputmode="decimal" placeholder="Custom dollars" />
      <button class="btn" id="customBuyBtn" type="button">ADD</button>
    </div>
    ${e?``:`<button class="btn btn-ghost" id="closeBuy" type="button">CLOSE</button>`}
  `),document.querySelectorAll(`[data-buy]`).forEach(e=>{e.addEventListener(`click`,()=>R(Number(e.dataset.buy)))}),document.querySelector(`#customBuyBtn`).addEventListener(`click`,()=>{let e=Math.floor(Number(document.querySelector(`#customBuy`).value));!Number.isFinite(e)||e<1?P(`Enter a whole dollar amount`):R(e)}),document.querySelector(`#closeBuy`)?.addEventListener(`click`,I)}function R(e){x.unlock(),x.cash(),S.credits+=e,T(),N(),I(),P(`Buy-in ${w(e)}`)}function z(){S.spinning||S.inBonus||(F(`
    <h2>Lines</h2>
    <p>Each line is $1. The bet is $1, $5, or $9.</p>
    <div class="line-choice">
      ${i.map(e=>`<button class="btn ${e===S.lines?`on`:``}" data-lines="${e}" type="button">${e} LINE${e===1?``:`S`}</button>`).join(``)}
    </div>
    ${B()}
    <button class="btn" id="closeLines" type="button">DONE</button>
  `),document.querySelectorAll(`[data-lines]`).forEach(e=>{e.addEventListener(`click`,()=>{S.lines=Number(e.dataset.lines),T(),N(),z()})}),document.querySelector(`#closeLines`).addEventListener(`click`,I))}function B(){let e=[`Middle`,`Top`,`Bottom`,`Diagonal down`,`Diagonal up`,`V`,`Inverted V`,`Peak`,`Valley`];return`<div class="diagrams">${r.map((t,n)=>{let r=[];for(let e=0;e<3;e++)for(let n=0;n<3;n++)r.push(`<i class="${t[n]===e?`on`:``}"></i>`);let i=n===0?`1 line`:n===4?`5 lines add these`:n===5?`9 lines add these`:``;return`<div class="diagram">${i?`<div>${i}</div>`:``}<strong>Line ${n+1} · ${e[n]}</strong><div class="mini">${r.join(``)}</div></div>`}).join(``)}</div>`}function V(){let e=[1,5,9].map(e=>m(e));F(`
    <h2>Paytable & Rules</h2>
    <p>Pays are multiples of the $1 line bet. Fetty is wild for every symbol except Free Games. A Free Games symbol on a line pays nothing on that line.</p>
    <table class="pay-table">
      <thead><tr><th>Symbol</th><th>Win</th><th>Pays</th></tr></thead>
      <tbody>
        ${[[`W`,`3 Fetty`,t.W[3],`2 Fetty`,t.W[2]],[`S`,`3 Steak & Eggs`,t.S[3],`2 Steak & Eggs`,t.S[2]],[`C`,`3 Chicken`,t.C[3],`2 Chicken`,t.C[2]],[`7`,`3 Red 7`,t[7][3],`—`,`—`],[`T`,`3 Triple Bar`,t.T[3],`—`,`—`],[`B`,`3 Bar`,t.B[3],`Any 3 bars`,t.MIXED_BAR],[`P`,`3 Paw`,t.P[3],`2 Paw`,t.P[2]]].map(e=>`<tr><td>${y[e[0]]}</td><td>${e[1]}<br>${e[3]}</td><td>${e[2]}<br>${e[4]}</td></tr>`).join(``)}
      </tbody>
    </table>
    <p><strong>Free Games.</strong> Three Free Games stars anywhere in view award ${n.spins} free games at the current bet and lines. Free-game wins pay ${n.multiplier}x. Three stars during the bonus add ${n.retriggerSpins} more games.</p>
    <p><strong>The tease.</strong> If reels 1 and 2 both show a star, reel 3 spins longer. The stop still comes from the reel strip, so the third star sometimes lands and sometimes misses.</p>
    <p><strong>Verified theoretical RTP.</strong>
      1 line ${(e[0].totalRtp*100).toFixed(2)}% ·
      5 lines ${(e[1].totalRtp*100).toFixed(2)}% ·
      9 lines ${(e[2].totalRtp*100).toFixed(2)}%.
      Base game ${(e[0].baseRtp*100).toFixed(2)}%, free games ${(e[0].bonusRtp*100).toFixed(2)}%.
      A single session can run cold or spike; the percentage is the long-run return.</p>
    <p>Hit frequency is ${(e[0].hitFrequency*100).toFixed(1)}% on 1 line, ${(e[1].hitFrequency*100).toFixed(1)}% on 5 lines, and ${(e[2].hitFrequency*100).toFixed(1)}% on 9 lines. The bonus tease lands about 1 in ${e[0].teaseOneIn.toFixed(0)} spins, and free games about 1 in ${e[0].triggerOneIn.toFixed(0)}.</p>
    ${B()}
    <button class="btn" id="closePay" type="button">CLOSE</button>
  `),document.querySelector(`#closePay`).addEventListener(`click`,I)}function H(){if(S.spinning||S.inBonus||S.credits<=0)return;x.cash();let e=S.credits,t=S.session;S.credits=0,T(),N();let n=new Date().toLocaleString();F(`
    <h2>Cash Out</h2>
    <div class="voucher">
      <h3>FETTY'S REELS</h3>
      <div style="text-align:center">SOUVENIR VOUCHER · PLAY CREDITS</div>
      <div class="big">${w(e)}</div>
      <div>DATE ${n}</div>
      <div>SPINS ${t.spins}</div>
      <div>WAGERED ${w(t.wagered)}</div>
      <div>RETURNED ${w(t.won)}</div>
      <div>BIGGEST WIN ${w(t.biggest)}</div>
      <div>LINES LAST SET ${S.lines}</div>
      <p style="margin-top:8px">Not a real cash instrument. Keep this ticket with the session.</p>
    </div>
    <button class="btn" id="rebuyBtn" type="button" style="margin-top:10px">BUY IN AGAIN</button>
  `),document.querySelector(`#rebuyBtn`).addEventListener(`click`,()=>L(!0))}function U(){document.querySelector(`#paylines`).innerHTML=``}function W(e){if(!e.length){U();return}let t=[`#f0d78c`,`#e24a3a`,`#f0d78c`,`#7dcea0`,`#f5b041`,`#5dade2`,`#f1948a`,`#d7bde2`,`#f7dc6f`],n=D()[0];document.querySelector(`#glass`);let r=document.querySelector(`#reels`),i=j(),a=M(),o=r.clientWidth,s=r.clientHeight,c=n.clientWidth,l=(o-c*3)/2,u=e.map(e=>`<polyline points="${e.pattern.map((e,t)=>`${t*(c+l)+c/2},${a+e*i+i/2}`).join(` `)}" fill="none" stroke="${t[(e.line-1)%t.length]}" stroke-width="4" stroke-linecap="round" opacity="0.95"/>`).join(``);document.querySelector(`#paylines`).innerHTML=`<svg viewBox="0 0 ${o} ${s}" preserveAspectRatio="none">${u}</svg>`}function G(e){return new Promise(t=>setTimeout(t,e))}function K(e,t,n){let r=a[e],i=[],o=S.stops[e],l=c(r,o),u=s(r,o);i.push(l.above,...u,l.below);let d=(o+2)%r.length,f=18+n+e*6;for(let e=0;e<f;e++)d=(d+1)%r.length,i.push(r[d]);let p=c(r,t),m=s(r,t);return i.push(p.above,...m,p.below),i}async function q(e,t,n,r){let i=D()[e].querySelector(`.reel-strip`),a=K(e,t,r?28:0);i.innerHTML=a.map(O).join(``);let o=j(),s=M(),c=-o+s,l=-((a.length-5)*o)+s;i.style.transition=`none`,i.style.transform=`translateY(${c}px)`,i.offsetHeight;let u=r?`cubic-bezier(.12,.62,.2,1)`:`cubic-bezier(.15,.7,.2,1)`;i.style.transition=`transform ${n}ms ${u}`,i.style.transform=`translateY(${l}px)`,await G(n),i.style.transition=`transform 90ms ease-out`,i.style.transform=`translateY(${l+7}px)`,await G(90),i.style.transition=`transform 110ms ease-in`,i.style.transform=`translateY(${l}px)`,await G(110),S.stops[e]=t,k(e,t),x.reelStop()}function J(e,t){return s(a[e],t).includes(`F`)}async function Y(e){let t=document.querySelector(`#win`);if(e<=0){t.textContent=w(0);return}let n=Math.min(18,Math.max(6,Math.round(e)));for(let r=1;r<=n;r++)t.textContent=w(e*r/n),x.coin(),await G(40);t.textContent=w(e)}async function X(){if(S.spinning)return;x.unlock();let e=E();if(!S.inBonus&&S.credits<e){P(`Buy in to keep playing`),L(S.credits<=0);return}S.spinning=!0,S.lastWin=0,U(),S.inBonus||(S.credits-=e,S.session.spins+=1,S.session.wagered+=e),N(),T();let t=[f(),f(),f()],r=J(0,t[0])&&J(1,t[1]);x.startWhir(),x.button();let i=q(0,t[0],900,!1);await G(180);let a=q(1,t[1],1100,!1);await i,await a,r&&(document.querySelector(`#glass`).classList.add(`teasing`),document.querySelector(`#cabinet`).classList.add(`pulse`),D()[2].classList.add(`tease`),x.startTease()),await q(2,t[2],r?3400:1300,r),x.stopWhir();let o=r&&J(2,t[2]);r&&(x.stopTease(o),document.querySelector(`#glass`).classList.remove(`teasing`),document.querySelector(`#cabinet`).classList.remove(`pulse`),D()[2].classList.remove(`tease`));let s=S.inBonus,c=d(t,S.lines,s?n.multiplier:1);S.stops=t;let l=c.totalPay;S.credits+=l,S.session.won+=l,s&&(S.freeWin+=l),S.lastWin=l,l>S.session.biggest&&(S.session.biggest=l),W(c.lineWins),l>0&&x.win(l),await Y(l),c.bonus&&(s?(S.freeLeft+=n.retriggerSpins,x.bonus(),P(`Retrigger! +${n.retriggerSpins} free games`)):await Z()),s&&(--S.freeLeft,S.freeLeft<=0&&await Q()),S.spinning=!1,N(),T(),S.inBonus&&S.freeLeft>0&&(await G(450),X())}async function Z(){S.inBonus=!0,S.freeLeft=n.spins,S.freeWin=0,x.bonus(),N(),F(`
    <h2>Free Games</h2>
    <p>${n.spins} free games at ${S.lines} line${S.lines===1?``:`s`}, paying ${n.multiplier}x. Three stars can retrigger.</p>
    <button class="btn" id="startBonus" type="button">START</button>
  `),await new Promise(e=>{document.querySelector(`#startBonus`).addEventListener(`click`,()=>{I(),e()})})}async function Q(){let e=S.freeWin;e>S.session.biggest&&(S.session.biggest=e),S.inBonus=!1,S.freeLeft=0,x.bonus(),F(`
    <h2>Bonus Complete</h2>
    <p>Free games paid ${w(e)}.</p>
    <button class="btn" id="bonusDone" type="button">COLLECT</button>
  `),await new Promise(e=>{document.querySelector(`#bonusDone`).addEventListener(`click`,()=>{I(),e()})}),S.freeWin=0}(function(){try{let e=localStorage.getItem(b);if(!e)return;let t=JSON.parse(e);typeof t.credits==`number`&&(S.credits=t.credits),i.includes(t.lines)&&(S.lines=t.lines),typeof t.muted==`boolean`&&(S.muted=t.muted),t.session&&(S.session={...S.session,...t.session}),Array.isArray(t.stops)&&t.stops.length===3&&(S.stops=t.stops)}catch{}})(),x.setMuted(S.muted),C.innerHTML=`
    <div class="room">
      <div class="cabinet" id="cabinet">
        <div class="marquee">
          <img src="./assets/fetty-face.png" alt="Fetty" />
          <div>
            <h1>FETTY</h1>
            <p>OLD-SCHOOL $1 REELS</p>
          </div>
          <img src="./assets/fetty-portrait.jpg" alt="Fetty" />
        </div>
        <div class="glass" id="glass">
          <div class="reel-row" id="reels"></div>
          <div class="payline-layer" id="paylines"></div>
          <div class="chase" aria-hidden="true"></div>
        </div>
        <div class="meters">
          <div class="meter"><span>CREDITS</span><strong id="credits">$0.00</strong></div>
          <div class="meter"><span>BET</span><strong id="bet">$1.00</strong></div>
          <div class="meter"><span>WIN</span><strong id="win">$0.00</strong></div>
        </div>
        <div class="status-bar">
          <span id="linesLabel">1 LINE · $1</span>
          <span>$1 DENOM</span>
        </div>
        <div class="free-banner" id="freeBanner"></div>
        <div class="controls">
          <button class="btn btn-ghost" id="cashBtn" type="button">CASH OUT</button>
          <button class="btn btn-ghost" id="buyBtn" type="button">BUY-IN</button>
          <button class="btn btn-ghost" id="linesBtn" type="button">LINES</button>
          <button class="btn btn-ghost" id="payBtn" type="button">PAYTABLE</button>
          <button class="btn btn-spin" id="spinBtn" type="button">SPIN</button>
          <button class="btn btn-ghost" id="muteBtn" type="button">SOUND ON</button>
        </div>
        <div class="handle" id="handle" title="Pull to spin">
          <div class="shaft"></div>
          <div class="knob"></div>
        </div>
      </div>
    </div>
    <div class="modal-back" id="modal"></div>
    <div class="toast" id="toast"></div>
  `,function(){let e=document.querySelector(`#reels`);e.innerHTML=a.map((e,t)=>`<div class="reel" data-reel="${t}"><div class="reel-strip"></div></div>`).join(``)}(),function(){document.querySelector(`#spinBtn`).addEventListener(`click`,()=>X()),document.querySelector(`#buyBtn`).addEventListener(`click`,()=>L(!1)),document.querySelector(`#linesBtn`).addEventListener(`click`,z),document.querySelector(`#payBtn`).addEventListener(`click`,V),document.querySelector(`#cashBtn`).addEventListener(`click`,H),document.querySelector(`#muteBtn`).addEventListener(`click`,()=>{x.unlock(),S.muted=!S.muted,x.setMuted(S.muted),T(),N()}),document.querySelector(`#modal`).addEventListener(`click`,e=>{e.target.id===`modal`&&S.credits>0&&!S.inBonus&&I()}),window.addEventListener(`keydown`,e=>{e.code===`Space`&&!e.repeat&&(e.preventDefault(),X())}),window.addEventListener(`resize`,()=>{S.spinning||A()});let e=document.querySelector(`#handle`),t=0,n=()=>{e.classList.add(`pulled`),x.unlock(),X(),setTimeout(()=>e.classList.remove(`pulled`),280)};e.addEventListener(`pointerdown`,n=>{t=n.clientY,e.setPointerCapture(n.pointerId)}),e.addEventListener(`pointerup`,e=>{e.clientY-t>18&&n()})}(),N(),A(),S.credits<=0&&L(!0);
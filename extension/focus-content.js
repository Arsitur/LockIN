"use strict";(()=>{function J(t={},y=!0){let m=/^#[\da-f]{6}$/i.test(t.accent||"")?t.accent:"#d8edab",p=m.slice(1).match(/../g).map(h=>{let w=parseInt(h,16)/255;return w<=.04045?w/12.92:((w+.055)/1.055)**2.4}),c=p[0]*.2126+p[1]*.7152+p[2]*.0722>.32?"#162012":"#ffffff";return{accent:m,contrast:c,light:t.theme==="light"||t.theme==="system"&&!y}}function Q(t){return t.hostname==="youtube.com"||t.hostname.endsWith(".youtube.com")?t.pathname==="/watch"?"/watch?v="+(t.searchParams.get("v")||""):t.pathname==="/results"?"/results?search_query="+(t.searchParams.get("search_query")||""):t.pathname:t.pathname+t.search}var D={reddit:{root:'shreddit-feed, [data-testid="post-container"]:not(article) > main, main, #siteTable',items:'shreddit-post, shreddit-ad-post, shreddit-ad, [data-testid="post-container"], [data-testid="ad-post"], .Post, .thing.link, .promotedlink'},x:{root:'[data-testid="primaryColumn"], main',items:'[data-testid="cellInnerDiv"]:has(article, [data-testid="tweet"], [data-testid*="placement"]), article[data-testid="tweet"]'},youtube:{root:t=>t==="/watch"?"#related":t==="/results"?"ytd-search":"ytd-browse, ytm-browse",items:"ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, ytd-playlist-renderer, ytd-promoted-sparkles-web-renderer, ytd-ad-slot-renderer, yt-lockup-view-model, ytm-video-with-context-renderer, ytm-compact-video-renderer"},instagram:{root:"main",items:"article"}};function X(t){let y=m=>t===m||t.endsWith("."+m);return y("reddit.com")?D.reddit:y("x.com")||y("twitter.com")?D.x:y("youtube.com")?D.youtube:y("instagram.com")?D.instagram:null}var re='a[href*="/comments/"], a[href*="/status/"], a[href*="/watch?v="], a[href*="/shorts/"], a[href*="/p/"], a[href*="/reel/"]',G="data-lockin-feed-hidden";function Z(t,y){let m,p,c,h,w,A,q,S=new Set,v=new Map;function z(){clearTimeout(h),h=void 0,m?.disconnect(),m=void 0,c?.remove(),c=void 0;for(let d of S)d.removeAttribute(G);S.clear(),v.clear(),p=void 0,w=void 0}function i(d){let g=d.querySelector(re),a=d.getAttribute("post-id")||d.getAttribute("thingid")||g&&(g.pathname==="/watch"?new URL(g.href).searchParams.get("v"):g.pathname)||d;return v.has(a)||v.set(a,v.size),v.get(a)}function u(){h=void 0;let d=typeof t.root=="function"?t.root(location.pathname):t.root,a=[...document.querySelectorAll(d)].find(n=>n.getClientRects().length&&n.querySelector(t.items));if(!a)return;p=a;let P=[...p.querySelectorAll(t.items)].filter(n=>!p.contains(n.parentElement?.closest(t.items))),l=P.findIndex(n=>i(n)>=A),s=l>=0?P[l]:v.size>=A?P.at(-1):null,x=new Set;if(s){l>=0&&x.add(s);for(let n=s;n&&n!==p;n=n.parentElement)for(let L=n.nextElementSibling;L;L=L.nextElementSibling)L!==c&&x.add(L);c||=y("Load more",()=>{A+=q,u()}),c.setAttribute("data-lockin-feed-button",""),l>=0&&s.previousSibling!==c&&s.before(c),l<0&&s.nextSibling!==c&&s.after(c)}else c?.remove();for(let n of S)x.has(n)||(n.removeAttribute(G),S.delete(n));for(let n of x)S.has(n)||(n.setAttribute(G,""),S.add(n))}return(d,g)=>{if(!t||!d||!document.body){m&&z();return}m&&w===g&&q===d.batch||(z(),w=g,q=A=d.batch,m=new MutationObserver(()=>{h||(h=setTimeout(u,25))}),m.observe(document.body,{subtree:!0,childList:!0}),u())}}var ee=`:host {
  font:
    14px/1.45 system-ui,
    sans-serif;
  color: var(--lockin-tool-text);
  color-scheme: dark;
  --lockin-tool-text: #e7eae5;
  --lockin-tool-muted: #b4bdb1;
  --lockin-tool-panel: #242a25;
  --lockin-tool-input: #1a1e1b;
  --lockin-tool-border: #505a51;
  --lockin-tool-veil: #151915f0;
}
:host([data-lockin-theme='light']) {
  color-scheme: light;
  --lockin-tool-text: #20261f;
  --lockin-tool-muted: #52604f;
  --lockin-tool-panel: #f7f9f7;
  --lockin-tool-input: #fff;
  --lockin-tool-border: #c8d1c7;
  --lockin-tool-veil: #e9eee9f5;
}
[hidden] {
  display: none !important;
}
.veil {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  background: var(--lockin-tool-veil);
  pointer-events: auto;
}
.card,
.timer {
  border: 1px solid var(--lockin-tool-border);
  background: var(--lockin-tool-panel);
  border-radius: 14px;
  box-shadow: 0 8px 30px #0003;
}
.card {
  padding: 20px;
  max-width: 360px;
}
.corner {
  position: absolute;
  bottom: 18px;
  right: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.timer {
  padding: 7px 12px;
  font-variant-numeric: tabular-nums;
  border-radius: 9px;
  border-inline-start: 3px solid var(--lockin-tool-accent);
}
.restore {
  pointer-events: auto;
}
h2 {
  margin: 4px 0 10px;
  font-size: 21px;
}
p {
  margin: 0 0 12px;
}
small {
  color: var(--lockin-tool-muted);
}
button,
input {
  font: inherit;
  border: 1px solid var(--lockin-tool-border);
  border-radius: 7px;
  padding: 8px 12px;
}
button {
  background: var(--lockin-tool-accent);
  color: var(--lockin-tool-ink);
  cursor: pointer;
  margin: 4px;
}
input {
  background: var(--lockin-tool-input);
  color: var(--lockin-tool-text);
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
}
:focus-visible {
  outline: 2px solid var(--lockin-tool-text);
  outline-offset: 2px;
}
`;(()=>{let t=globalThis.browser||globalThis.chrome;if(globalThis.lockinFocusTools)return;globalThis.lockinFocusTools=!0;let y=Array.from(crypto.getRandomValues(new Uint32Array(4)),e=>e.toString(16)).join("-"),m=6e4,p=matchMedia("(prefers-color-scheme: dark)"),c="session-expiry",h="rabbit-hole-breaker",w="attention-fade",A="time-reality-check",q="infinite-scroll-killer",S="search-only",v=/(^|\.)youtube\.com$/.test(location.hostname),z=/(^|\.)reddit\.com$/.test(location.hostname),i=new Map,u={},d="",g="",a,P,l,s,x,n,L,F=!1,_=!1,O,Y=0,W=0,j={};function $(){let e=document.documentElement;if(!e)return;if(e.toggleAttribute("data-lockin-tools",i.size>0),!i.size){e.style.removeProperty("--lockin-tool-accent"),e.style.removeProperty("--lockin-tool-ink");return}let{accent:r,contrast:o,light:k}=J(j,p.matches);e.style.setProperty("--lockin-tool-accent",r),e.style.setProperty("--lockin-tool-ink",o),a&&(a.setAttribute("data-lockin-theme",k?"light":"dark"),a.style.setProperty("--lockin-tool-accent",r),a.style.setProperty("--lockin-tool-ink",o))}function C(e,r){let o=document.createElement("button");return o.type="button",o.textContent=e,o.addEventListener("click",r),o}function H(){if(a?.isConnected)return;a=document.createElement("div"),a.style.cssText="position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important;display:block!important",P=a.attachShadow({mode:"closed"});let e=new CSSStyleSheet;e.replaceSync(ee),P.adoptedStyleSheets=[e],l=document.createElement("div"),l.className="veil",l.hidden=!0;let r=document.createElement("div");r.className="corner",x=C("Restore color",()=>{f("restore")}),x.className="restore",x.hidden=!0,s=document.createElement("div"),s.className="timer",s.setAttribute("role","timer"),s.setAttribute("aria-label","LockIN active time on "+location.hostname),s.hidden=!0,r.append(x,s),P.append(l,r),document.documentElement.append(a),$()}function K(e){n&&(!e||n!==document.body)&&(n.inert=L,n=null),e&&document.body&&!n&&(n=document.body,L=n.inert,n.inert=!0)}let U=()=>location.replace("about:blank");function te(e,r){if(!e){l&&(l.hidden=!0),K(!1),d="";return}if(H(),K(!0),e!==d||l.hidden){d=e,l.hidden=!1;let o=document.createElement("div");o.className="card",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","LockIN focus tools");let k=document.createElement("small");k.textContent="LockIN";let b=document.createElement("h2"),E=document.createElement("p");if(o.append(k,b,E),e==="delay")b.textContent="Take a moment",o.append(C("Leave",U));else if(e===c)b.textContent="Your session has ended",E.textContent="Choose whether you want to spend more time here.",o.append(C("Leave",U),C("Extend "+i.get(c).extend+" min",()=>f("extend")));else if(e===h)b.textContent="Still looking for the same thing?",E.textContent="You've opened "+u.pages+" pages on this site.",o.append(C("Leave",U),C("Continue",()=>f("continue")));else{b.textContent="Search "+(v?"YouTube":"Reddit"),E.textContent="Search-Only Mode is active.";let I=document.createElement("form"),M=document.createElement("input");M.type="search",M.required=!0,M.setAttribute("aria-label","Search query");let T=document.createElement("button");T.textContent="Search",I.append(M,T),I.addEventListener("submit",N=>{N.preventDefault();let R=M.value.trim();R&&location.assign((v?"/results?search_query=":"/search/?q=")+encodeURIComponent(R))}),o.append(I,C("Leave",U))}l.replaceChildren(o),(o.querySelector("input")||o.querySelector("button"))?.focus({preventScroll:!0})}e==="delay"&&(l.querySelector("p").textContent="Opening in "+r+(r===1?" second.":" seconds."))}let oe=Z(X(location.hostname),C);function ne(e,r){let o=document.documentElement;e?o.setAttribute("data-lockin-search",v?"youtube":"reddit"):o.removeAttribute("data-lockin-search"),o.toggleAttribute("data-lockin-fade",r>0),r>0?o.style.setProperty("--lockin-fade",r):o.style.removeProperty("--lockin-fade")}function B(){if(!document.documentElement)return;let e=Date.now(),r=i.has(S)&&(v||z),o=r&&(location.pathname==="/"||z&&/^\/r\/(popular|all)\/?$/.test(location.pathname)),k=Math.ceil((u.waitUntil-e)/1e3),b=k>0&&(i.has("distraction-delay")||i.has("progressive-friction"))?"delay":i.has(c)&&u.active>=u.expireAt?c:i.has(h)&&u.pages>=i.get(h).pages?h:o?S:"";oe(i.get(q),Q(new URL(location.href))),g=location.href;let E=i.get(w),I=Math.max(0,(u.active-u.fadeFrom)/(E?.minutes*m)),M=E&&e>=(u.restoreUntil||0)?Math.min(5,Math.floor((I||0)*5)):0,T=E?M/5*E.strength/100:0;if($(),ne(r,T),te(b,k),(T>0||i.has(A))&&H(),x&&(x.hidden=T<=0),s&&(s.hidden=!i.has(A),!s.hidden)){let N=Math.floor(Math.max(0,u.domainActive||0)/1e3),R=Math.floor(N/3600),V=Math.floor(N/60)%60;s.textContent=(R?R+":"+String(V).padStart(2,"0"):V)+":"+String(N%60).padStart(2,"0")}i.size||(a?.remove(),a=null)}async function f(e){if(e&&(O=e),F){_=!0;return}F=!0,Y=Date.now();try{let r=!document.hidden&&document.hasFocus(),o=O;O=void 0;let k=!i.size&&!o,b=await t.runtime.sendMessage(k?{type:"focus_config",href:location.href}:{type:"focus_activity",document:y,href:location.href,active:r&&!d,foreground:r,action:o});b?.theme&&(j=b.theme),i=new Map(b?.options||[]),u=b?.state||(i.size?u:{}),k&&i.size&&(_=!0),B()}catch{i.clear(),B()}finally{F=!1,_&&(_=!1,f())}}t.runtime.onMessage.addListener((e,r,o)=>{e.type==="focus_navigation"&&f(),e.type==="focus_ping"&&o({ready:!0,version:t.runtime.getManifest().version})}),document.addEventListener("visibilitychange",()=>{f()}),window.addEventListener("pageshow",()=>{f()});let ie=()=>{!document.hidden&&Date.now()-Y>700&&f()};window.addEventListener("popstate",()=>{f()}),document.addEventListener("yt-navigate-finish",()=>{f()}),window.addEventListener("focus",()=>{f()}),window.addEventListener("blur",()=>{f()}),p.addEventListener("change",$),t.storage.onChanged.addListener((e,r)=>{r==="local"&&e.snapshot&&ie()}),setInterval(()=>{let e=Date.now();!document.hidden&&(location.href!==g||e-Y>(i.has(A)?850:i.size?1900:1e4))&&f(),i.size&&e-W>950&&(W=e,B())},1e3),f()})();})();

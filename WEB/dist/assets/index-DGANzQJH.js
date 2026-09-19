var fo=Object.defineProperty;var po=(i,t,e)=>t in i?fo(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var P=(i,t,e)=>po(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const pn="nidp-theme";function go(){const i=localStorage.getItem(pn);if(i)pe(i);else{const t=window.matchMedia("(prefers-color-scheme: dark)").matches;pe("dark")}}function pe(i){document.documentElement.setAttribute("data-theme",i),localStorage.setItem(pn,i)}function We(){return document.documentElement.getAttribute("data-theme")||"dark"}function mo(){const i=We();return pe(i==="dark"?"light":"dark"),We()}const It=new Map,ie={isAuthenticated:!1,currentUser:null,sidebarCollapsed:!1,sidebarMobileOpen:!1,currentRoute:"#/login",notifications:[{id:1,type:"critical",text:"AG2FW CPU utilization exceeded 85%",time:"2 min ago",read:!1},{id:2,type:"warning",text:"AG1FW interface port3 experiencing packet loss",time:"15 min ago",read:!1},{id:3,type:"info",text:"VPN tunnel Siege-AG2 recovered",time:"32 min ago",read:!0},{id:4,type:"warning",text:"OSPF neighbor state change detected",time:"1h ago",read:!0},{id:5,type:"info",text:"Daily network report generated",time:"3h ago",read:!0}],searchOpen:!1,notificationPanelOpen:!1};function _t(){return ie}function bt(i){Object.assign(ie,i),It.forEach((t,e)=>{e in i&&t.forEach(s=>s(ie[e],ie))}),It.has("*")&&It.get("*").forEach(t=>t(ie))}function le(i,t){return It.has(i)||It.set(i,new Set),It.get(i).add(t),()=>It.get(i).delete(t)}function vo(i){bt({isAuthenticated:!0,currentUser:i})}function bo(){bt({isAuthenticated:!1,currentUser:null})}const je={};let Nt=null;function ht(i,t){je[i]=t}function et(i){window.location.hash=i}function gn(){window.addEventListener("hashchange",ri),window.addEventListener("load",ri),window.location.hash||(window.location.hash="#/login"),ri()}function ri(){const i=window.location.hash||"#/login",t=_t();if(!t.isAuthenticated&&i!=="#/login"){window.location.hash="#/login";return}if(t.isAuthenticated&&i==="#/login"){window.location.hash="#/cockpit";return}bt({currentRoute:i});const e=je[i];if(!e){t.isAuthenticated?window.location.hash="#/cockpit":window.location.hash="#/login";return}Nt&&typeof Nt=="function"&&(Nt(),Nt=null),document.getElementById("page-content");const s=document.getElementById("app");if(i==="#/login"){s.innerHTML="";const n=e(s);typeof n=="function"&&(Nt=n)}else{if(!document.getElementById("page-content")){const{renderLayout:o}=je.__layout__||{};o&&o(s)}const n=document.getElementById("page-content");n&&(n.classList.add("page-exit"),setTimeout(()=>{n.classList.remove("page-exit"),n.innerHTML="";const o=e(n);typeof o=="function"&&(Nt=o),n.classList.add("page-enter"),setTimeout(()=>n.classList.remove("page-enter"),400)},150))}}function yo(i){je.__layout__={renderLayout:i}}const _={gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',brain:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>',barChart:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>',network:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',monitor:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',radar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/></svg>',fileText:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',settings:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',search:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',bell:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',sun:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',moon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',panelLeft:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',chevronDown:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',chevronRight:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',x:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',menu:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',maximize:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',refresh:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',download:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',externalLink:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',activity:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>',shield:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',cpu:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',server:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',lock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',mail:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',globe:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',wifi:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/></svg>',zap:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',alertTriangle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',checkCircle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',trendUp:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',trendDown:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',arrowRight:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',arrowDown:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',newspaper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',cloud:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',layers:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',target:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',link2:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg>',hardDrive:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg>',logOut:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',circleDot:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/></svg>'};function xo(){const i=document.createElement("aside");i.className="sidebar",i.id="app-sidebar";const t=[{title:"Executive",items:[{label:"Executive Cockpit",route:"#/cockpit",icon:_.gauge},{label:"Decision Center",route:"#/decision",icon:_.brain}]},{title:"Operations",items:[{label:"Analytics Lab",route:"#/analytics",icon:_.barChart},{label:"Live Network",route:"#/network",icon:_.network},{label:"Command Center",route:"#/command",icon:_.monitor}]},{title:"Intelligence",items:[{label:"Global Radar",route:"#/radar",icon:_.radar},{label:"Executive Reports",route:"#/reports",icon:_.fileText}]},{title:"System",items:[{label:"My Profile",route:"#/profile",icon:_.user},{label:"Settings",route:"#/settings",icon:_.settings}]}];function e(){const s=_t(),n=s.sidebarCollapsed,o=s.currentRoute;n?i.classList.add("collapsed"):i.classList.remove("collapsed"),i.innerHTML=`
      <div class="sidebar-header">
        <div class="sidebar-logo">
          <img src="/logo.png" alt="Attijari Logo" style="width: 24px; height: 24px; object-fit: contain; border-radius: 4px;" onerror="this.outerHTML='${_.shield.replace(/"/g,"'")}'" />
        </div>
        <div class="sidebar-brand">
          <span class="sidebar-brand-name">ATTIJARI PORTAL</span>
          <span class="sidebar-brand-sub">Network Intelligence</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${t.map(a=>`
          <div class="sidebar-section">
            <div class="sidebar-section-title">${a.title}</div>
            ${a.items.map(l=>`
                <div class="sidebar-nav-item ${o===l.route?"active":""}" data-route="${l.route}" title="${l.label}">
                  <span class="sidebar-nav-icon">${l.icon}</span>
                  <span class="sidebar-nav-label">${l.label}</span>
                </div>
              `).join("")}
          </div>
        `).join("")}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-collapse-btn" id="sidebar-toggle-btn" title="Toggle sidebar">
          <span style="display: flex; align-items: center; justify-content: center;">
            ${_.panelLeft}
          </span>
          <span class="sidebar-collapse-label">Collapse Menu</span>
        </div>
      </div>
    `,i.querySelectorAll(".sidebar-nav-item").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.route;s.sidebarMobileOpen&&bt({sidebarMobileOpen:!1}),et(l)})});const r=i.querySelector("#sidebar-toggle-btn");r&&r.addEventListener("click",()=>{const a=!_t().sidebarCollapsed;bt({sidebarCollapsed:a});const l=document.querySelector(".app-layout");l&&(a?l.classList.add("sidebar-collapsed"):l.classList.remove("sidebar-collapsed")),e()})}return le("currentRoute",()=>e()),le("sidebarCollapsed",()=>e()),e(),i}function mn(i){return new Date(i).toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}function wo(i){return new Date(i).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}function ko(i){const t=Math.floor(i/86400),e=Math.floor(i%86400/3600),s=Math.floor(i%3600/60);return t>0?`${t}d ${e}h ${s}m`:e>0?`${e}h ${s}m`:`${s}m`}function _o(){const i=new Date().getHours();return i<12?"Good morning":i<18?"Good afternoon":"Good evening"}function So(i){const t=new Date,e=new Date(i),s=Math.floor((t-e)/1e3);return s<60?"Just now":s<3600?`${Math.floor(s/60)} min ago`:s<86400?`${Math.floor(s/3600)}h ago`:`${Math.floor(s/86400)}d ago`}function qi(){let i=document.getElementById("app-search-overlay");i||(i=document.createElement("div"),i.id="app-search-overlay",i.className="search-overlay",document.body.appendChild(i));const t=[{title:"Executive Cockpit",category:"Navigation",route:"#/cockpit",icon:_.gauge,desc:"Executive dashboard, network pulse and alerts"},{title:"Decision Center",category:"Intelligence",route:"#/decision",icon:_.brain,desc:"Root-cause signals, impact analysis and actions"},{title:"Analytics Lab",category:"Analytics",route:"#/analytics",icon:_.barChart,desc:"Power BI embedded reports and interactive telemetry"},{title:"Live Network Topology",category:"Operations",route:"#/network",icon:_.network,desc:"Interactive GNS3 FortiGate cluster map and links"},{title:"Command Center",category:"Operations",route:"#/command",icon:_.monitor,desc:"Full interface telemetry, VPN status & event timeline"},{title:"Global Radar",category:"Intelligence",route:"#/radar",icon:_.radar,desc:"Curated cybersecurity and financial tech news"},{title:"Executive Reports",category:"Reporting",route:"#/reports",icon:_.fileText,desc:"Periodic audits, compliance summaries and PDF exports"},{title:"SiegeFW (Hub Gateway)",category:"Device",route:"#/network",icon:_.server,desc:"IP: 192.168.245.1 • FortiOS 7.4.3 • CPU: 42%"},{title:"AG1FW (Branch 1)",category:"Device",route:"#/network",icon:_.server,desc:"IP: 192.168.245.2 • FortiOS 7.4.3 • CPU: 58%"},{title:"AG2FW (Branch 2)",category:"Device",route:"#/network",icon:_.server,desc:"IP: 192.168.245.3 • FortiOS 7.4.3 • CPU: 88% (High)"},{title:"VPN Tunnel Siege-AG1",category:"VPN",route:"#/command",icon:_.lock,desc:"Status: Up • Latency: 12ms • Loss: 0%"},{title:"VPN Tunnel Siege-AG2",category:"VPN",route:"#/command",icon:_.lock,desc:"Status: Up • Latency: 45ms • Loss: 0.8%"},{title:"Profile Settings",category:"Account",route:"#/profile",icon:_.user,desc:"User preferences, department and role focus"},{title:"System Settings",category:"Configuration",route:"#/settings",icon:_.settings,desc:"Theme, notification triggers and portal appearance"}];i.innerHTML=`
    <div class="search-container">
      <div class="search-input-wrapper">
        ${_.search}
        <input type="text" id="global-search-input" placeholder="Type a command, page, device, or metric..." autofocus />
        <button class="btn btn-ghost btn-icon btn-sm" id="search-close-btn" style="color: var(--color-text-muted);">
          ${_.x}
        </button>
      </div>
      <div class="search-results" id="search-results-list"></div>
      <div style="padding: var(--space-3) var(--space-5); border-top: 1px solid var(--color-border); font-size: 11px; color: var(--color-text-muted); display: flex; justify-content: space-between;">
        <span>Navigation: <kbd style="background: var(--color-bg-secondary); padding: 1px 5px; border-radius: 3px; border: 1px solid var(--color-border);">ESC</kbd> to close</span>
        <span>Attijari Network Intelligence</span>
      </div>
    </div>
  `;const e=i.querySelector("#global-search-input"),s=i.querySelector("#search-results-list"),n=i.querySelector("#search-close-btn");function o(l=""){const c=l.toLowerCase().trim(),d=c===""?t.slice(0,7):t.filter(h=>h.title.toLowerCase().includes(c)||h.desc.toLowerCase().includes(c)||h.category.toLowerCase().includes(c));if(d.length===0){s.innerHTML=`
        <div style="padding: var(--space-6); text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm);">
          No results found for "${l}"
        </div>
      `;return}s.innerHTML=d.map((h,u)=>`
      <div class="search-result-item" data-route="${h.route}" tabindex="0">
        <div class="search-result-icon">
          ${h.icon}
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-weight: 600; font-size: var(--font-size-sm); color: var(--color-text-primary);">${h.title}</span>
            <span style="font-size: 10px; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: var(--color-bg-tertiary); color: var(--color-text-muted);">${h.category}</span>
          </div>
          <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${h.desc}</div>
        </div>
      </div>
    `).join(""),s.querySelectorAll(".search-result-item").forEach(h=>{h.addEventListener("click",()=>{r(),et(h.dataset.route)})})}function r(){i.classList.remove("active"),document.removeEventListener("keydown",a)}function a(l){l.key==="Escape"&&r()}n.addEventListener("click",r),i.addEventListener("click",l=>{l.target===i&&r()}),document.addEventListener("keydown",a),e.addEventListener("input",l=>{o(l.target.value)}),requestAnimationFrame(()=>{i.classList.add("active"),e.focus(),o("")})}function Mo(){const i=document.createElement("div");i.className="notification-panel",i.id="topbar-notification-panel";function t(){const s=_t().notifications||[],n=s.filter(r=>!r.read).length;i.innerHTML=`
      <div class="notification-panel-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 600; font-size: var(--font-size-sm);">Notifications</span>
          ${n>0?`<span class="badge badge-critical" style="font-size: 10px; padding: 1px 6px;">${n} new</span>`:""}
        </div>
        ${n>0?'<button class="btn btn-ghost btn-sm mark-read-btn" style="padding: 2px 6px; font-size: 11px;">Mark read</button>':""}
      </div>
      <div class="notification-list">
        ${s.length===0?`
          <div style="padding: var(--space-6); text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm);">
            No new notifications
          </div>
        `:s.map(r=>`
          <div class="notification-item ${r.read?"read":"unread"}" data-id="${r.id}" style="${r.read?"opacity: 0.6;":""}">
            <span class="notification-dot status-dot ${r.type}"></span>
            <div class="notification-content">
              <div class="notification-text" style="${r.read?"":"font-weight: 500;"}">${r.text}</div>
              <div class="notification-time">${r.time}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;const o=i.querySelector(".mark-read-btn");o&&o.addEventListener("click",r=>{r.stopPropagation();const a=s.map(l=>({...l,read:!0}));bt({notifications:a}),t()}),i.querySelectorAll(".notification-item").forEach(r=>{r.addEventListener("click",()=>{const a=Number(r.dataset.id),l=s.map(c=>c.id===a?{...c,read:!0}:c);bt({notifications:l}),t()})})}return t(),{element:i,update:t}}function Co(){const i=document.createElement("header");i.className="topbar",i.id="app-topbar";const t={"#/cockpit":{title:"Executive Cockpit",crumb:"Attijari Hub / Cockpit"},"#/decision":{title:"Decision Center",crumb:"Intelligence / Signals & Mitigations"},"#/analytics":{title:"Analytics Lab",crumb:"Business Intelligence / Power BI"},"#/network":{title:"Live Network Topology",crumb:"GNS3 Cluster / Infrastructure"},"#/command":{title:"Command Center",crumb:"Operations / Telemetry & Interfaces"},"#/radar":{title:"Global Radar",crumb:"Intelligence / Cybersecurity & News"},"#/reports":{title:"Executive Reports",crumb:"Governance / Periodic Audits"},"#/profile":{title:"User Profile",crumb:"Account / Preferences"},"#/settings":{title:"Portal Settings",crumb:"System / Configuration"}};let e=null;function s(){const n=_t(),o=n.currentRoute||"#/cockpit",r=t[o]||{title:"Network Operations",crumb:"Attijari Hub"},a=n.currentUser||{name:"Koussay Faidi",role:"Network Manager"},l=(n.notifications||[]).filter(p=>!p.read).length,c=We(),d=mn(new Date);i.innerHTML=`
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="topbar-mobile-menu-btn" title="Open navigation">
          ${_.menu}
        </button>
        <div>
          <div class="topbar-title">${r.title}</div>
          <div class="topbar-breadcrumb">${r.crumb}</div>
        </div>
      </div>

      <div class="topbar-right">
        <div class="topbar-date">${d}</div>

        <!-- Quick Search -->
        <button class="topbar-btn" id="topbar-search-btn" title="Quick Search (Ctrl+K)">
          ${_.search}
        </button>

        <!-- Theme Toggle -->
        <button class="topbar-btn" id="topbar-theme-btn" title="Switch Theme">
          ${c==="dark"?_.sun:_.moon}
        </button>

        <!-- Notifications with Dropdown -->
        <div style="position: relative;">
          <button class="topbar-btn" id="topbar-bell-btn" title="Notifications">
            ${_.bell}
            ${l>0?'<span class="topbar-badge"></span>':""}
          </button>
          <div id="topbar-notification-anchor"></div>
        </div>

        <!-- User Profile Dropdown / Quick Switch -->
        <div class="topbar-user" id="topbar-user-trigger" title="User menu">
          <div class="topbar-avatar">
            ${a.name.split(" ").map(p=>p[0]).join("").slice(0,2).toUpperCase()}
          </div>
          <div class="topbar-user-info">
            <span class="topbar-user-name">${a.name}</span>
            <span class="topbar-user-role">${a.role}</span>
          </div>
          <span style="color: var(--color-text-muted);">${_.chevronDown}</span>
        </div>
      </div>
    `;const h=i.querySelector("#topbar-notification-anchor");e=Mo(),h.appendChild(e.element),i.querySelector("#topbar-bell-btn").addEventListener("click",p=>{p.stopPropagation(),e.element.classList.toggle("active")}),document.addEventListener("click",p=>{i.contains(p.target)||e.element.classList.remove("active")}),i.querySelector("#topbar-search-btn").addEventListener("click",()=>{qi()}),i.querySelector("#topbar-theme-btn").addEventListener("click",()=>{mo(),s()});const f=i.querySelector("#topbar-mobile-menu-btn");f&&f.addEventListener("click",()=>{const p=document.getElementById("app-sidebar");p&&p.classList.toggle("mobile-open")}),i.querySelector("#topbar-user-trigger").addEventListener("click",()=>{et("#/profile")})}return window.addEventListener("keydown",n=>{(n.ctrlKey||n.metaKey)&&n.key==="k"&&(n.preventDefault(),qi())}),le("currentRoute",()=>s()),le("currentUser",()=>s()),le("notifications",()=>{e&&e.update()}),s(),i}function To(i){i.innerHTML=`
    <div class="app-layout" id="app-shell">
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
      <div class="main-area">
        <main class="content" id="page-content"></main>
      </div>
    </div>
  `;const t=i.querySelector("#app-shell"),e=i.querySelector(".main-area"),s=i.querySelector("#sidebar-overlay"),n=xo();t.insertBefore(n,e);const o=Co(),r=i.querySelector("#page-content");return e.insertBefore(o,r),s.addEventListener("click",()=>{n.classList.remove("mobile-open"),bt({sidebarMobileOpen:!1})}),t}const gt=[{id:1,name:"Koussay Faidi",email:"k.faidi@attijari.com",role:"network_manager",roleLabel:"Network Manager",department:"Network Operations",avatar:"KF",initials:"KF"},{id:2,name:"Ahmed Ben Salem",email:"a.bensalem@attijari.com",role:"security_manager",roleLabel:"Security Manager",department:"Information Security",avatar:"AB",initials:"AB"},{id:3,name:"Sana Trabelsi",email:"s.trabelsi@attijari.com",role:"infra_manager",roleLabel:"Infrastructure Manager",department:"Infrastructure & Systems",avatar:"ST",initials:"ST"},{id:4,name:"Mohamed Cherif",email:"m.cherif@attijari.com",role:"executive",roleLabel:"Executive",department:"Executive Management",avatar:"MC",initials:"MC"}];function Ao(i){let t=null;i.innerHTML=`
    <div class="login-page">
      <div class="login-bg-canvas">
        <canvas id="login-particles"></canvas>
      </div>

      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="login-logo">
              <img src="/logo.png" alt="Logo" style="width: 36px; height: 36px; object-fit: contain; border-radius: 6px;" onerror="this.outerHTML='${_.shield.replace(/"/g,"'")}'" />
            </div>
            <h1 class="login-title" style="font-size: 22px;">Network Intelligence</h1>
            <p class="login-subtitle">Attijari Bank • Supervision & Decision Portal</p>
          </div>

          <form class="login-form" id="login-form">
            <div class="login-input-group">
              <label for="login-email">Enterprise Email</label>
              <div class="login-input-wrapper">
                ${_.mail}
                <input type="email" id="login-email" value="${gt[0].email}" required placeholder="user@attijari.tn" />
              </div>
            </div>

            <div class="login-input-group">
              <label for="login-password">Password</label>
              <div class="login-input-wrapper">
                ${_.lock}
                <input type="password" id="login-password" value="demo2026" required placeholder="••••••••" />
              </div>
            </div>

            <div class="login-options">
              <label class="login-remember">
                <input type="checkbox" checked />
                <span>Keep session active</span>
              </label>
              <span class="login-forgot">Forgot credentials?</span>
            </div>

            <button type="submit" class="login-btn" id="login-submit-btn">
              <span class="btn-text">Authenticate & Access Hub</span>
            </button>

            <div class="login-role-select">
              <div class="login-role-label">Or quickly switch demo persona:</div>
              <div class="login-roles" id="demo-roles-container">
                ${gt.map(c=>`
                  <button type="button" class="login-role-option ${c.id===gt[0].id?"active":""}" data-user-id="${c.id}">
                    <div style="font-weight: 600; font-size: 12px;">${c.role}</div>
                    <div style="font-size: 11px; opacity: 0.7;">${c.name}</div>
                  </button>
                `).join("")}
              </div>
            </div>
          </form>

          <div class="login-footer">
            Attijari Stage 2026 • GNS3 FortiGate Infrastructure Simulated Hub
          </div>
        </div>
      </div>
    </div>
  `;const e=i.querySelector("#login-particles");if(e){let p=function(){c.clearRect(0,0,d,h);for(let g=0;g<m.length;g++)for(let v=g+1;v<m.length;v++){const w=m[g].x-m[v].x,S=m[g].y-m[v].y,k=Math.sqrt(w*w+S*S);if(k<140){const y=(1-k/140)*.25;c.beginPath(),c.moveTo(m[g].x,m[g].y),c.lineTo(m[v].x,m[v].y),c.strokeStyle=`rgba(59, 130, 246, ${y})`,c.lineWidth=1,c.stroke()}}m.forEach(g=>{g.x+=g.vx,g.y+=g.vy,(g.x<0||g.x>d)&&(g.vx*=-1),(g.y<0||g.y>h)&&(g.vy*=-1),c.beginPath(),c.arc(g.x,g.y,g.radius,0,Math.PI*2),c.fillStyle=g.color,c.shadowBlur=8,c.shadowColor=g.color,c.fill(),c.shadowBlur=0}),t=requestAnimationFrame(p)};var l=p;const c=e.getContext("2d");let d=e.width=window.innerWidth,h=e.height=window.innerHeight;const u=()=>{d=e.width=window.innerWidth,h=e.height=window.innerHeight};window.addEventListener("resize",u);const f=Math.min(Math.floor(d*h/16e3),70),m=[];for(let g=0;g<f;g++)m.push({x:Math.random()*d,y:Math.random()*h,vx:(Math.random()-.5)*.7,vy:(Math.random()-.5)*.7,radius:Math.random()*2+1.5,color:g%4===0?"#3b82f6":g%6===0?"#06b6d4":"#64748b"});p()}let s=gt[0];const n=i.querySelectorAll(".login-role-option"),o=i.querySelector("#login-email");n.forEach(c=>{c.addEventListener("click",()=>{const d=Number(c.dataset.userId);s=gt.find(h=>h.id===d)||gt[0],o.value=s.email,n.forEach(h=>h.classList.remove("active")),c.classList.add("active")})});const r=i.querySelector("#login-form"),a=i.querySelector("#login-submit-btn");return r.addEventListener("submit",c=>{c.preventDefault(),a.classList.add("loading"),a.innerHTML="<span>Authenticating Session...</span>",setTimeout(()=>{vo(s),et("#/cockpit")},450)}),()=>{t&&cancelAnimationFrame(t)}}const Yi={NETWORK_MANAGER:{id:"network_manager",label:"Network Manager",kpiPriority:["networkHealth","availability","vpnTunnels","ospfNeighbors","performance","activeDevices","criticalAlerts","security"],newsPriority:["Network","Infrastructure","Technology","Telecom","Cloud","Cybersecurity","AI"],alertFocus:["network","interface","vpn","ospf"],dashboardFocus:"network",description:"Network operations & infrastructure monitoring"},SECURITY_MANAGER:{id:"security_manager",label:"Security Manager",kpiPriority:["security","criticalAlerts","vpnTunnels","networkHealth","performance","availability","activeDevices","ospfNeighbors"],newsPriority:["Cybersecurity","Network","Technology","Cloud","AI","Infrastructure","Telecom"],alertFocus:["security","vpn","firewall","threat"],dashboardFocus:"security",description:"Security posture & threat monitoring"},INFRA_MANAGER:{id:"infra_manager",label:"Infrastructure Manager",kpiPriority:["availability","activeDevices","performance","networkHealth","vpnTunnels","security","ospfNeighbors","criticalAlerts"],newsPriority:["Infrastructure","Cloud","Technology","Network","AI","Telecom","Cybersecurity"],alertFocus:["infrastructure","system","availability","performance"],dashboardFocus:"infrastructure",description:"Infrastructure systems & availability management"},EXECUTIVE:{id:"executive",label:"Executive",kpiPriority:["networkHealth","security","availability","criticalAlerts","performance","activeDevices","vpnTunnels","ospfNeighbors"],newsPriority:["Technology","Cybersecurity","AI","Cloud","Network","Infrastructure","Telecom"],alertFocus:["critical","security","availability"],dashboardFocus:"executive",description:"Strategic oversight & executive intelligence"}};function vn(i){return Object.values(Yi).find(t=>t.id===i)||Yi.NETWORK_MANAGER}function Lo(i,t,e="category"){const s=t.newsPriority||[];return[...i].sort((n,o)=>{const r=s.indexOf(n[e]),a=s.indexOf(o[e]);return(r===-1?999:r)-(a===-1?999:a)})}const Po={networkHealth:{id:"networkHealth",label:"Network Health",value:94.2,suffix:"%",trend:"up",trendValue:"+2.4%",icon:"activity",color:"green",sparkline:[88,90,87,92,91,93,94,94]},availability:{id:"availability",label:"Availability",value:99.7,suffix:"%",trend:"up",trendValue:"+0.1%",icon:"checkCircle",color:"green",sparkline:[99.5,99.6,99.4,99.7,99.6,99.8,99.7,99.7]},performance:{id:"performance",label:"Performance",value:87.5,suffix:"%",trend:"down",trendValue:"-1.2%",icon:"zap",color:"blue",sparkline:[89,88,90,87,86,88,87,87]},security:{id:"security",label:"Security Score",value:91,suffix:"/100",trend:"up",trendValue:"+3",icon:"shield",color:"purple",sparkline:[85,87,86,88,89,90,91,91]},activeDevices:{id:"activeDevices",label:"Active Devices",value:3,suffix:"/3",trend:"flat",trendValue:"0",icon:"server",color:"cyan",sparkline:[3,3,3,3,3,3,3,3]},vpnTunnels:{id:"vpnTunnels",label:"VPN Tunnels",value:4,suffix:"/4",trend:"up",trendValue:"+1",icon:"lock",color:"blue",sparkline:[3,3,4,4,3,4,4,4]},ospfNeighbors:{id:"ospfNeighbors",label:"OSPF Neighbors",value:4,suffix:"",trend:"flat",trendValue:"0",icon:"link2",color:"green",sparkline:[4,4,4,4,4,4,4,4]},criticalAlerts:{id:"criticalAlerts",label:"Critical Alerts",value:2,suffix:"",trend:"down",trendValue:"-1",icon:"alertTriangle",color:"red",sparkline:[5,4,3,3,4,3,2,2]}};function Do(i){return i.map(t=>Po[t]).filter(Boolean)}const bi=[{id:1,severity:"critical",device:"AG2FW",deviceId:"ag2fw",title:"High CPU utilization",message:"CPU usage has exceeded 85% threshold for over 15 minutes. High session count and policy processing contributing to elevated load.",time:new Date(Date.now()-2*6e4).toISOString(),category:"performance",acknowledged:!1},{id:2,severity:"warning",device:"AG1FW",deviceId:"ag1fw",title:"Interface degradation",message:"Interface port3 experiencing intermittent packet loss (2.4%). Possible physical layer issue or link saturation.",time:new Date(Date.now()-15*6e4).toISOString(),category:"interface",acknowledged:!1},{id:3,severity:"warning",device:"VPN",deviceId:"siegefw",title:"VPN performance degradation",message:"IPsec tunnel Siege-AG2 latency increased to 45ms (baseline: 12ms). Possible network congestion on WAN link.",time:new Date(Date.now()-32*6e4).toISOString(),category:"vpn",acknowledged:!1},{id:4,severity:"warning",device:"OSPF",deviceId:"ag1fw",title:"Neighbor state change",message:"OSPF neighbor 192.168.245.1 transitioned from Full to Loading state briefly. Adjacency re-established within 8 seconds.",time:new Date(Date.now()-60*6e4).toISOString(),category:"ospf",acknowledged:!0},{id:5,severity:"info",device:"SiegeFW",deviceId:"siegefw",title:"Firmware update available",message:"FortiOS 7.4.4 build 2662 is available for download. Review release notes before scheduling maintenance window.",time:new Date(Date.now()-120*6e4).toISOString(),category:"system",acknowledged:!0},{id:6,severity:"critical",device:"AG2FW",deviceId:"ag2fw",title:"Memory utilization high",message:"Memory usage at 82%. Consider reviewing active sessions and policy configurations to reduce memory footprint.",time:new Date(Date.now()-5*6e4).toISOString(),category:"performance",acknowledged:!1}],bn=[{id:1,category:"Cybersecurity",title:"Advanced Persistent Threats: New Tactics Targeting Financial Infrastructure",excerpt:"Security researchers have identified a new wave of APT campaigns specifically targeting banking and financial networks across the MENA region with sophisticated lateral movement techniques.",date:"2026-09-18",region:"MENA",featured:!0,imageColor:"#ef4444"},{id:2,category:"Network",title:"SD-WAN Adoption Accelerates in Enterprise Multi-Site Deployments",excerpt:"Organizations are increasingly replacing traditional MPLS with SD-WAN solutions for branch connectivity, achieving up to 40% cost reduction while improving application performance.",date:"2026-09-17",region:"World",featured:!1,imageColor:"#3b82f6"},{id:3,category:"Technology",title:"Next-Generation Firewall Market Evolves with AI-Powered Threat Detection",excerpt:"Leading NGFW vendors are integrating machine learning models directly into firewall processing units, enabling real-time threat classification without external cloud dependencies.",date:"2026-09-17",region:"World",featured:!1,imageColor:"#8b5cf6"},{id:4,category:"Infrastructure",title:"Green Data Centers: Tunisia Explores Sustainable Computing Infrastructure",excerpt:"Tunisia announces plans to build solar-powered data center facilities, positioning itself as a regional hub for environmentally sustainable cloud computing in North Africa.",date:"2026-09-16",region:"Tunisia",featured:!1,imageColor:"#22c55e"},{id:5,category:"Cloud",title:"Multi-Cloud Strategies Reshape Enterprise Network Architecture",excerpt:"Enterprise IT leaders are adopting hybrid multi-cloud approaches, requiring new network designs that seamlessly connect on-premise infrastructure with multiple cloud providers.",date:"2026-09-16",region:"World",featured:!1,imageColor:"#06b6d4"},{id:6,category:"AI",title:"AI-Driven Network Operations: From Monitoring to Autonomous Remediation",excerpt:"AIOps platforms are advancing beyond anomaly detection to automated incident response, with early adopters reporting 60% reduction in mean time to resolution for network issues.",date:"2026-09-15",region:"World",featured:!1,imageColor:"#f59e0b"},{id:7,category:"Cybersecurity",title:"Zero Trust Architecture: Implementation Best Practices for Financial Sector",excerpt:"Financial institutions are accelerating Zero Trust adoption with micro-segmentation and continuous verification, driven by regulatory requirements and evolving threat landscapes.",date:"2026-09-15",region:"Africa",featured:!1,imageColor:"#ef4444"},{id:8,category:"Telecom",title:"5G Private Networks Transform Industrial IoT Connectivity",excerpt:"Private 5G deployments in manufacturing and logistics are enabling ultra-reliable low-latency communications for critical industrial applications and autonomous systems.",date:"2026-09-14",region:"World",featured:!1,imageColor:"#64748b"},{id:9,category:"Network",title:"OSPF vs. BGP: Evolving Routing Protocols for Modern Enterprise Networks",excerpt:"Network architects are re-evaluating routing protocol choices as enterprise networks grow more complex, with new extensions to OSPF and BGP addressing modern scalability requirements.",date:"2026-09-14",region:"World",featured:!1,imageColor:"#3b82f6"},{id:10,category:"Technology",title:"Digital Transformation in Banking: North Africa Leading Innovation Wave",excerpt:"North African banks are investing heavily in digital infrastructure modernization, with mobile banking and API-driven services driving a new era of financial technology innovation.",date:"2026-09-13",region:"Africa",featured:!1,imageColor:"#8b5cf6"},{id:11,category:"Infrastructure",title:"Edge Computing Deployment Strategies for Distributed Enterprise Networks",excerpt:"Edge computing architectures are being integrated with existing network infrastructure to reduce latency and improve performance for branch office and remote site applications.",date:"2026-09-13",region:"World",featured:!1,imageColor:"#22c55e"},{id:12,category:"Cybersecurity",title:"FortiGate Security Fabric: Unified Threat Management Across Multi-Site Networks",excerpt:"Fortinet extends Security Fabric capabilities with enhanced automation and cross-site threat intelligence sharing, enabling coordinated security responses across distributed deployments.",date:"2026-09-12",region:"World",featured:!1,imageColor:"#ef4444"},{id:13,category:"Cloud",title:"Sovereign Cloud: Tunisia Develops National Cloud Strategy",excerpt:"Government-backed initiative to establish sovereign cloud infrastructure aims to ensure data residency compliance while fostering local technology ecosystem growth.",date:"2026-09-12",region:"Tunisia",featured:!1,imageColor:"#06b6d4"},{id:14,category:"Network",title:"VPN Performance Optimization: Best Practices for IPsec Tunnel Management",excerpt:"Network engineers share proven strategies for optimizing IPsec VPN performance in hub-and-spoke architectures, including MTU tuning, QoS policies, and advanced encryption selection.",date:"2026-09-11",region:"World",featured:!1,imageColor:"#3b82f6"},{id:15,category:"AI",title:"Predictive Network Analytics: Anticipating Failures Before They Occur",excerpt:"Machine learning models trained on historical network telemetry data are enabling predictive maintenance capabilities that identify potential failures hours or days in advance.",date:"2026-09-11",region:"World",featured:!1,imageColor:"#f59e0b"},{id:16,category:"Technology",title:"MENA Region Emerges as Global Technology Investment Hub",excerpt:"Technology investment in the Middle East and North Africa continues to surge, with enterprise IT spending projected to grow 8.5% year-over-year across the region.",date:"2026-09-10",region:"MENA",featured:!1,imageColor:"#8b5cf6"}];function Io(i=[],t="#3b82f6",e=80,s=30){if(!i||i.length<2)return"";const n=Math.min(...i),r=Math.max(...i)-n||1,a=2,l=i.map((u,f)=>{const m=f/(i.length-1)*(e-a*2)+a,p=s-a-(u-n)/r*(s-a*2);return`${m.toFixed(1)},${p.toFixed(1)}`}),c=`M ${l.join(" L ")}`,d=`M ${l[0]} L ${l.join(" L ")} L ${(e-a).toFixed(1)},${s} L ${a},${s} Z`,h=`spark-grad-${Math.random().toString(36).substr(2,9)}`;return`
    <svg width="${e}" height="${s}" viewBox="0 0 ${e} ${s}" class="sparkline-svg" style="overflow: visible;">
      <defs>
        <linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t}" stop-opacity="0.3" />
          <stop offset="100%" stop-color="${t}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <path d="${d}" fill="url(#${h})" />
      <path d="${c}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${l[l.length-1].split(",")[0]}" cy="${l[l.length-1].split(",")[1]}" r="2.5" fill="${t}" />
    </svg>
  `}function Eo(i){const t=document.createElement("div");t.className="kpi-card",t.dataset.kpiId=i.id;const e=_[i.icon]||_.activity;let s=_.trendUp;i.trend==="down"&&(s=_.trendDown),i.trend==="flat"&&(s="—");const n=i.color==="green"?"#22c55e":i.color==="red"?"#ef4444":i.color==="orange"?"#f59e0b":i.color==="purple"?"#a855f7":i.color==="cyan"?"#06b6d4":"#3b82f6",o=Io(i.sparkline,n,75,26);return t.innerHTML=`
    <div class="kpi-header">
      <span class="kpi-label">${i.label}</span>
      <div class="kpi-icon ${i.color}">
        ${e}
      </div>
    </div>
    <div class="kpi-value">
      <span class="counter-val">${i.value}</span><span style="font-size: 0.65em; color: var(--color-text-muted); margin-left: 2px;">${i.suffix||""}</span>
    </div>
    <div class="kpi-footer">
      <div class="kpi-trend ${i.trend}">
        ${typeof s=="string"&&s.startsWith("<svg")?s:`<span>${s}</span>`}
        <span>${i.trendValue}</span>
      </div>
      <div class="kpi-sparkline">
        ${o}
      </div>
    </div>
  `,t}function rt(i,t=null){const e=(i||"info").toLowerCase(),s=t||e.charAt(0).toUpperCase()+e.slice(1);return`
    <span class="badge badge-${e}">
      <span class="status-dot ${e}"></span>
      <span>${s}</span>
    </span>
  `}function Fo(i,t=null){const e=document.createElement("div");e.className="alert-card",e.dataset.alertId=i.id;const s=So(i.time);return e.innerHTML=`
    <div class="severity-bar ${i.severity}"></div>
    <div class="alert-card-body">
      <div class="alert-card-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="alert-device">${i.device}</span>
          ${rt(i.severity)}
        </div>
        <span class="alert-time">${s}</span>
      </div>
      <div class="alert-message">
        <div style="font-weight: 600; color: var(--color-text-primary); margin-bottom: 3px;">${i.title}</div>
        <div>${i.message}</div>
      </div>
      <div class="alert-footer">
        <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-muted); font-weight: 600;">
          Category: ${i.category}
        </span>
        <button class="btn btn-ghost btn-sm alert-action-btn" style="padding: 2px 8px; font-size: 12px; gap: 4px;">
          <span>Investigate</span>
          ${_.arrowRight}
        </button>
      </div>
    </div>
  `,e.querySelector(".alert-action-btn").addEventListener("click",o=>{o.stopPropagation(),t&&t(i)}),e.addEventListener("click",()=>{t&&t(i)}),e}function yn(i,t=null){const e=document.createElement("div");e.className="news-card",e.dataset.newsId=i.id;const s=i.imageColor||"#3b82f6",n=i.category||"Intelligence",o=wo(i.date),r=`
    <svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="news-grad-${i.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${s}" stop-opacity="0.35" />
          <stop offset="60%" stop-color="#0f172a" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#0b0f19" stop-opacity="1" />
        </linearGradient>
        <pattern id="grid-${i.id}" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#news-grad-${i.id})" />
      <rect width="100%" height="100%" fill="url(#grid-${i.id})" />
      <circle cx="340" cy="40" r="70" fill="${s}" fill-opacity="0.15" />
      <path d="M-20,120 Q120,40 240,110 T440,70" fill="none" stroke="${s}" stroke-opacity="0.35" stroke-width="2" />
      <path d="M-20,140 Q150,60 280,130 T440,90" fill="none" stroke="${s}" stroke-opacity="0.2" stroke-width="1" />
    </svg>
  `;return e.innerHTML=`
    <div class="news-card-image">
      ${r}
      <span class="news-card-category" style="background: ${s};">
        ${n}
      </span>
      ${i.region?`<span style="position: absolute; top: 12px; right: 12px; font-size: 11px; padding: 2px 6px; border-radius: 4px; background: rgba(15,23,42,0.7); backdrop-filter: blur(4px); color: #cbd5e1;">${i.region}</span>`:""}
    </div>
    <div class="news-card-body">
      <div class="news-card-title">${i.title}</div>
      <div class="news-card-excerpt">${i.excerpt}</div>
      <div class="news-card-footer">
        <span class="news-card-date">${o}</span>
        <span class="news-card-read-more" style="display: flex; align-items: center; gap: 4px;">
          <span>Read Analysis</span>
          ${_.arrowRight}
        </span>
      </div>
    </div>
  `,t&&e.addEventListener("click",()=>t(i)),e}function Oo(i=null){const t=document.createElement("div");t.className="grid grid-4",t.style.gap="var(--space-4)";const e=[{id:"network",label:"Inspect Live Topology",desc:"Interactive GNS3 FortiGate cluster map",icon:_.network,route:"#/network",badge:"Interactive"},{id:"decision",label:"Decision Intelligence",desc:"Correlated telemetry & mitigation signals",icon:_.brain,route:"#/decision",badge:"AI Assisted"},{id:"analytics",label:"Analytics Lab",desc:"Power BI executive dashboards",icon:_.barChart,route:"#/analytics",badge:"Power BI"},{id:"reports",label:"Executive Reports",desc:"Audit logs, daily briefs & compliance",icon:_.fileText,route:"#/reports",badge:"Daily Ready"}];return(i||e).forEach(n=>{const o=document.createElement("div");o.className="quick-action",o.innerHTML=`
      <div class="quick-action-icon">
        ${n.icon}
      </div>
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
          <span class="quick-action-label">${n.label}</span>
          ${n.badge?`<span style="font-size: 10px; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: var(--color-primary-light); color: var(--color-primary); font-weight: 600;">${n.badge}</span>`:""}
        </div>
        ${n.desc?`<div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${n.desc}</div>`:""}
      </div>
    `,o.addEventListener("click",()=>{n.route&&et(n.route)}),t.appendChild(o)}),t}/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */function _e(i){return i+.5|0}const yt=(i,t,e)=>Math.max(Math.min(i,e),t);function se(i){return yt(_e(i*2.55),0,255)}function kt(i){return yt(_e(i*255),0,255)}function mt(i){return yt(_e(i/2.55)/100,0,1)}function Xi(i){return yt(_e(i*100),0,100)}const tt={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},yi=[..."0123456789ABCDEF"],$o=i=>yi[i&15],zo=i=>yi[(i&240)>>4]+yi[i&15],Me=i=>(i&240)>>4===(i&15),Ro=i=>Me(i.r)&&Me(i.g)&&Me(i.b)&&Me(i.a);function Bo(i){var t=i.length,e;return i[0]==="#"&&(t===4||t===5?e={r:255&tt[i[1]]*17,g:255&tt[i[2]]*17,b:255&tt[i[3]]*17,a:t===5?tt[i[4]]*17:255}:(t===7||t===9)&&(e={r:tt[i[1]]<<4|tt[i[2]],g:tt[i[3]]<<4|tt[i[4]],b:tt[i[5]]<<4|tt[i[6]],a:t===9?tt[i[7]]<<4|tt[i[8]]:255})),e}const No=(i,t)=>i<255?t(i):"";function Ho(i){var t=Ro(i)?$o:zo;return i?"#"+t(i.r)+t(i.g)+t(i.b)+No(i.a,t):void 0}const Wo=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function xn(i,t,e){const s=t*Math.min(e,1-e),n=(o,r=(o+i/30)%12)=>e-s*Math.max(Math.min(r-3,9-r,1),-1);return[n(0),n(8),n(4)]}function jo(i,t,e){const s=(n,o=(n+i/60)%6)=>e-e*t*Math.max(Math.min(o,4-o,1),0);return[s(5),s(3),s(1)]}function Vo(i,t,e){const s=xn(i,1,.5);let n;for(t+e>1&&(n=1/(t+e),t*=n,e*=n),n=0;n<3;n++)s[n]*=1-t-e,s[n]+=t;return s}function Go(i,t,e,s,n){return i===n?(t-e)/s+(t<e?6:0):t===n?(e-i)/s+2:(i-t)/s+4}function Ii(i){const e=i.r/255,s=i.g/255,n=i.b/255,o=Math.max(e,s,n),r=Math.min(e,s,n),a=(o+r)/2;let l,c,d;return o!==r&&(d=o-r,c=a>.5?d/(2-o-r):d/(o+r),l=Go(e,s,n,d,o),l=l*60+.5),[l|0,c||0,a]}function Ei(i,t,e,s){return(Array.isArray(t)?i(t[0],t[1],t[2]):i(t,e,s)).map(kt)}function Fi(i,t,e){return Ei(xn,i,t,e)}function Uo(i,t,e){return Ei(Vo,i,t,e)}function qo(i,t,e){return Ei(jo,i,t,e)}function wn(i){return(i%360+360)%360}function Yo(i){const t=Wo.exec(i);let e=255,s;if(!t)return;t[5]!==s&&(e=t[6]?se(+t[5]):kt(+t[5]));const n=wn(+t[2]),o=+t[3]/100,r=+t[4]/100;return t[1]==="hwb"?s=Uo(n,o,r):t[1]==="hsv"?s=qo(n,o,r):s=Fi(n,o,r),{r:s[0],g:s[1],b:s[2],a:e}}function Xo(i,t){var e=Ii(i);e[0]=wn(e[0]+t),e=Fi(e),i.r=e[0],i.g=e[1],i.b=e[2]}function Ko(i){if(!i)return;const t=Ii(i),e=t[0],s=Xi(t[1]),n=Xi(t[2]);return i.a<255?`hsla(${e}, ${s}%, ${n}%, ${mt(i.a)})`:`hsl(${e}, ${s}%, ${n}%)`}const Ki={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},Zi={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};function Zo(){const i={},t=Object.keys(Zi),e=Object.keys(Ki);let s,n,o,r,a;for(s=0;s<t.length;s++){for(r=a=t[s],n=0;n<e.length;n++)o=e[n],a=a.replace(o,Ki[o]);o=parseInt(Zi[r],16),i[a]=[o>>16&255,o>>8&255,o&255]}return i}let Ce;function Qo(i){Ce||(Ce=Zo(),Ce.transparent=[0,0,0,0]);const t=Ce[i.toLowerCase()];return t&&{r:t[0],g:t[1],b:t[2],a:t.length===4?t[3]:255}}const Jo=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;function tr(i){const t=Jo.exec(i);let e=255,s,n,o;if(t){if(t[7]!==s){const r=+t[7];e=t[8]?se(r):yt(r*255,0,255)}return s=+t[1],n=+t[3],o=+t[5],s=255&(t[2]?se(s):yt(s,0,255)),n=255&(t[4]?se(n):yt(n,0,255)),o=255&(t[6]?se(o):yt(o,0,255)),{r:s,g:n,b:o,a:e}}}function er(i){return i&&(i.a<255?`rgba(${i.r}, ${i.g}, ${i.b}, ${mt(i.a)})`:`rgb(${i.r}, ${i.g}, ${i.b})`)}const ai=i=>i<=.0031308?i*12.92:Math.pow(i,1/2.4)*1.055-.055,Ht=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function ir(i,t,e){const s=Ht(mt(i.r)),n=Ht(mt(i.g)),o=Ht(mt(i.b));return{r:kt(ai(s+e*(Ht(mt(t.r))-s))),g:kt(ai(n+e*(Ht(mt(t.g))-n))),b:kt(ai(o+e*(Ht(mt(t.b))-o))),a:i.a+e*(t.a-i.a)}}function Te(i,t,e){if(i){let s=Ii(i);s[t]=Math.max(0,Math.min(s[t]+s[t]*e,t===0?360:1)),s=Fi(s),i.r=s[0],i.g=s[1],i.b=s[2]}}function kn(i,t){return i&&Object.assign(t||{},i)}function Qi(i){var t={r:0,g:0,b:0,a:255};return Array.isArray(i)?i.length>=3&&(t={r:i[0],g:i[1],b:i[2],a:255},i.length>3&&(t.a=kt(i[3]))):(t=kn(i,{r:0,g:0,b:0,a:1}),t.a=kt(t.a)),t}function sr(i){return i.charAt(0)==="r"?tr(i):Yo(i)}class ge{constructor(t){if(t instanceof ge)return t;const e=typeof t;let s;e==="object"?s=Qi(t):e==="string"&&(s=Bo(t)||Qo(t)||sr(t)),this._rgb=s,this._valid=!!s}get valid(){return this._valid}get rgb(){var t=kn(this._rgb);return t&&(t.a=mt(t.a)),t}set rgb(t){this._rgb=Qi(t)}rgbString(){return this._valid?er(this._rgb):void 0}hexString(){return this._valid?Ho(this._rgb):void 0}hslString(){return this._valid?Ko(this._rgb):void 0}mix(t,e){if(t){const s=this.rgb,n=t.rgb;let o;const r=e===o?.5:e,a=2*r-1,l=s.a-n.a,c=((a*l===-1?a:(a+l)/(1+a*l))+1)/2;o=1-c,s.r=255&c*s.r+o*n.r+.5,s.g=255&c*s.g+o*n.g+.5,s.b=255&c*s.b+o*n.b+.5,s.a=r*s.a+(1-r)*n.a,this.rgb=s}return this}interpolate(t,e){return t&&(this._rgb=ir(this._rgb,t._rgb,e)),this}clone(){return new ge(this.rgb)}alpha(t){return this._rgb.a=kt(t),this}clearer(t){const e=this._rgb;return e.a*=1-t,this}greyscale(){const t=this._rgb,e=_e(t.r*.3+t.g*.59+t.b*.11);return t.r=t.g=t.b=e,this}opaquer(t){const e=this._rgb;return e.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Te(this._rgb,2,t),this}darken(t){return Te(this._rgb,2,-t),this}saturate(t){return Te(this._rgb,1,t),this}desaturate(t){return Te(this._rgb,1,-t),this}rotate(t){return Xo(this._rgb,t),this}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function ut(){}const nr=(()=>{let i=0;return()=>i++})();function B(i){return i==null}function V(i){if(Array.isArray&&Array.isArray(i))return!0;const t=Object.prototype.toString.call(i);return t.slice(0,7)==="[object"&&t.slice(-6)==="Array]"}function E(i){return i!==null&&Object.prototype.toString.call(i)==="[object Object]"}function X(i){return(typeof i=="number"||i instanceof Number)&&isFinite(+i)}function at(i,t){return X(i)?i:t}function I(i,t){return typeof i>"u"?t:i}const or=(i,t)=>typeof i=="string"&&i.endsWith("%")?parseFloat(i)/100:+i/t,_n=(i,t)=>typeof i=="string"&&i.endsWith("%")?parseFloat(i)/100*t:+i;function H(i,t,e){if(i&&typeof i.call=="function")return i.apply(e,t)}function $(i,t,e,s){let n,o,r;if(V(i))for(o=i.length,n=0;n<o;n++)t.call(e,i[n],n);else if(E(i))for(r=Object.keys(i),o=r.length,n=0;n<o;n++)t.call(e,i[r[n]],r[n])}function Ve(i,t){let e,s,n,o;if(!i||!t||i.length!==t.length)return!1;for(e=0,s=i.length;e<s;++e)if(n=i[e],o=t[e],n.datasetIndex!==o.datasetIndex||n.index!==o.index)return!1;return!0}function Ge(i){if(V(i))return i.map(Ge);if(E(i)){const t=Object.create(null),e=Object.keys(i),s=e.length;let n=0;for(;n<s;++n)t[e[n]]=Ge(i[e[n]]);return t}return i}function Sn(i){return["__proto__","prototype","constructor"].indexOf(i)===-1}function rr(i,t,e,s){if(!Sn(i))return;const n=t[i],o=e[i];E(n)&&E(o)?me(n,o,s):t[i]=Ge(o)}function me(i,t,e){const s=V(t)?t:[t],n=s.length;if(!E(i))return i;e=e||{};const o=e.merger||rr;let r;for(let a=0;a<n;++a){if(r=s[a],!E(r))continue;const l=Object.keys(r);for(let c=0,d=l.length;c<d;++c)o(l[c],i,r,e)}return i}function ce(i,t){return me(i,t,{merger:ar})}function ar(i,t,e){if(!Sn(i))return;const s=t[i],n=e[i];E(s)&&E(n)?ce(s,n):Object.prototype.hasOwnProperty.call(t,i)||(t[i]=Ge(n))}const Ji={"":i=>i,x:i=>i.x,y:i=>i.y};function lr(i){const t=i.split("."),e=[];let s="";for(const n of t)s+=n,s.endsWith("\\")?s=s.slice(0,-1)+".":(e.push(s),s="");return e}function cr(i){const t=lr(i);return e=>{for(const s of t){if(s==="")break;e=e&&e[s]}return e}}function ve(i,t){return(Ji[t]||(Ji[t]=cr(t)))(i)}function Oi(i){return i.charAt(0).toUpperCase()+i.slice(1)}const Ue=i=>typeof i<"u",St=i=>typeof i=="function",ts=(i,t)=>{if(i.size!==t.size)return!1;for(const e of i)if(!t.has(e))return!1;return!0};function dr(i){return i.type==="mouseup"||i.type==="click"||i.type==="contextmenu"}const z=Math.PI,W=2*z,hr=W+z,qe=Number.POSITIVE_INFINITY,ur=z/180,G=z/2,Tt=z/4,es=z*2/3,Mn=Math.log10,Gt=Math.sign;function de(i,t,e){return Math.abs(i-t)<e}function is(i){const t=Math.round(i);i=de(i,t,i/1e3)?t:i;const e=Math.pow(10,Math.floor(Mn(i))),s=i/e;return(s<=1?1:s<=2?2:s<=5?5:10)*e}function fr(i){const t=[],e=Math.sqrt(i);let s;for(s=1;s<e;s++)i%s===0&&(t.push(s),t.push(i/s));return e===(e|0)&&t.push(e),t.sort((n,o)=>n-o).pop(),t}function pr(i){return typeof i=="symbol"||typeof i=="object"&&i!==null&&!(Symbol.toPrimitive in i||"toString"in i||"valueOf"in i)}function be(i){return!pr(i)&&!isNaN(parseFloat(i))&&isFinite(i)}function gr(i,t){const e=Math.round(i);return e-t<=i&&e+t>=i}function mr(i,t,e){let s,n,o;for(s=0,n=i.length;s<n;s++)o=i[s][e],isNaN(o)||(t.min=Math.min(t.min,o),t.max=Math.max(t.max,o))}function vt(i){return i*(z/180)}function vr(i){return i*(180/z)}function ss(i){if(!X(i))return;let t=1,e=0;for(;Math.round(i*t)/t!==i;)t*=10,e++;return e}function Cn(i,t){const e=t.x-i.x,s=t.y-i.y,n=Math.sqrt(e*e+s*s);let o=Math.atan2(s,e);return o<-.5*z&&(o+=W),{angle:o,distance:n}}function xi(i,t){return Math.sqrt(Math.pow(t.x-i.x,2)+Math.pow(t.y-i.y,2))}function br(i,t){return(i-t+hr)%W-z}function J(i){return(i%W+W)%W}function ye(i,t,e,s){const n=J(i),o=J(t),r=J(e),a=J(o-n),l=J(r-n),c=J(n-o),d=J(n-r);return n===o||n===r||s&&o===r||a>l&&c<d}function K(i,t,e){return Math.max(t,Math.min(e,i))}function yr(i){return K(i,-32768,32767)}function Et(i,t,e,s=1e-6){return i>=Math.min(t,e)-s&&i<=Math.max(t,e)+s}function $i(i,t,e){e=e||(r=>i[r]<t);let s=i.length-1,n=0,o;for(;s-n>1;)o=n+s>>1,e(o)?n=o:s=o;return{lo:n,hi:s}}const Ft=(i,t,e,s)=>$i(i,e,s?n=>{const o=i[n][t];return o<e||o===e&&i[n+1][t]===e}:n=>i[n][t]<e),xr=(i,t,e)=>$i(i,e,s=>i[s][t]>=e);function wr(i,t,e){let s=0,n=i.length;for(;s<n&&i[s]<t;)s++;for(;n>s&&i[n-1]>e;)n--;return s>0||n<i.length?i.slice(s,n):i}const Tn=["push","pop","shift","splice","unshift"];function kr(i,t){if(i._chartjs){i._chartjs.listeners.push(t);return}Object.defineProperty(i,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[t]}}),Tn.forEach(e=>{const s="_onData"+Oi(e),n=i[e];Object.defineProperty(i,e,{configurable:!0,enumerable:!1,value(...o){const r=n.apply(this,o);return i._chartjs.listeners.forEach(a=>{typeof a[s]=="function"&&a[s](...o)}),r}})})}function ns(i,t){const e=i._chartjs;if(!e)return;const s=e.listeners,n=s.indexOf(t);n!==-1&&s.splice(n,1),!(s.length>0)&&(Tn.forEach(o=>{delete i[o]}),delete i._chartjs)}function _r(i){const t=new Set(i);return t.size===i.length?i:Array.from(t)}const An=function(){return typeof window>"u"?function(i){return i()}:window.requestAnimationFrame}();function Ln(i,t){let e=[],s=!1;return function(...n){e=n,s||(s=!0,An.call(window,()=>{s=!1,i.apply(t,e)}))}}function Sr(i,t){let e;return function(...s){return t?(clearTimeout(e),e=setTimeout(i,t,s)):i.apply(this,s),t}}const zi=i=>i==="start"?"left":i==="end"?"right":"center",q=(i,t,e)=>i==="start"?t:i==="end"?e:(t+e)/2,Mr=(i,t,e,s)=>i===(s?"left":"right")?e:i==="center"?(t+e)/2:t;function Cr(i,t,e){const s=t.length;let n=0,o=s;if(i._sorted){const{iScale:r,vScale:a,_parsed:l}=i,c=i.dataset&&i.dataset.options?i.dataset.options.spanGaps:null,d=r.axis,{min:h,max:u,minDefined:f,maxDefined:m}=r.getUserBounds();if(f){if(n=Math.min(Ft(l,d,h).lo,e?s:Ft(t,d,r.getPixelForValue(h)).lo),c){const p=l.slice(0,n+1).reverse().findIndex(g=>!B(g[a.axis]));n-=Math.max(0,p)}n=K(n,0,s-1)}if(m){let p=Math.max(Ft(l,r.axis,u,!0).hi+1,e?0:Ft(t,d,r.getPixelForValue(u),!0).hi+1);if(c){const g=l.slice(p-1).findIndex(v=>!B(v[a.axis]));p+=Math.max(0,g)}o=K(p,n,s)-n}else o=s-n}return{start:n,count:o}}function Tr(i){const{xScale:t,yScale:e,_scaleRanges:s}=i,n={xmin:t.min,xmax:t.max,ymin:e.min,ymax:e.max};if(!s)return i._scaleRanges=n,!0;const o=s.xmin!==t.min||s.xmax!==t.max||s.ymin!==e.min||s.ymax!==e.max;return Object.assign(s,n),o}const Ae=i=>i===0||i===1,os=(i,t,e)=>-(Math.pow(2,10*(i-=1))*Math.sin((i-t)*W/e)),rs=(i,t,e)=>Math.pow(2,-10*i)*Math.sin((i-t)*W/e)+1,he={linear:i=>i,easeInQuad:i=>i*i,easeOutQuad:i=>-i*(i-2),easeInOutQuad:i=>(i/=.5)<1?.5*i*i:-.5*(--i*(i-2)-1),easeInCubic:i=>i*i*i,easeOutCubic:i=>(i-=1)*i*i+1,easeInOutCubic:i=>(i/=.5)<1?.5*i*i*i:.5*((i-=2)*i*i+2),easeInQuart:i=>i*i*i*i,easeOutQuart:i=>-((i-=1)*i*i*i-1),easeInOutQuart:i=>(i/=.5)<1?.5*i*i*i*i:-.5*((i-=2)*i*i*i-2),easeInQuint:i=>i*i*i*i*i,easeOutQuint:i=>(i-=1)*i*i*i*i+1,easeInOutQuint:i=>(i/=.5)<1?.5*i*i*i*i*i:.5*((i-=2)*i*i*i*i+2),easeInSine:i=>-Math.cos(i*G)+1,easeOutSine:i=>Math.sin(i*G),easeInOutSine:i=>-.5*(Math.cos(z*i)-1),easeInExpo:i=>i===0?0:Math.pow(2,10*(i-1)),easeOutExpo:i=>i===1?1:-Math.pow(2,-10*i)+1,easeInOutExpo:i=>Ae(i)?i:i<.5?.5*Math.pow(2,10*(i*2-1)):.5*(-Math.pow(2,-10*(i*2-1))+2),easeInCirc:i=>i>=1?i:-(Math.sqrt(1-i*i)-1),easeOutCirc:i=>Math.sqrt(1-(i-=1)*i),easeInOutCirc:i=>(i/=.5)<1?-.5*(Math.sqrt(1-i*i)-1):.5*(Math.sqrt(1-(i-=2)*i)+1),easeInElastic:i=>Ae(i)?i:os(i,.075,.3),easeOutElastic:i=>Ae(i)?i:rs(i,.075,.3),easeInOutElastic(i){return Ae(i)?i:i<.5?.5*os(i*2,.1125,.45):.5+.5*rs(i*2-1,.1125,.45)},easeInBack(i){return i*i*((1.70158+1)*i-1.70158)},easeOutBack(i){return(i-=1)*i*((1.70158+1)*i+1.70158)+1},easeInOutBack(i){let t=1.70158;return(i/=.5)<1?.5*(i*i*(((t*=1.525)+1)*i-t)):.5*((i-=2)*i*(((t*=1.525)+1)*i+t)+2)},easeInBounce:i=>1-he.easeOutBounce(1-i),easeOutBounce(i){return i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},easeInOutBounce:i=>i<.5?he.easeInBounce(i*2)*.5:he.easeOutBounce(i*2-1)*.5+.5};function Ri(i){if(i&&typeof i=="object"){const t=i.toString();return t==="[object CanvasPattern]"||t==="[object CanvasGradient]"}return!1}function as(i){return Ri(i)?i:new ge(i)}function li(i){return Ri(i)?i:new ge(i).saturate(.5).darken(.1).hexString()}const Ar=["x","y","borderWidth","radius","tension"],Lr=["color","borderColor","backgroundColor"];function Pr(i){i.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),i.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>t!=="onProgress"&&t!=="onComplete"&&t!=="fn"}),i.set("animations",{colors:{type:"color",properties:Lr},numbers:{type:"number",properties:Ar}}),i.describe("animations",{_fallback:"animation"}),i.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>t|0}}}})}function Dr(i){i.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})}const ls=new Map;function Ir(i,t){t=t||{};const e=i+JSON.stringify(t);let s=ls.get(e);return s||(s=new Intl.NumberFormat(i,t),ls.set(e,s)),s}function Bi(i,t,e){return Ir(t,e).format(i)}const Er={values(i){return V(i)?i:""+i},numeric(i,t,e){if(i===0)return"0";const s=this.chart.options.locale;let n,o=i;if(e.length>1){const c=Math.max(Math.abs(e[0].value),Math.abs(e[e.length-1].value));(c<1e-4||c>1e15)&&(n="scientific"),o=Fr(i,e)}const r=Mn(Math.abs(o)),a=isNaN(r)?1:Math.max(Math.min(-1*Math.floor(r),20),0),l={notation:n,minimumFractionDigits:a,maximumFractionDigits:a};return Object.assign(l,this.options.ticks.format),Bi(i,s,l)}};function Fr(i,t){let e=t.length>3?t[2].value-t[1].value:t[1].value-t[0].value;return Math.abs(e)>=1&&i!==Math.floor(i)&&(e=i-Math.floor(i)),e}var Pn={formatters:Er};function Or(i){i.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,e)=>e.lineWidth,tickColor:(t,e)=>e.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:Pn.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),i.route("scale.ticks","color","","color"),i.route("scale.grid","color","","borderColor"),i.route("scale.border","color","","borderColor"),i.route("scale.title","color","","color"),i.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&t!=="callback"&&t!=="parser",_indexable:t=>t!=="borderDash"&&t!=="tickBorderDash"&&t!=="dash"}),i.describe("scales",{_fallback:"scale"}),i.describe("scale.ticks",{_scriptable:t=>t!=="backdropPadding"&&t!=="callback",_indexable:t=>t!=="backdropPadding"})}const $t=Object.create(null),wi=Object.create(null);function ue(i,t){if(!t)return i;const e=t.split(".");for(let s=0,n=e.length;s<n;++s){const o=e[s];i=i[o]||(i[o]=Object.create(null))}return i}function ci(i,t,e){return typeof t=="string"?me(ue(i,t),e):me(ue(i,""),t)}class $r{constructor(t,e){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=s=>s.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(s,n)=>li(n.backgroundColor),this.hoverBorderColor=(s,n)=>li(n.borderColor),this.hoverColor=(s,n)=>li(n.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(e)}set(t,e){return ci(this,t,e)}get(t){return ue(this,t)}describe(t,e){return ci(wi,t,e)}override(t,e){return ci($t,t,e)}route(t,e,s,n){const o=ue(this,t),r=ue(this,s),a="_"+e;Object.defineProperties(o,{[a]:{value:o[e],writable:!0},[e]:{enumerable:!0,get(){const l=this[a],c=r[n];return E(l)?Object.assign({},c,l):I(l,c)},set(l){this[a]=l}}})}apply(t){t.forEach(e=>e(this))}}var j=new $r({_scriptable:i=>!i.startsWith("on"),_indexable:i=>i!=="events",hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[Pr,Dr,Or]);function zr(i){return!i||B(i.size)||B(i.family)?null:(i.style?i.style+" ":"")+(i.weight?i.weight+" ":"")+i.size+"px "+i.family}function cs(i,t,e,s,n){let o=t[n];return o||(o=t[n]=i.measureText(n).width,e.push(n)),o>s&&(s=o),s}function At(i,t,e){const s=i.currentDevicePixelRatio,n=e!==0?Math.max(e/2,.5):0;return Math.round((t-n)*s)/s+n}function ds(i,t){!t&&!i||(t=t||i.getContext("2d"),t.save(),t.resetTransform(),t.clearRect(0,0,i.width,i.height),t.restore())}function ki(i,t,e,s){Dn(i,t,e,s,null)}function Dn(i,t,e,s,n){let o,r,a,l,c,d,h,u;const f=t.pointStyle,m=t.rotation,p=t.radius;let g=(m||0)*ur;if(f&&typeof f=="object"&&(o=f.toString(),o==="[object HTMLImageElement]"||o==="[object HTMLCanvasElement]")){i.save(),i.translate(e,s),i.rotate(g),i.drawImage(f,-f.width/2,-f.height/2,f.width,f.height),i.restore();return}if(!(isNaN(p)||p<=0)){switch(i.beginPath(),f){default:n?i.ellipse(e,s,n/2,p,0,0,W):i.arc(e,s,p,0,W),i.closePath();break;case"triangle":d=n?n/2:p,i.moveTo(e+Math.sin(g)*d,s-Math.cos(g)*p),g+=es,i.lineTo(e+Math.sin(g)*d,s-Math.cos(g)*p),g+=es,i.lineTo(e+Math.sin(g)*d,s-Math.cos(g)*p),i.closePath();break;case"rectRounded":c=p*.516,l=p-c,r=Math.cos(g+Tt)*l,h=Math.cos(g+Tt)*(n?n/2-c:l),a=Math.sin(g+Tt)*l,u=Math.sin(g+Tt)*(n?n/2-c:l),i.arc(e-h,s-a,c,g-z,g-G),i.arc(e+u,s-r,c,g-G,g),i.arc(e+h,s+a,c,g,g+G),i.arc(e-u,s+r,c,g+G,g+z),i.closePath();break;case"rect":if(!m){l=Math.SQRT1_2*p,d=n?n/2:l,i.rect(e-d,s-l,2*d,2*l);break}g+=Tt;case"rectRot":h=Math.cos(g)*(n?n/2:p),r=Math.cos(g)*p,a=Math.sin(g)*p,u=Math.sin(g)*(n?n/2:p),i.moveTo(e-h,s-a),i.lineTo(e+u,s-r),i.lineTo(e+h,s+a),i.lineTo(e-u,s+r),i.closePath();break;case"crossRot":g+=Tt;case"cross":h=Math.cos(g)*(n?n/2:p),r=Math.cos(g)*p,a=Math.sin(g)*p,u=Math.sin(g)*(n?n/2:p),i.moveTo(e-h,s-a),i.lineTo(e+h,s+a),i.moveTo(e+u,s-r),i.lineTo(e-u,s+r);break;case"star":h=Math.cos(g)*(n?n/2:p),r=Math.cos(g)*p,a=Math.sin(g)*p,u=Math.sin(g)*(n?n/2:p),i.moveTo(e-h,s-a),i.lineTo(e+h,s+a),i.moveTo(e+u,s-r),i.lineTo(e-u,s+r),g+=Tt,h=Math.cos(g)*(n?n/2:p),r=Math.cos(g)*p,a=Math.sin(g)*p,u=Math.sin(g)*(n?n/2:p),i.moveTo(e-h,s-a),i.lineTo(e+h,s+a),i.moveTo(e+u,s-r),i.lineTo(e-u,s+r);break;case"line":r=n?n/2:Math.cos(g)*p,a=Math.sin(g)*p,i.moveTo(e-r,s-a),i.lineTo(e+r,s+a);break;case"dash":i.moveTo(e,s),i.lineTo(e+Math.cos(g)*(n?n/2:p),s+Math.sin(g)*p);break;case!1:i.closePath();break}i.fill(),t.borderWidth>0&&i.stroke()}}function xe(i,t,e){return e=e||.5,!t||i&&i.x>t.left-e&&i.x<t.right+e&&i.y>t.top-e&&i.y<t.bottom+e}function Qe(i,t){i.save(),i.beginPath(),i.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.clip()}function Je(i){i.restore()}function Rr(i,t,e,s,n){if(!t)return i.lineTo(e.x,e.y);if(n==="middle"){const o=(t.x+e.x)/2;i.lineTo(o,t.y),i.lineTo(o,e.y)}else n==="after"!=!!s?i.lineTo(t.x,e.y):i.lineTo(e.x,t.y);i.lineTo(e.x,e.y)}function Br(i,t,e,s){if(!t)return i.lineTo(e.x,e.y);i.bezierCurveTo(s?t.cp1x:t.cp2x,s?t.cp1y:t.cp2y,s?e.cp2x:e.cp1x,s?e.cp2y:e.cp1y,e.x,e.y)}function Nr(i,t){t.translation&&i.translate(t.translation[0],t.translation[1]),B(t.rotation)||i.rotate(t.rotation),t.color&&(i.fillStyle=t.color),t.textAlign&&(i.textAlign=t.textAlign),t.textBaseline&&(i.textBaseline=t.textBaseline)}function Hr(i,t,e,s,n){if(n.strikethrough||n.underline){const o=i.measureText(s),r=t-o.actualBoundingBoxLeft,a=t+o.actualBoundingBoxRight,l=e-o.actualBoundingBoxAscent,c=e+o.actualBoundingBoxDescent,d=n.strikethrough?(l+c)/2:c;i.strokeStyle=i.fillStyle,i.beginPath(),i.lineWidth=n.decorationWidth||2,i.moveTo(r,d),i.lineTo(a,d),i.stroke()}}function Wr(i,t){const e=i.fillStyle;i.fillStyle=t.color,i.fillRect(t.left,t.top,t.width,t.height),i.fillStyle=e}function we(i,t,e,s,n,o={}){const r=V(t)?t:[t],a=o.strokeWidth>0&&o.strokeColor!=="";let l,c;for(i.save(),i.font=n.string,Nr(i,o),l=0;l<r.length;++l)c=r[l],o.backdrop&&Wr(i,o.backdrop),a&&(o.strokeColor&&(i.strokeStyle=o.strokeColor),B(o.strokeWidth)||(i.lineWidth=o.strokeWidth),i.strokeText(c,e,s,o.maxWidth)),i.fillText(c,e,s,o.maxWidth),Hr(i,e,s,c,o),s+=Number(n.lineHeight);i.restore()}function _i(i,t){const{x:e,y:s,w:n,h:o,radius:r}=t;i.arc(e+r.topLeft,s+r.topLeft,r.topLeft,1.5*z,z,!0),i.lineTo(e,s+o-r.bottomLeft),i.arc(e+r.bottomLeft,s+o-r.bottomLeft,r.bottomLeft,z,G,!0),i.lineTo(e+n-r.bottomRight,s+o),i.arc(e+n-r.bottomRight,s+o-r.bottomRight,r.bottomRight,G,0,!0),i.lineTo(e+n,s+r.topRight),i.arc(e+n-r.topRight,s+r.topRight,r.topRight,0,-G,!0),i.lineTo(e+r.topLeft,s)}const jr=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,Vr=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function Gr(i,t){const e=(""+i).match(jr);if(!e||e[1]==="normal")return t*1.2;switch(i=+e[2],e[3]){case"px":return i;case"%":i/=100;break}return t*i}const Ur=i=>+i||0;function Ni(i,t){const e={},s=E(t),n=s?Object.keys(t):t,o=E(i)?s?r=>I(i[r],i[t[r]]):r=>i[r]:()=>i;for(const r of n)e[r]=Ur(o(r));return e}function qr(i){return Ni(i,{top:"y",right:"x",bottom:"y",left:"x"})}function fe(i){return Ni(i,["topLeft","topRight","bottomLeft","bottomRight"])}function st(i){const t=qr(i);return t.width=t.left+t.right,t.height=t.top+t.bottom,t}function Y(i,t){i=i||{},t=t||j.font;let e=I(i.size,t.size);typeof e=="string"&&(e=parseInt(e,10));let s=I(i.style,t.style);s&&!(""+s).match(Vr)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const n={family:I(i.family,t.family),lineHeight:Gr(I(i.lineHeight,t.lineHeight),e),size:e,style:s,weight:I(i.weight,t.weight),string:""};return n.string=zr(n),n}function Le(i,t,e,s){let n,o,r;for(n=0,o=i.length;n<o;++n)if(r=i[n],r!==void 0&&r!==void 0)return r}function Yr(i,t,e){const{min:s,max:n}=i,o=_n(t,(n-s)/2),r=(a,l)=>e&&a===0?0:a+l;return{min:r(s,-Math.abs(o)),max:r(n,o)}}function zt(i,t){return Object.assign(Object.create(i),t)}function Hi(i,t=[""],e,s,n=()=>i[0]){const o=e||i;typeof s>"u"&&(s=On("_fallback",i));const r={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:i,_rootScopes:o,_fallback:s,_getTarget:n,override:a=>Hi([a,...i],t,o,s)};return new Proxy(r,{deleteProperty(a,l){return delete a[l],delete a._keys,delete i[0][l],!0},get(a,l){return En(a,l,()=>ia(l,t,i,a))},getOwnPropertyDescriptor(a,l){return Reflect.getOwnPropertyDescriptor(a._scopes[0],l)},getPrototypeOf(){return Reflect.getPrototypeOf(i[0])},has(a,l){return us(a).includes(l)},ownKeys(a){return us(a)},set(a,l,c){const d=a._storage||(a._storage=n());return a[l]=d[l]=c,delete a._keys,!0}})}function Ut(i,t,e,s){const n={_cacheable:!1,_proxy:i,_context:t,_subProxy:e,_stack:new Set,_descriptors:In(i,s),setContext:o=>Ut(i,o,e,s),override:o=>Ut(i.override(o),t,e,s)};return new Proxy(n,{deleteProperty(o,r){return delete o[r],delete i[r],!0},get(o,r,a){return En(o,r,()=>Kr(o,r,a))},getOwnPropertyDescriptor(o,r){return o._descriptors.allKeys?Reflect.has(i,r)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(i,r)},getPrototypeOf(){return Reflect.getPrototypeOf(i)},has(o,r){return Reflect.has(i,r)},ownKeys(){return Reflect.ownKeys(i)},set(o,r,a){return i[r]=a,delete o[r],!0}})}function In(i,t={scriptable:!0,indexable:!0}){const{_scriptable:e=t.scriptable,_indexable:s=t.indexable,_allKeys:n=t.allKeys}=i;return{allKeys:n,scriptable:e,indexable:s,isScriptable:St(e)?e:()=>e,isIndexable:St(s)?s:()=>s}}const Xr=(i,t)=>i?i+Oi(t):t,Wi=(i,t)=>E(t)&&i!=="adapters"&&(Object.getPrototypeOf(t)===null||t.constructor===Object);function En(i,t,e){if(Object.prototype.hasOwnProperty.call(i,t)||t==="constructor")return i[t];const s=e();return i[t]=s,s}function Kr(i,t,e){const{_proxy:s,_context:n,_subProxy:o,_descriptors:r}=i;let a=s[t];return St(a)&&r.isScriptable(t)&&(a=Zr(t,a,i,e)),V(a)&&a.length&&(a=Qr(t,a,i,r.isIndexable)),Wi(t,a)&&(a=Ut(a,n,o&&o[t],r)),a}function Zr(i,t,e,s){const{_proxy:n,_context:o,_subProxy:r,_stack:a}=e;if(a.has(i))throw new Error("Recursion detected: "+Array.from(a).join("->")+"->"+i);a.add(i);let l=t(o,r||s);return a.delete(i),Wi(i,l)&&(l=ji(n._scopes,n,i,l)),l}function Qr(i,t,e,s){const{_proxy:n,_context:o,_subProxy:r,_descriptors:a}=e;if(typeof o.index<"u"&&s(i))return t[o.index%t.length];if(E(t[0])){const l=t,c=n._scopes.filter(d=>d!==l);t=[];for(const d of l){const h=ji(c,n,i,d);t.push(Ut(h,o,r&&r[i],a))}}return t}function Fn(i,t,e){return St(i)?i(t,e):i}const Jr=(i,t)=>i===!0?t:typeof i=="string"?ve(t,i):void 0;function ta(i,t,e,s,n){for(const o of t){const r=Jr(e,o);if(r){i.add(r);const a=Fn(r._fallback,e,n);if(typeof a<"u"&&a!==e&&a!==s)return a}else if(r===!1&&typeof s<"u"&&e!==s)return null}return!1}function ji(i,t,e,s){const n=t._rootScopes,o=Fn(t._fallback,e,s),r=[...i,...n],a=new Set;a.add(s);let l=hs(a,r,e,o||e,s);return l===null||typeof o<"u"&&o!==e&&(l=hs(a,r,o,l,s),l===null)?!1:Hi(Array.from(a),[""],n,o,()=>ea(t,e,s))}function hs(i,t,e,s,n){for(;e;)e=ta(i,t,e,s,n);return e}function ea(i,t,e){const s=i._getTarget();t in s||(s[t]={});const n=s[t];return V(n)&&E(e)?e:n||{}}function ia(i,t,e,s){let n;for(const o of t)if(n=On(Xr(o,i),e),typeof n<"u")return Wi(i,n)?ji(e,s,i,n):n}function On(i,t){for(const e of t){if(!e)continue;const s=e[i];if(typeof s<"u")return s}}function us(i){let t=i._keys;return t||(t=i._keys=sa(i._scopes)),t}function sa(i){const t=new Set;for(const e of i)for(const s of Object.keys(e).filter(n=>!n.startsWith("_")))t.add(s);return Array.from(t)}const na=Number.EPSILON||1e-14,qt=(i,t)=>t<i.length&&!i[t].skip&&i[t],$n=i=>i==="x"?"y":"x";function oa(i,t,e,s){const n=i.skip?t:i,o=t,r=e.skip?t:e,a=xi(o,n),l=xi(r,o);let c=a/(a+l),d=l/(a+l);c=isNaN(c)?0:c,d=isNaN(d)?0:d;const h=s*c,u=s*d;return{previous:{x:o.x-h*(r.x-n.x),y:o.y-h*(r.y-n.y)},next:{x:o.x+u*(r.x-n.x),y:o.y+u*(r.y-n.y)}}}function ra(i,t,e){const s=i.length;let n,o,r,a,l,c=qt(i,0);for(let d=0;d<s-1;++d)if(l=c,c=qt(i,d+1),!(!l||!c)){if(de(t[d],0,na)){e[d]=e[d+1]=0;continue}n=e[d]/t[d],o=e[d+1]/t[d],a=Math.pow(n,2)+Math.pow(o,2),!(a<=9)&&(r=3/Math.sqrt(a),e[d]=n*r*t[d],e[d+1]=o*r*t[d])}}function aa(i,t,e="x"){const s=$n(e),n=i.length;let o,r,a,l=qt(i,0);for(let c=0;c<n;++c){if(r=a,a=l,l=qt(i,c+1),!a)continue;const d=a[e],h=a[s];r&&(o=(d-r[e])/3,a[`cp1${e}`]=d-o,a[`cp1${s}`]=h-o*t[c]),l&&(o=(l[e]-d)/3,a[`cp2${e}`]=d+o,a[`cp2${s}`]=h+o*t[c])}}function la(i,t="x"){const e=$n(t),s=i.length,n=Array(s).fill(0),o=Array(s);let r,a,l,c=qt(i,0);for(r=0;r<s;++r)if(a=l,l=c,c=qt(i,r+1),!!l){if(c){const d=c[t]-l[t];n[r]=d!==0?(c[e]-l[e])/d:0}o[r]=a?c?Gt(n[r-1])!==Gt(n[r])?0:(n[r-1]+n[r])/2:n[r-1]:n[r]}ra(i,n,o),aa(i,o,t)}function Pe(i,t,e){return Math.max(Math.min(i,e),t)}function ca(i,t){let e,s,n,o,r,a=xe(i[0],t);for(e=0,s=i.length;e<s;++e)r=o,o=a,a=e<s-1&&xe(i[e+1],t),o&&(n=i[e],r&&(n.cp1x=Pe(n.cp1x,t.left,t.right),n.cp1y=Pe(n.cp1y,t.top,t.bottom)),a&&(n.cp2x=Pe(n.cp2x,t.left,t.right),n.cp2y=Pe(n.cp2y,t.top,t.bottom)))}function da(i,t,e,s,n){let o,r,a,l;if(t.spanGaps&&(i=i.filter(c=>!c.skip)),t.cubicInterpolationMode==="monotone")la(i,n);else{let c=s?i[i.length-1]:i[0];for(o=0,r=i.length;o<r;++o)a=i[o],l=oa(c,a,i[Math.min(o+1,r-(s?0:1))%r],t.tension),a.cp1x=l.previous.x,a.cp1y=l.previous.y,a.cp2x=l.next.x,a.cp2y=l.next.y,c=a}t.capBezierPoints&&ca(i,e)}function Vi(){return typeof window<"u"&&typeof document<"u"}function Gi(i){let t=i.parentNode;return t&&t.toString()==="[object ShadowRoot]"&&(t=t.host),t}function Ye(i,t,e){let s;return typeof i=="string"?(s=parseInt(i,10),i.indexOf("%")!==-1&&(s=s/100*t.parentNode[e])):s=i,s}const ti=i=>i.ownerDocument.defaultView.getComputedStyle(i,null);function ha(i,t){return ti(i).getPropertyValue(t)}const ua=["top","right","bottom","left"];function Ot(i,t,e){const s={};e=e?"-"+e:"";for(let n=0;n<4;n++){const o=ua[n];s[o]=parseFloat(i[t+"-"+o+e])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}const fa=(i,t,e)=>(i>0||t>0)&&(!e||!e.shadowRoot);function pa(i,t){const e=i.touches,s=e&&e.length?e[0]:i,{offsetX:n,offsetY:o}=s;let r=!1,a,l;if(fa(n,o,i.target))a=n,l=o;else{const c=t.getBoundingClientRect();a=s.clientX-c.left,l=s.clientY-c.top,r=!0}return{x:a,y:l,box:r}}function Pt(i,t){if("native"in i)return i;const{canvas:e,currentDevicePixelRatio:s}=t,n=ti(e),o=n.boxSizing==="border-box",r=Ot(n,"padding"),a=Ot(n,"border","width"),{x:l,y:c,box:d}=pa(i,e),h=r.left+(d&&a.left),u=r.top+(d&&a.top);let{width:f,height:m}=t;return o&&(f-=r.width+a.width,m-=r.height+a.height),{x:Math.round((l-h)/f*e.width/s),y:Math.round((c-u)/m*e.height/s)}}function ga(i,t,e){let s,n;if(t===void 0||e===void 0){const o=i&&Gi(i);if(!o)t=i.clientWidth,e=i.clientHeight;else{const r=o.getBoundingClientRect(),a=ti(o),l=Ot(a,"border","width"),c=Ot(a,"padding");t=r.width-c.width-l.width,e=r.height-c.height-l.height,s=Ye(a.maxWidth,o,"clientWidth"),n=Ye(a.maxHeight,o,"clientHeight")}}return{width:t,height:e,maxWidth:s||qe,maxHeight:n||qe}}const xt=i=>Math.round(i*10)/10;function ma(i,t,e,s){const n=ti(i),o=Ot(n,"margin"),r=Ye(n.maxWidth,i,"clientWidth")||qe,a=Ye(n.maxHeight,i,"clientHeight")||qe,l=ga(i,t,e);let{width:c,height:d}=l;if(n.boxSizing==="content-box"){const u=Ot(n,"border","width"),f=Ot(n,"padding");c-=f.width+u.width,d-=f.height+u.height}return c=Math.max(0,c-o.width),d=Math.max(0,s?c/s:d-o.height),c=xt(Math.min(c,r,l.maxWidth)),d=xt(Math.min(d,a,l.maxHeight)),c&&!d&&(d=xt(c/2)),(t!==void 0||e!==void 0)&&s&&l.height&&d>l.height&&(d=l.height,c=xt(Math.floor(d*s))),{width:c,height:d}}function fs(i,t,e){const s=t||1,n=xt(i.height*s),o=xt(i.width*s);i.height=xt(i.height),i.width=xt(i.width);const r=i.canvas;return r.style&&(e||!r.style.height&&!r.style.width)&&(r.style.height=`${i.height}px`,r.style.width=`${i.width}px`),i.currentDevicePixelRatio!==s||r.height!==n||r.width!==o?(i.currentDevicePixelRatio=s,r.height=n,r.width=o,i.ctx.setTransform(s,0,0,s,0,0),!0):!1}const va=function(){let i=!1;try{const t={get passive(){return i=!0,!1}};Vi()&&(window.addEventListener("test",null,t),window.removeEventListener("test",null,t))}catch{}return i}();function ps(i,t){const e=ha(i,t),s=e&&e.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function Dt(i,t,e,s){return{x:i.x+e*(t.x-i.x),y:i.y+e*(t.y-i.y)}}function ba(i,t,e,s){return{x:i.x+e*(t.x-i.x),y:s==="middle"?e<.5?i.y:t.y:s==="after"?e<1?i.y:t.y:e>0?t.y:i.y}}function ya(i,t,e,s){const n={x:i.cp2x,y:i.cp2y},o={x:t.cp1x,y:t.cp1y},r=Dt(i,n,e),a=Dt(n,o,e),l=Dt(o,t,e),c=Dt(r,a,e),d=Dt(a,l,e);return Dt(c,d,e)}const xa=function(i,t){return{x(e){return i+i+t-e},setWidth(e){t=e},textAlign(e){return e==="center"?e:e==="right"?"left":"right"},xPlus(e,s){return e-s},leftForLtr(e,s){return e-s}}},wa=function(){return{x(i){return i},setWidth(i){},textAlign(i){return i},xPlus(i,t){return i+t},leftForLtr(i,t){return i}}};function jt(i,t,e){return i?xa(t,e):wa()}function zn(i,t){let e,s;(t==="ltr"||t==="rtl")&&(e=i.canvas.style,s=[e.getPropertyValue("direction"),e.getPropertyPriority("direction")],e.setProperty("direction",t,"important"),i.prevTextDirection=s)}function Rn(i,t){t!==void 0&&(delete i.prevTextDirection,i.canvas.style.setProperty("direction",t[0],t[1]))}function Bn(i){return i==="angle"?{between:ye,compare:br,normalize:J}:{between:Et,compare:(t,e)=>t-e,normalize:t=>t}}function gs({start:i,end:t,count:e,loop:s,style:n}){return{start:i%e,end:t%e,loop:s&&(t-i+1)%e===0,style:n}}function ka(i,t,e){const{property:s,start:n,end:o}=e,{between:r,normalize:a}=Bn(s),l=t.length;let{start:c,end:d,loop:h}=i,u,f;if(h){for(c+=l,d+=l,u=0,f=l;u<f&&r(a(t[c%l][s]),n,o);++u)c--,d--;c%=l,d%=l}return d<c&&(d+=l),{start:c,end:d,loop:h,style:i.style}}function Nn(i,t,e){if(!e)return[i];const{property:s,start:n,end:o}=e,r=t.length,{compare:a,between:l,normalize:c}=Bn(s),{start:d,end:h,loop:u,style:f}=ka(i,t,e),m=[];let p=!1,g=null,v,w,S;const k=()=>l(n,S,v)&&a(n,S)!==0,y=()=>a(o,v)===0||l(o,S,v),M=()=>p||k(),b=()=>!p||y();for(let x=d,C=d;x<=h;++x)w=t[x%r],!w.skip&&(v=c(w[s]),v!==S&&(p=l(v,n,o),g===null&&M()&&(g=a(v,n)===0?x:C),g!==null&&b()&&(m.push(gs({start:g,end:x,loop:u,count:r,style:f})),g=null),C=x,S=v));return g!==null&&m.push(gs({start:g,end:h,loop:u,count:r,style:f})),m}function Hn(i,t){const e=[],s=i.segments;for(let n=0;n<s.length;n++){const o=Nn(s[n],i.points,t);o.length&&e.push(...o)}return e}function _a(i,t,e,s){let n=0,o=t-1;if(e&&!s)for(;n<t&&!i[n].skip;)n++;for(;n<t&&i[n].skip;)n++;for(n%=t,e&&(o+=n);o>n&&i[o%t].skip;)o--;return o%=t,{start:n,end:o}}function Sa(i,t,e,s){const n=i.length,o=[];let r=t,a=i[t],l;for(l=t+1;l<=e;++l){const c=i[l%n];c.skip||c.stop?a.skip||(s=!1,o.push({start:t%n,end:(l-1)%n,loop:s}),t=r=c.stop?l:null):(r=l,a.skip&&(t=l)),a=c}return r!==null&&o.push({start:t%n,end:r%n,loop:s}),o}function Ma(i,t){const e=i.points,s=i.options.spanGaps,n=e.length;if(!n)return[];const o=!!i._loop,{start:r,end:a}=_a(e,n,o,s);if(s===!0)return ms(i,[{start:r,end:a,loop:o}],e,t);const l=a<r?a+n:a,c=!!i._fullLoop&&r===0&&a===n-1;return ms(i,Sa(e,r,l,c),e,t)}function ms(i,t,e,s){return!s||!s.setContext||!e?t:Ca(i,t,e,s)}function Ca(i,t,e,s){const n=i._chart.getContext(),o=vs(i.options),{_datasetIndex:r,options:{spanGaps:a}}=i,l=e.length,c=[];let d=o,h=t[0].start,u=h;function f(m,p,g,v){const w=a?-1:1;if(m!==p){for(m+=l;e[m%l].skip;)m-=w;for(;e[p%l].skip;)p+=w;m%l!==p%l&&(c.push({start:m%l,end:p%l,loop:g,style:v}),d=v,h=p%l)}}for(const m of t){h=a?h:m.start;let p=e[h%l],g;for(u=h+1;u<=m.end;u++){const v=e[u%l];g=vs(s.setContext(zt(n,{type:"segment",p0:p,p1:v,p0DataIndex:(u-1)%l,p1DataIndex:u%l,datasetIndex:r}))),Ta(g,d)&&f(h,u-1,m.loop,d),p=v,d=g}h<u-1&&f(h,u-1,m.loop,d)}return c}function vs(i){return{backgroundColor:i.backgroundColor,borderCapStyle:i.borderCapStyle,borderDash:i.borderDash,borderDashOffset:i.borderDashOffset,borderJoinStyle:i.borderJoinStyle,borderWidth:i.borderWidth,borderColor:i.borderColor}}function Ta(i,t){if(!t)return!1;const e=[],s=function(n,o){return Ri(o)?(e.includes(o)||e.push(o),e.indexOf(o)):o};return JSON.stringify(i,s)!==JSON.stringify(t,s)}function De(i,t,e){return i.options.clip?i[e]:t[e]}function Aa(i,t){const{xScale:e,yScale:s}=i;return e&&s?{left:De(e,t,"left"),right:De(e,t,"right"),top:De(s,t,"top"),bottom:De(s,t,"bottom")}:t}function Wn(i,t){const e=t._clip;if(e.disabled)return!1;const s=Aa(t,i.chartArea);return{left:e.left===!1?0:s.left-(e.left===!0?0:e.left),right:e.right===!1?i.width:s.right+(e.right===!0?0:e.right),top:e.top===!1?0:s.top-(e.top===!0?0:e.top),bottom:e.bottom===!1?i.height:s.bottom+(e.bottom===!0?0:e.bottom)}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class La{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,e,s,n){const o=e.listeners[n],r=e.duration;o.forEach(a=>a({chart:t,initial:e.initial,numSteps:r,currentStep:Math.min(s-e.start,r)}))}_refresh(){this._request||(this._running=!0,this._request=An.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let e=0;this._charts.forEach((s,n)=>{if(!s.running||!s.items.length)return;const o=s.items;let r=o.length-1,a=!1,l;for(;r>=0;--r)l=o[r],l._active?(l._total>s.duration&&(s.duration=l._total),l.tick(t),a=!0):(o[r]=o[o.length-1],o.pop());a&&(n.draw(),this._notify(n,s,t,"progress")),o.length||(s.running=!1,this._notify(n,s,t,"complete"),s.initial=!1),e+=o.length}),this._lastDate=t,e===0&&(this._running=!1)}_getAnims(t){const e=this._charts;let s=e.get(t);return s||(s={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},e.set(t,s)),s}listen(t,e,s){this._getAnims(t).listeners[e].push(s)}add(t,e){!e||!e.length||this._getAnims(t).items.push(...e)}has(t){return this._getAnims(t).items.length>0}start(t){const e=this._charts.get(t);e&&(e.running=!0,e.start=Date.now(),e.duration=e.items.reduce((s,n)=>Math.max(s,n._duration),0),this._refresh())}running(t){if(!this._running)return!1;const e=this._charts.get(t);return!(!e||!e.running||!e.items.length)}stop(t){const e=this._charts.get(t);if(!e||!e.items.length)return;const s=e.items;let n=s.length-1;for(;n>=0;--n)s[n].cancel();e.items=[],this._notify(t,e,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var ft=new La;const bs="transparent",Pa={boolean(i,t,e){return e>.5?t:i},color(i,t,e){const s=as(i||bs),n=s.valid&&as(t||bs);return n&&n.valid?n.mix(s,e).hexString():t},number(i,t,e){return i+(t-i)*e}};class Da{constructor(t,e,s,n){const o=e[s];n=Le([t.to,n,o,t.from]);const r=Le([t.from,o,n]);this._active=!0,this._fn=t.fn||Pa[t.type||typeof r],this._easing=he[t.easing]||he.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=e,this._prop=s,this._from=r,this._to=n,this._promises=void 0}active(){return this._active}update(t,e,s){if(this._active){this._notify(!1);const n=this._target[this._prop],o=s-this._start,r=this._duration-o;this._start=s,this._duration=Math.floor(Math.max(r,t.duration)),this._total+=o,this._loop=!!t.loop,this._to=Le([t.to,e,n,t.from]),this._from=Le([t.from,n,e])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const e=t-this._start,s=this._duration,n=this._prop,o=this._from,r=this._loop,a=this._to;let l;if(this._active=o!==a&&(r||e<s),!this._active){this._target[n]=a,this._notify(!0);return}if(e<0){this._target[n]=o;return}l=e/s%2,l=r&&l>1?2-l:l,l=this._easing(Math.min(1,Math.max(0,l))),this._target[n]=this._fn(o,a,l)}wait(){const t=this._promises||(this._promises=[]);return new Promise((e,s)=>{t.push({res:e,rej:s})})}_notify(t){const e=t?"res":"rej",s=this._promises||[];for(let n=0;n<s.length;n++)s[n][e]()}}class jn{constructor(t,e){this._chart=t,this._properties=new Map,this.configure(e)}configure(t){if(!E(t))return;const e=Object.keys(j.animation),s=this._properties;Object.getOwnPropertyNames(t).forEach(n=>{const o=t[n];if(!E(o))return;const r={};for(const a of e)r[a]=o[a];(V(o.properties)&&o.properties||[n]).forEach(a=>{(a===n||!s.has(a))&&s.set(a,r)})})}_animateOptions(t,e){const s=e.options,n=Ea(t,s);if(!n)return[];const o=this._createAnimations(n,s);return s.$shared&&Ia(t.options.$animations,s).then(()=>{t.options=s},()=>{}),o}_createAnimations(t,e){const s=this._properties,n=[],o=t.$animations||(t.$animations={}),r=Object.keys(e),a=Date.now();let l;for(l=r.length-1;l>=0;--l){const c=r[l];if(c.charAt(0)==="$")continue;if(c==="options"){n.push(...this._animateOptions(t,e));continue}const d=e[c];let h=o[c];const u=s.get(c);if(h)if(u&&h.active()){h.update(u,d,a);continue}else h.cancel();if(!u||!u.duration){t[c]=d;continue}o[c]=h=new Da(u,t,c,d),n.push(h)}return n}update(t,e){if(this._properties.size===0){Object.assign(t,e);return}const s=this._createAnimations(t,e);if(s.length)return ft.add(this._chart,s),!0}}function Ia(i,t){const e=[],s=Object.keys(t);for(let n=0;n<s.length;n++){const o=i[s[n]];o&&o.active()&&e.push(o.wait())}return Promise.all(e)}function Ea(i,t){if(!t)return;let e=i.options;if(!e){i.options=t;return}return e.$shared&&(i.options=e=Object.assign({},e,{$shared:!1,$animations:{}})),e}function ys(i,t){const e=i&&i.options||{},s=e.reverse,n=e.min===void 0?t:0,o=e.max===void 0?t:0;return{start:s?o:n,end:s?n:o}}function Fa(i,t,e){if(e===!1)return!1;const s=ys(i,e),n=ys(t,e);return{top:n.end,right:s.end,bottom:n.start,left:s.start}}function Oa(i){let t,e,s,n;return E(i)?(t=i.top,e=i.right,s=i.bottom,n=i.left):t=e=s=n=i,{top:t,right:e,bottom:s,left:n,disabled:i===!1}}function Vn(i,t){const e=[],s=i._getSortedDatasetMetas(t);let n,o;for(n=0,o=s.length;n<o;++n)e.push(s[n].index);return e}function xs(i,t,e,s={}){const n=i.keys,o=s.mode==="single";let r,a,l,c;if(t===null)return;let d=!1;for(r=0,a=n.length;r<a;++r){if(l=+n[r],l===e){if(d=!0,s.all)continue;break}c=i.values[l],X(c)&&(o||t===0||Gt(t)===Gt(c))&&(t+=c)}return!d&&!s.all?0:t}function $a(i,t){const{iScale:e,vScale:s}=t,n=e.axis==="x"?"x":"y",o=s.axis==="x"?"x":"y",r=Object.keys(i),a=new Array(r.length);let l,c,d;for(l=0,c=r.length;l<c;++l)d=r[l],a[l]={[n]:d,[o]:i[d]};return a}function di(i,t){const e=i&&i.options.stacked;return e||e===void 0&&t.stack!==void 0}function za(i,t,e){return`${i.id}.${t.id}.${e.stack||e.type}`}function Ra(i){const{min:t,max:e,minDefined:s,maxDefined:n}=i.getUserBounds();return{min:s?t:Number.NEGATIVE_INFINITY,max:n?e:Number.POSITIVE_INFINITY}}function Ba(i,t,e){const s=i[t]||(i[t]={});return s[e]||(s[e]={})}function ws(i,t,e,s){for(const n of t.getMatchingVisibleMetas(s).reverse()){const o=i[n.index];if(e&&o>0||!e&&o<0)return n.index}return null}function ks(i,t){const{chart:e,_cachedMeta:s}=i,n=e._stacks||(e._stacks={}),{iScale:o,vScale:r,index:a}=s,l=o.axis,c=r.axis,d=za(o,r,s),h=t.length;let u;for(let f=0;f<h;++f){const m=t[f],{[l]:p,[c]:g}=m,v=m._stacks||(m._stacks={});u=v[c]=Ba(n,d,p),u[a]=g,u._top=ws(u,r,!0,s.type),u._bottom=ws(u,r,!1,s.type);const w=u._visualValues||(u._visualValues={});w[a]=g}}function hi(i,t){const e=i.scales;return Object.keys(e).filter(s=>e[s].axis===t).shift()}function Na(i,t){return zt(i,{active:!1,dataset:void 0,datasetIndex:t,index:t,mode:"default",type:"dataset"})}function Ha(i,t,e){return zt(i,{active:!1,dataIndex:t,parsed:void 0,raw:void 0,element:e,index:t,mode:"default",type:"data"})}function Zt(i,t){const e=i.controller.index,s=i.vScale&&i.vScale.axis;if(s){t=t||i._parsed;for(const n of t){const o=n._stacks;if(!o||o[s]===void 0||o[s][e]===void 0)return;delete o[s][e],o[s]._visualValues!==void 0&&o[s]._visualValues[e]!==void 0&&delete o[s]._visualValues[e]}}}const ui=i=>i==="reset"||i==="none",_s=(i,t)=>t?i:Object.assign({},i),Wa=(i,t,e)=>i&&!t.hidden&&t._stacked&&{keys:Vn(e,!0),values:null};class Vt{constructor(t,e){this.chart=t,this._ctx=t.ctx,this.index=e,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=di(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&Zt(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,e=this._cachedMeta,s=this.getDataset(),n=(h,u,f,m)=>h==="x"?u:h==="r"?m:f,o=e.xAxisID=I(s.xAxisID,hi(t,"x")),r=e.yAxisID=I(s.yAxisID,hi(t,"y")),a=e.rAxisID=I(s.rAxisID,hi(t,"r")),l=e.indexAxis,c=e.iAxisID=n(l,o,r,a),d=e.vAxisID=n(l,r,o,a);e.xScale=this.getScaleForId(o),e.yScale=this.getScaleForId(r),e.rScale=this.getScaleForId(a),e.iScale=this.getScaleForId(c),e.vScale=this.getScaleForId(d)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const e=this._cachedMeta;return t===e.iScale?e.vScale:e.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&ns(this._data,this),t._stacked&&Zt(t)}_dataCheck(){const t=this.getDataset(),e=t.data||(t.data=[]),s=this._data;if(E(e)){const n=this._cachedMeta;this._data=$a(e,n)}else if(s!==e){if(s){ns(s,this);const n=this._cachedMeta;Zt(n),n._parsed=[]}e&&Object.isExtensible(e)&&kr(e,this),this._syncList=[],this._data=e}}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const e=this._cachedMeta,s=this.getDataset();let n=!1;this._dataCheck();const o=e._stacked;e._stacked=di(e.vScale,e),e.stack!==s.stack&&(n=!0,Zt(e),e.stack=s.stack),this._resyncElements(t),(n||o!==e._stacked)&&(ks(this,e._parsed),e._stacked=di(e.vScale,e))}configure(){const t=this.chart.config,e=t.datasetScopeKeys(this._type),s=t.getOptionScopes(this.getDataset(),e,!0);this.options=t.createResolver(s,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,e){const{_cachedMeta:s,_data:n}=this,{iScale:o,_stacked:r}=s,a=o.axis;let l=t===0&&e===n.length?!0:s._sorted,c=t>0&&s._parsed[t-1],d,h,u;if(this._parsing===!1)s._parsed=n,s._sorted=!0,u=n;else{V(n[t])?u=this.parseArrayData(s,n,t,e):E(n[t])?u=this.parseObjectData(s,n,t,e):u=this.parsePrimitiveData(s,n,t,e);const f=()=>h[a]===null||c&&h[a]<c[a];for(d=0;d<e;++d)s._parsed[d+t]=h=u[d],l&&(f()&&(l=!1),c=h);s._sorted=l}r&&ks(this,u)}parsePrimitiveData(t,e,s,n){const{iScale:o,vScale:r}=t,a=o.axis,l=r.axis,c=o.getLabels(),d=o===r,h=new Array(n);let u,f,m;for(u=0,f=n;u<f;++u)m=u+s,h[u]={[a]:d||o.parse(c[m],m),[l]:r.parse(e[m],m)};return h}parseArrayData(t,e,s,n){const{xScale:o,yScale:r}=t,a=new Array(n);let l,c,d,h;for(l=0,c=n;l<c;++l)d=l+s,h=e[d],a[l]={x:o.parse(h[0],d),y:r.parse(h[1],d)};return a}parseObjectData(t,e,s,n){const{xScale:o,yScale:r}=t,{xAxisKey:a="x",yAxisKey:l="y"}=this._parsing,c=new Array(n);let d,h,u,f;for(d=0,h=n;d<h;++d)u=d+s,f=e[u],c[d]={x:o.parse(ve(f,a),u),y:r.parse(ve(f,l),u)};return c}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,e,s){const n=this.chart,o=this._cachedMeta,r=e[t.axis],a={keys:Vn(n,!0),values:e._stacks[t.axis]._visualValues};return xs(a,r,o.index,{mode:s})}updateRangeFromParsed(t,e,s,n){const o=s[e.axis];let r=o===null?NaN:o;const a=n&&s._stacks[e.axis];n&&a&&(n.values=a,r=xs(n,o,this._cachedMeta.index)),t.min=Math.min(t.min,r),t.max=Math.max(t.max,r)}getMinMax(t,e){const s=this._cachedMeta,n=s._parsed,o=s._sorted&&t===s.iScale,r=n.length,a=this._getOtherScale(t),l=Wa(e,s,this.chart),c={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:d,max:h}=Ra(a);let u,f;function m(){f=n[u];const p=f[a.axis];return!X(f[t.axis])||d>p||h<p}for(u=0;u<r&&!(!m()&&(this.updateRangeFromParsed(c,t,f,l),o));++u);if(o){for(u=r-1;u>=0;--u)if(!m()){this.updateRangeFromParsed(c,t,f,l);break}}return c}getAllParsedValues(t){const e=this._cachedMeta._parsed,s=[];let n,o,r;for(n=0,o=e.length;n<o;++n)r=e[n][t.axis],X(r)&&s.push(r);return s}getMaxOverflow(){return!1}getLabelAndValue(t){const e=this._cachedMeta,s=e.iScale,n=e.vScale,o=this.getParsed(t);return{label:s?""+s.getLabelForValue(o[s.axis]):"",value:n?""+n.getLabelForValue(o[n.axis]):""}}_update(t){const e=this._cachedMeta;this.update(t||"default"),e._clip=Oa(I(this.options.clip,Fa(e.xScale,e.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,e=this.chart,s=this._cachedMeta,n=s.data||[],o=e.chartArea,r=[],a=this._drawStart||0,l=this._drawCount||n.length-a,c=this.options.drawActiveElementsOnTop;let d;for(s.dataset&&s.dataset.draw(t,o,a,l),d=a;d<a+l;++d){const h=n[d];h.hidden||(h.active&&c?r.push(h):h.draw(t,o))}for(d=0;d<r.length;++d)r[d].draw(t,o)}getStyle(t,e){const s=e?"active":"default";return t===void 0&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(s):this.resolveDataElementOptions(t||0,s)}getContext(t,e,s){const n=this.getDataset();let o;if(t>=0&&t<this._cachedMeta.data.length){const r=this._cachedMeta.data[t];o=r.$context||(r.$context=Ha(this.getContext(),t,r)),o.parsed=this.getParsed(t),o.raw=n.data[t],o.index=o.dataIndex=t}else o=this.$context||(this.$context=Na(this.chart.getContext(),this.index)),o.dataset=n,o.index=o.datasetIndex=this.index;return o.active=!!e,o.mode=s,o}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,e){return this._resolveElementOptions(this.dataElementType.id,e,t)}_resolveElementOptions(t,e="default",s){const n=e==="active",o=this._cachedDataOpts,r=t+"-"+e,a=o[r],l=this.enableOptionSharing&&Ue(s);if(a)return _s(a,l);const c=this.chart.config,d=c.datasetElementScopeKeys(this._type,t),h=n?[`${t}Hover`,"hover",t,""]:[t,""],u=c.getOptionScopes(this.getDataset(),d),f=Object.keys(j.elements[t]),m=()=>this.getContext(s,n,e),p=c.resolveNamedOptions(u,f,m,h);return p.$shared&&(p.$shared=l,o[r]=Object.freeze(_s(p,l))),p}_resolveAnimations(t,e,s){const n=this.chart,o=this._cachedDataOpts,r=`animation-${e}`,a=o[r];if(a)return a;let l;if(n.options.animation!==!1){const d=this.chart.config,h=d.datasetAnimationScopeKeys(this._type,e),u=d.getOptionScopes(this.getDataset(),h);l=d.createResolver(u,this.getContext(t,s,e))}const c=new jn(n,l&&l.animations);return l&&l._cacheable&&(o[r]=Object.freeze(c)),c}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,e){return!e||ui(t)||this.chart._animationsDisabled}_getSharedOptions(t,e){const s=this.resolveDataElementOptions(t,e),n=this._sharedOptions,o=this.getSharedOptions(s),r=this.includeOptions(e,o)||o!==n;return this.updateSharedOptions(o,e,s),{sharedOptions:o,includeOptions:r}}updateElement(t,e,s,n){ui(n)?Object.assign(t,s):this._resolveAnimations(e,n).update(t,s)}updateSharedOptions(t,e,s){t&&!ui(e)&&this._resolveAnimations(void 0,e).update(t,s)}_setStyle(t,e,s,n){t.active=n;const o=this.getStyle(e,n);this._resolveAnimations(e,s,n).update(t,{options:!n&&this.getSharedOptions(o)||o})}removeHoverStyle(t,e,s){this._setStyle(t,s,"active",!1)}setHoverStyle(t,e,s){this._setStyle(t,s,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const e=this._data,s=this._cachedMeta.data;for(const[a,l,c]of this._syncList)this[a](l,c);this._syncList=[];const n=s.length,o=e.length,r=Math.min(o,n);r&&this.parse(0,r),o>n?this._insertElements(n,o-n,t):o<n&&this._removeElements(o,n-o)}_insertElements(t,e,s=!0){const n=this._cachedMeta,o=n.data,r=t+e;let a;const l=c=>{for(c.length+=e,a=c.length-1;a>=r;a--)c[a]=c[a-e]};for(l(o),a=t;a<r;++a)o[a]=new this.dataElementType;this._parsing&&l(n._parsed),this.parse(t,e),s&&this.updateElements(o,t,e,"reset")}updateElements(t,e,s,n){}_removeElements(t,e){const s=this._cachedMeta;if(this._parsing){const n=s._parsed.splice(t,e);s._stacked&&Zt(s,n)}s.data.splice(t,e)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[e,s,n]=t;this[e](s,n)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,e){e&&this._sync(["_removeElements",t,e]);const s=arguments.length-2;s&&this._sync(["_insertElements",t,s])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}P(Vt,"defaults",{}),P(Vt,"datasetElementType",null),P(Vt,"dataElementType",null);function ja(i,t,e){let s=1,n=1,o=0,r=0;if(t<W){const a=i,l=a+t,c=Math.cos(a),d=Math.sin(a),h=Math.cos(l),u=Math.sin(l),f=(S,k,y)=>ye(S,a,l,!0)?1:Math.max(k,k*e,y,y*e),m=(S,k,y)=>ye(S,a,l,!0)?-1:Math.min(k,k*e,y,y*e),p=f(0,c,h),g=f(G,d,u),v=m(z,c,h),w=m(z+G,d,u);s=(p-v)/2,n=(g-w)/2,o=-(p+v)/2,r=-(g+w)/2}return{ratioX:s,ratioY:n,offsetX:o,offsetY:r}}class ne extends Vt{constructor(t,e){super(t,e),this.enableOptionSharing=!0,this.innerRadius=void 0,this.outerRadius=void 0,this.offsetX=void 0,this.offsetY=void 0}linkScales(){}parse(t,e){const s=this.getDataset().data,n=this._cachedMeta;if(this._parsing===!1)n._parsed=s;else{let o=l=>+s[l];if(E(s[t])){const{key:l="value"}=this._parsing;o=c=>+ve(s[c],l)}let r,a;for(r=t,a=t+e;r<a;++r)n._parsed[r]=o(r)}}_getRotation(){return vt(this.options.rotation-90)}_getCircumference(){return vt(this.options.circumference)}_getRotationExtents(){let t=W,e=-W;for(let s=0;s<this.chart.data.datasets.length;++s)if(this.chart.isDatasetVisible(s)&&this.chart.getDatasetMeta(s).type===this._type){const n=this.chart.getDatasetMeta(s).controller,o=n._getRotation(),r=n._getCircumference();t=Math.min(t,o),e=Math.max(e,o+r)}return{rotation:t,circumference:e-t}}update(t){const e=this.chart,{chartArea:s}=e,n=this._cachedMeta,o=n.data,r=this.getMaxBorderWidth()+this.getMaxOffset(o)+this.options.spacing,a=Math.max((Math.min(s.width,s.height)-r)/2,0),l=Math.min(or(this.options.cutout,a),1),c=this._getRingWeight(this.index),{circumference:d,rotation:h}=this._getRotationExtents(),{ratioX:u,ratioY:f,offsetX:m,offsetY:p}=ja(h,d,l),g=(s.width-r)/u,v=(s.height-r)/f,w=Math.max(Math.min(g,v)/2,0),S=_n(this.options.radius,w),k=Math.max(S*l,0),y=(S-k)/this._getVisibleDatasetWeightTotal();this.offsetX=m*S,this.offsetY=p*S,n.total=this.calculateTotal(),this.outerRadius=S-y*this._getRingWeightOffset(this.index),this.innerRadius=Math.max(this.outerRadius-y*c,0),this.updateElements(o,0,o.length,t)}_circumference(t,e){const s=this.options,n=this._cachedMeta,o=this._getCircumference();return e&&s.animation.animateRotate||!this.chart.getDataVisibility(t)||n._parsed[t]===null||n.data[t].hidden?0:this.calculateCircumference(n._parsed[t]*o/W)}updateElements(t,e,s,n){const o=n==="reset",r=this.chart,a=r.chartArea,c=r.options.animation,d=(a.left+a.right)/2,h=(a.top+a.bottom)/2,u=o&&c.animateScale,f=u?0:this.innerRadius,m=u?0:this.outerRadius,{sharedOptions:p,includeOptions:g}=this._getSharedOptions(e,n);let v=this._getRotation(),w;for(w=0;w<e;++w)v+=this._circumference(w,o);for(w=e;w<e+s;++w){const S=this._circumference(w,o),k=t[w],y={x:d+this.offsetX,y:h+this.offsetY,startAngle:v,endAngle:v+S,circumference:S,outerRadius:m,innerRadius:f};g&&(y.options=p||this.resolveDataElementOptions(w,k.active?"active":n)),v+=S,this.updateElement(k,w,y,n)}}calculateTotal(){const t=this._cachedMeta,e=t.data;let s=0,n;for(n=0;n<e.length;n++){const o=t._parsed[n];o!==null&&!isNaN(o)&&this.chart.getDataVisibility(n)&&!e[n].hidden&&(s+=Math.abs(o))}return s}calculateCircumference(t){const e=this._cachedMeta.total;return e>0&&!isNaN(t)?W*(Math.abs(t)/e):0}getLabelAndValue(t){const e=this._cachedMeta,s=this.chart,n=s.data.labels||[],o=Bi(e._parsed[t],s.options.locale);return{label:n[t]||"",value:o}}getMaxBorderWidth(t){let e=0;const s=this.chart;let n,o,r,a,l;if(!t){for(n=0,o=s.data.datasets.length;n<o;++n)if(s.isDatasetVisible(n)){r=s.getDatasetMeta(n),t=r.data,a=r.controller;break}}if(!t)return 0;for(n=0,o=t.length;n<o;++n)l=a.resolveDataElementOptions(n),l.borderAlign!=="inner"&&(e=Math.max(e,l.borderWidth||0,l.hoverBorderWidth||0));return e}getMaxOffset(t){let e=0;for(let s=0,n=t.length;s<n;++s){const o=this.resolveDataElementOptions(s);e=Math.max(e,o.offset||0,o.hoverOffset||0)}return e}_getRingWeightOffset(t){let e=0;for(let s=0;s<t;++s)this.chart.isDatasetVisible(s)&&(e+=this._getRingWeight(s));return e}_getRingWeight(t){return Math.max(I(this.chart.data.datasets[t].weight,1),0)}_getVisibleDatasetWeightTotal(){return this._getRingWeightOffset(this.chart.data.datasets.length)||1}}P(ne,"id","doughnut"),P(ne,"defaults",{datasetElementType:!1,dataElementType:"arc",animation:{animateRotate:!0,animateScale:!1},animations:{numbers:{type:"number",properties:["circumference","endAngle","innerRadius","outerRadius","startAngle","x","y","offset","borderWidth","spacing"]}},cutout:"50%",rotation:0,circumference:360,radius:"100%",spacing:0,indexAxis:"r"}),P(ne,"descriptors",{_scriptable:t=>t!=="spacing",_indexable:t=>t!=="spacing"&&!t.startsWith("borderDash")&&!t.startsWith("hoverBorderDash")}),P(ne,"overrides",{aspectRatio:1,plugins:{legend:{labels:{generateLabels(t){const e=t.data,{labels:{pointStyle:s,textAlign:n,color:o,useBorderRadius:r,borderRadius:a}}=t.legend.options;return e.labels.length&&e.datasets.length?e.labels.map((l,c)=>{const h=t.getDatasetMeta(0).controller.getStyle(c);return{text:l,fillStyle:h.backgroundColor,fontColor:o,hidden:!t.getDataVisibility(c),lineDash:h.borderDash,lineDashOffset:h.borderDashOffset,lineJoin:h.borderJoinStyle,lineWidth:h.borderWidth,strokeStyle:h.borderColor,textAlign:n,pointStyle:s,borderRadius:r&&(a||h.borderRadius),index:c}}):[]}},onClick(t,e,s){s.chart.toggleDataVisibility(e.index),s.chart.update()}}}});class Re extends Vt{initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const e=this._cachedMeta,{dataset:s,data:n=[],_dataset:o}=e,r=this.chart._animationsDisabled;let{start:a,count:l}=Cr(e,n,r);this._drawStart=a,this._drawCount=l,Tr(e)&&(a=0,l=n.length),s._chart=this.chart,s._datasetIndex=this.index,s._decimated=!!o._decimated,s.points=n;const c=this.resolveDatasetElementOptions(t);this.options.showLine||(c.borderWidth=0),c.segment=this.options.segment,this.updateElement(s,void 0,{animated:!r,options:c},t),this.updateElements(n,a,l,t)}updateElements(t,e,s,n){const o=n==="reset",{iScale:r,vScale:a,_stacked:l,_dataset:c}=this._cachedMeta,{sharedOptions:d,includeOptions:h}=this._getSharedOptions(e,n),u=r.axis,f=a.axis,{spanGaps:m,segment:p}=this.options,g=be(m)?m:Number.POSITIVE_INFINITY,v=this.chart._animationsDisabled||o||n==="none",w=e+s,S=t.length;let k=e>0&&this.getParsed(e-1);for(let y=0;y<S;++y){const M=t[y],b=v?M:{};if(y<e||y>=w){b.skip=!0;continue}const x=this.getParsed(y),C=B(x[f]),T=b[u]=r.getPixelForValue(x[u],y),A=b[f]=o||C?a.getBasePixel():a.getPixelForValue(l?this.applyStack(a,x,l):x[f],y);b.skip=isNaN(T)||isNaN(A)||C,b.stop=y>0&&Math.abs(x[u]-k[u])>g,p&&(b.parsed=x,b.raw=c.data[y]),h&&(b.options=d||this.resolveDataElementOptions(y,M.active?"active":n)),v||this.updateElement(M,y,b,n),k=x}}getMaxOverflow(){const t=this._cachedMeta,e=t.dataset,s=e.options&&e.options.borderWidth||0,n=t.data||[];if(!n.length)return s;const o=n[0].size(this.resolveDataElementOptions(0)),r=n[n.length-1].size(this.resolveDataElementOptions(n.length-1));return Math.max(s,o,r)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}}P(Re,"id","line"),P(Re,"defaults",{datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1}),P(Re,"overrides",{scales:{_index_:{type:"category"},_value_:{type:"linear"}}});function Lt(){throw new Error("This method is not implemented: Check that a complete date adapter is provided.")}class Ui{constructor(t){P(this,"options");this.options=t||{}}static override(t){Object.assign(Ui.prototype,t)}init(){}formats(){return Lt()}parse(){return Lt()}format(){return Lt()}add(){return Lt()}diff(){return Lt()}startOf(){return Lt()}endOf(){return Lt()}}var Va={_date:Ui};function Ga(i,t,e,s){const{controller:n,data:o,_sorted:r}=i,a=n._cachedMeta.iScale,l=i.dataset&&i.dataset.options?i.dataset.options.spanGaps:null;if(a&&t===a.axis&&t!=="r"&&r&&o.length){const c=a._reversePixels?xr:Ft;if(s){if(n._sharedOptions){const d=o[0],h=typeof d.getRange=="function"&&d.getRange(t);if(h){const u=c(o,t,e-h),f=c(o,t,e+h);return{lo:u.lo,hi:f.hi}}}}else{const d=c(o,t,e);if(l){const{vScale:h}=n._cachedMeta,{_parsed:u}=i,f=u.slice(0,d.lo+1).reverse().findIndex(p=>!B(p[h.axis]));d.lo-=Math.max(0,f);const m=u.slice(d.hi).findIndex(p=>!B(p[h.axis]));d.hi+=Math.max(0,m)}return d}}return{lo:0,hi:o.length-1}}function ei(i,t,e,s,n){const o=i.getSortedVisibleDatasetMetas(),r=e[t];for(let a=0,l=o.length;a<l;++a){const{index:c,data:d}=o[a],{lo:h,hi:u}=Ga(o[a],t,r,n);for(let f=h;f<=u;++f){const m=d[f];m.skip||s(m,c,f)}}}function Ua(i){const t=i.indexOf("x")!==-1,e=i.indexOf("y")!==-1;return function(s,n){const o=t?Math.abs(s.x-n.x):0,r=e?Math.abs(s.y-n.y):0;return Math.sqrt(Math.pow(o,2)+Math.pow(r,2))}}function fi(i,t,e,s,n){const o=[];return!n&&!i.isPointInArea(t)||ei(i,e,t,function(a,l,c){!n&&!xe(a,i.chartArea,0)||a.inRange(t.x,t.y,s)&&o.push({element:a,datasetIndex:l,index:c})},!0),o}function qa(i,t,e,s){let n=[];function o(r,a,l){const{startAngle:c,endAngle:d}=r.getProps(["startAngle","endAngle"],s),{angle:h}=Cn(r,{x:t.x,y:t.y});ye(h,c,d)&&n.push({element:r,datasetIndex:a,index:l})}return ei(i,e,t,o),n}function Ya(i,t,e,s,n,o){let r=[];const a=Ua(e);let l=Number.POSITIVE_INFINITY;function c(d,h,u){const f=d.inRange(t.x,t.y,n);if(s&&!f)return;const m=d.getCenterPoint(n);if(!(!!o||i.isPointInArea(m))&&!f)return;const g=a(t,m);g<l?(r=[{element:d,datasetIndex:h,index:u}],l=g):g===l&&r.push({element:d,datasetIndex:h,index:u})}return ei(i,e,t,c),r}function pi(i,t,e,s,n,o){return!o&&!i.isPointInArea(t)?[]:e==="r"&&!s?qa(i,t,e,n):Ya(i,t,e,s,n,o)}function Ss(i,t,e,s,n){const o=[],r=e==="x"?"inXRange":"inYRange";let a=!1;return ei(i,e,t,(l,c,d)=>{l[r]&&l[r](t[e],n)&&(o.push({element:l,datasetIndex:c,index:d}),a=a||l.inRange(t.x,t.y,n))}),s&&!a?[]:o}var Xa={modes:{index(i,t,e,s){const n=Pt(t,i),o=e.axis||"x",r=e.includeInvisible||!1,a=e.intersect?fi(i,n,o,s,r):pi(i,n,o,!1,s,r),l=[];return a.length?(i.getSortedVisibleDatasetMetas().forEach(c=>{const d=a[0].index,h=c.data[d];h&&!h.skip&&l.push({element:h,datasetIndex:c.index,index:d})}),l):[]},dataset(i,t,e,s){const n=Pt(t,i),o=e.axis||"xy",r=e.includeInvisible||!1;let a=e.intersect?fi(i,n,o,s,r):pi(i,n,o,!1,s,r);if(a.length>0){const l=a[0].datasetIndex,c=i.getDatasetMeta(l).data;a=[];for(let d=0;d<c.length;++d)a.push({element:c[d],datasetIndex:l,index:d})}return a},point(i,t,e,s){const n=Pt(t,i),o=e.axis||"xy",r=e.includeInvisible||!1;return fi(i,n,o,s,r)},nearest(i,t,e,s){const n=Pt(t,i),o=e.axis||"xy",r=e.includeInvisible||!1;return pi(i,n,o,e.intersect,s,r)},x(i,t,e,s){const n=Pt(t,i);return Ss(i,n,"x",e.intersect,s)},y(i,t,e,s){const n=Pt(t,i);return Ss(i,n,"y",e.intersect,s)}}};const Gn=["left","top","right","bottom"];function Qt(i,t){return i.filter(e=>e.pos===t)}function Ms(i,t){return i.filter(e=>Gn.indexOf(e.pos)===-1&&e.box.axis===t)}function Jt(i,t){return i.sort((e,s)=>{const n=t?s:e,o=t?e:s;return n.weight===o.weight?n.index-o.index:n.weight-o.weight})}function Ka(i){const t=[];let e,s,n,o,r,a;for(e=0,s=(i||[]).length;e<s;++e)n=i[e],{position:o,options:{stack:r,stackWeight:a=1}}=n,t.push({index:e,box:n,pos:o,horizontal:n.isHorizontal(),weight:n.weight,stack:r&&o+r,stackWeight:a});return t}function Za(i){const t={};for(const e of i){const{stack:s,pos:n,stackWeight:o}=e;if(!s||!Gn.includes(n))continue;const r=t[s]||(t[s]={count:0,placed:0,weight:0,size:0});r.count++,r.weight+=o}return t}function Qa(i,t){const e=Za(i),{vBoxMaxWidth:s,hBoxMaxHeight:n}=t;let o,r,a;for(o=0,r=i.length;o<r;++o){a=i[o];const{fullSize:l}=a.box,c=e[a.stack],d=c&&a.stackWeight/c.weight;a.horizontal?(a.width=d?d*s:l&&t.availableWidth,a.height=n):(a.width=s,a.height=d?d*n:l&&t.availableHeight)}return e}function Ja(i){const t=Ka(i),e=Jt(t.filter(c=>c.box.fullSize),!0),s=Jt(Qt(t,"left"),!0),n=Jt(Qt(t,"right")),o=Jt(Qt(t,"top"),!0),r=Jt(Qt(t,"bottom")),a=Ms(t,"x"),l=Ms(t,"y");return{fullSize:e,leftAndTop:s.concat(o),rightAndBottom:n.concat(l).concat(r).concat(a),chartArea:Qt(t,"chartArea"),vertical:s.concat(n).concat(l),horizontal:o.concat(r).concat(a)}}function Cs(i,t,e,s){return Math.max(i[e],t[e])+Math.max(i[s],t[s])}function Un(i,t){i.top=Math.max(i.top,t.top),i.left=Math.max(i.left,t.left),i.bottom=Math.max(i.bottom,t.bottom),i.right=Math.max(i.right,t.right)}function tl(i,t,e,s){const{pos:n,box:o}=e,r=i.maxPadding;if(!E(n)){e.size&&(i[n]-=e.size);const h=s[e.stack]||{size:0,count:1};h.size=Math.max(h.size,e.horizontal?o.height:o.width),e.size=h.size/h.count,i[n]+=e.size}o.getPadding&&Un(r,o.getPadding());const a=Math.max(0,t.outerWidth-Cs(r,i,"left","right")),l=Math.max(0,t.outerHeight-Cs(r,i,"top","bottom")),c=a!==i.w,d=l!==i.h;return i.w=a,i.h=l,e.horizontal?{same:c,other:d}:{same:d,other:c}}function el(i){const t=i.maxPadding;function e(s){const n=Math.max(t[s]-i[s],0);return i[s]+=n,n}i.y+=e("top"),i.x+=e("left"),e("right"),e("bottom")}function il(i,t){const e=t.maxPadding;function s(n){const o={left:0,top:0,right:0,bottom:0};return n.forEach(r=>{o[r]=Math.max(t[r],e[r])}),o}return s(i?["left","right"]:["top","bottom"])}function oe(i,t,e,s){const n=[];let o,r,a,l,c,d;for(o=0,r=i.length,c=0;o<r;++o){a=i[o],l=a.box,l.update(a.width||t.w,a.height||t.h,il(a.horizontal,t));const{same:h,other:u}=tl(t,e,a,s);c|=h&&n.length,d=d||u,l.fullSize||n.push(a)}return c&&oe(n,t,e,s)||d}function Ie(i,t,e,s,n){i.top=e,i.left=t,i.right=t+s,i.bottom=e+n,i.width=s,i.height=n}function Ts(i,t,e,s){const n=e.padding;let{x:o,y:r}=t;for(const a of i){const l=a.box,c=s[a.stack]||{placed:0,weight:1},d=a.stackWeight/c.weight||1;if(a.horizontal){const h=t.w*d,u=c.size||l.height;Ue(c.start)&&(r=c.start),l.fullSize?Ie(l,n.left,r,e.outerWidth-n.right-n.left,u):Ie(l,t.left+c.placed,r,h,u),c.start=r,c.placed+=h,r=l.bottom}else{const h=t.h*d,u=c.size||l.width;Ue(c.start)&&(o=c.start),l.fullSize?Ie(l,o,n.top,u,e.outerHeight-n.bottom-n.top):Ie(l,o,t.top+c.placed,u,h),c.start=o,c.placed+=h,o=l.right}}t.x=o,t.y=r}var it={addBox(i,t){i.boxes||(i.boxes=[]),t.fullSize=t.fullSize||!1,t.position=t.position||"top",t.weight=t.weight||0,t._layers=t._layers||function(){return[{z:0,draw(e){t.draw(e)}}]},i.boxes.push(t)},removeBox(i,t){const e=i.boxes?i.boxes.indexOf(t):-1;e!==-1&&i.boxes.splice(e,1)},configure(i,t,e){t.fullSize=e.fullSize,t.position=e.position,t.weight=e.weight},update(i,t,e,s){if(!i)return;const n=st(i.options.layout.padding),o=Math.max(t-n.width,0),r=Math.max(e-n.height,0),a=Ja(i.boxes),l=a.vertical,c=a.horizontal;$(i.boxes,p=>{typeof p.beforeLayout=="function"&&p.beforeLayout()});const d=l.reduce((p,g)=>g.box.options&&g.box.options.display===!1?p:p+1,0)||1,h=Object.freeze({outerWidth:t,outerHeight:e,padding:n,availableWidth:o,availableHeight:r,vBoxMaxWidth:o/2/d,hBoxMaxHeight:r/2}),u=Object.assign({},n);Un(u,st(s));const f=Object.assign({maxPadding:u,w:o,h:r,x:n.left,y:n.top},n),m=Qa(l.concat(c),h);oe(a.fullSize,f,h,m),oe(l,f,h,m),oe(c,f,h,m)&&oe(l,f,h,m),el(f),Ts(a.leftAndTop,f,h,m),f.x+=f.w,f.y+=f.h,Ts(a.rightAndBottom,f,h,m),i.chartArea={left:f.left,top:f.top,right:f.left+f.w,bottom:f.top+f.h,height:f.h,width:f.w},$(a.chartArea,p=>{const g=p.box;Object.assign(g,i.chartArea),g.update(f.w,f.h,{left:0,top:0,right:0,bottom:0})})}};class qn{acquireContext(t,e){}releaseContext(t){return!1}addEventListener(t,e,s){}removeEventListener(t,e,s){}getDevicePixelRatio(){return 1}getMaximumSize(t,e,s,n){return e=Math.max(0,e||t.width),s=s||t.height,{width:e,height:Math.max(0,n?Math.floor(e/n):s)}}isAttached(t){return!0}updateConfig(t){}}class sl extends qn{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const Be="$chartjs",nl={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},As=i=>i===null||i==="";function ol(i,t){const e=i.style,s=i.getAttribute("height"),n=i.getAttribute("width");if(i[Be]={initial:{height:s,width:n,style:{display:e.display,height:e.height,width:e.width}}},e.display=e.display||"block",e.boxSizing=e.boxSizing||"border-box",As(n)){const o=ps(i,"width");o!==void 0&&(i.width=o)}if(As(s))if(i.style.height==="")i.height=i.width/(t||2);else{const o=ps(i,"height");o!==void 0&&(i.height=o)}return i}const Yn=va?{passive:!0}:!1;function rl(i,t,e){i&&i.addEventListener(t,e,Yn)}function al(i,t,e){i&&i.canvas&&i.canvas.removeEventListener(t,e,Yn)}function ll(i,t){const e=nl[i.type]||i.type,{x:s,y:n}=Pt(i,t);return{type:e,chart:t,native:i,x:s!==void 0?s:null,y:n!==void 0?n:null}}function Xe(i,t){for(const e of i)if(e===t||e.contains(t))return!0}function cl(i,t,e){const s=i.canvas,n=new MutationObserver(o=>{let r=!1;for(const a of o)r=r||Xe(a.addedNodes,s),r=r&&!Xe(a.removedNodes,s);r&&e()});return n.observe(document,{childList:!0,subtree:!0}),n}function dl(i,t,e){const s=i.canvas,n=new MutationObserver(o=>{let r=!1;for(const a of o)r=r||Xe(a.removedNodes,s),r=r&&!Xe(a.addedNodes,s);r&&e()});return n.observe(document,{childList:!0,subtree:!0}),n}const ke=new Map;let Ls=0;function Xn(){const i=window.devicePixelRatio;i!==Ls&&(Ls=i,ke.forEach((t,e)=>{e.currentDevicePixelRatio!==i&&t()}))}function hl(i,t){ke.size||window.addEventListener("resize",Xn),ke.set(i,t)}function ul(i){ke.delete(i),ke.size||window.removeEventListener("resize",Xn)}function fl(i,t,e){const s=i.canvas,n=s&&Gi(s);if(!n)return;const o=Ln((a,l)=>{const c=n.clientWidth;e(a,l),c<n.clientWidth&&e()},window),r=new ResizeObserver(a=>{const l=a[0],c=l.contentRect.width,d=l.contentRect.height;c===0&&d===0||o(c,d)});return r.observe(n),hl(i,o),r}function gi(i,t,e){e&&e.disconnect(),t==="resize"&&ul(i)}function pl(i,t,e){const s=i.canvas,n=Ln(o=>{i.ctx!==null&&e(ll(o,i))},i);return rl(s,t,n),n}class gl extends qn{acquireContext(t,e){const s=t&&t.getContext&&t.getContext("2d");return s&&s.canvas===t?(ol(t,e),s):null}releaseContext(t){const e=t.canvas;if(!e[Be])return!1;const s=e[Be].initial;["height","width"].forEach(o=>{const r=s[o];B(r)?e.removeAttribute(o):e.setAttribute(o,r)});const n=s.style||{};return Object.keys(n).forEach(o=>{e.style[o]=n[o]}),e.width=e.width,delete e[Be],!0}addEventListener(t,e,s){this.removeEventListener(t,e);const n=t.$proxies||(t.$proxies={}),r={attach:cl,detach:dl,resize:fl}[e]||pl;n[e]=r(t,e,s)}removeEventListener(t,e){const s=t.$proxies||(t.$proxies={}),n=s[e];if(!n)return;({attach:gi,detach:gi,resize:gi}[e]||al)(t,e,n),s[e]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,e,s,n){return ma(t,e,s,n)}isAttached(t){const e=t&&Gi(t);return!!(e&&e.isConnected)}}function ml(i){return!Vi()||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas?sl:gl}class dt{constructor(){P(this,"x");P(this,"y");P(this,"active",!1);P(this,"options");P(this,"$animations")}tooltipPosition(t){const{x:e,y:s}=this.getProps(["x","y"],t);return{x:e,y:s}}hasValue(){return be(this.x)&&be(this.y)}getProps(t,e){const s=this.$animations;if(!e||!s)return this;const n={};return t.forEach(o=>{n[o]=s[o]&&s[o].active()?s[o]._to:this[o]}),n}}P(dt,"defaults",{}),P(dt,"defaultRoutes");function vl(i,t){const e=i.options.ticks,s=bl(i),n=Math.min(e.maxTicksLimit||s,s),o=e.major.enabled?xl(t):[],r=o.length,a=o[0],l=o[r-1],c=[];if(r>n)return wl(t,c,o,r/n),c;const d=yl(o,t,n);if(r>0){let h,u;const f=r>1?Math.round((l-a)/(r-1)):null;for(Ee(t,c,d,B(f)?0:a-f,a),h=0,u=r-1;h<u;h++)Ee(t,c,d,o[h],o[h+1]);return Ee(t,c,d,l,B(f)?t.length:l+f),c}return Ee(t,c,d),c}function bl(i){const t=i.options.offset,e=i._tickSize(),s=i._length/e+(t?0:1),n=i._maxLength/e;return Math.floor(Math.min(s,n))}function yl(i,t,e){const s=kl(i),n=t.length/e;if(!s)return Math.max(n,1);const o=fr(s);for(let r=0,a=o.length-1;r<a;r++){const l=o[r];if(l>n)return l}return Math.max(n,1)}function xl(i){const t=[];let e,s;for(e=0,s=i.length;e<s;e++)i[e].major&&t.push(e);return t}function wl(i,t,e,s){let n=0,o=e[0],r;for(s=Math.ceil(s),r=0;r<i.length;r++)r===o&&(t.push(i[r]),n++,o=e[n*s])}function Ee(i,t,e,s,n){const o=I(s,0),r=Math.min(I(n,i.length),i.length);let a=0,l,c,d;for(e=Math.ceil(e),n&&(l=n-s,e=l/Math.floor(l/e)),d=o;d<0;)a++,d=Math.round(o+a*e);for(c=Math.max(o,0);c<r;c++)c===d&&(t.push(i[c]),a++,d=Math.round(o+a*e))}function kl(i){const t=i.length;let e,s;if(t<2)return!1;for(s=i[0],e=1;e<t;++e)if(i[e]-i[e-1]!==s)return!1;return s}const _l=i=>i==="left"?"right":i==="right"?"left":i,Ps=(i,t,e)=>t==="top"||t==="left"?i[t]+e:i[t]-e,Ds=(i,t)=>Math.min(t||i,i);function Is(i,t){const e=[],s=i.length/t,n=i.length;let o=0;for(;o<n;o+=s)e.push(i[Math.floor(o)]);return e}function Sl(i,t,e){const s=i.ticks.length,n=Math.min(t,s-1),o=i._startPixel,r=i._endPixel,a=1e-6;let l=i.getPixelForTick(n),c;if(!(e&&(s===1?c=Math.max(l-o,r-l):t===0?c=(i.getPixelForTick(1)-l)/2:c=(l-i.getPixelForTick(n-1))/2,l+=n<t?c:-c,l<o-a||l>r+a)))return l}function Ml(i,t){$(i,e=>{const s=e.gc,n=s.length/2;let o;if(n>t){for(o=0;o<n;++o)delete e.data[s[o]];s.splice(0,n)}})}function te(i){return i.drawTicks?i.tickLength:0}function Es(i,t){if(!i.display)return 0;const e=Y(i.font,t),s=st(i.padding);return(V(i.text)?i.text.length:1)*e.lineHeight+s.height}function Cl(i,t){return zt(i,{scale:t,type:"scale"})}function Tl(i,t,e){return zt(i,{tick:e,index:t,type:"tick"})}function Al(i,t,e){let s=zi(i);return(e&&t!=="right"||!e&&t==="right")&&(s=_l(s)),s}function Ll(i,t,e,s){const{top:n,left:o,bottom:r,right:a,chart:l}=i,{chartArea:c,scales:d}=l;let h=0,u,f,m;const p=r-n,g=a-o;if(i.isHorizontal()){if(f=q(s,o,a),E(e)){const v=Object.keys(e)[0],w=e[v];m=d[v].getPixelForValue(w)+p-t}else e==="center"?m=(c.bottom+c.top)/2+p-t:m=Ps(i,e,t);u=a-o}else{if(E(e)){const v=Object.keys(e)[0],w=e[v];f=d[v].getPixelForValue(w)-g+t}else e==="center"?f=(c.left+c.right)/2-g+t:f=Ps(i,e,t);m=q(s,r,n),h=e==="left"?-G:G}return{titleX:f,titleY:m,maxWidth:u,rotation:h}}class Yt extends dt{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,e){return t}getUserBounds(){let{_userMin:t,_userMax:e,_suggestedMin:s,_suggestedMax:n}=this;return t=at(t,Number.POSITIVE_INFINITY),e=at(e,Number.NEGATIVE_INFINITY),s=at(s,Number.POSITIVE_INFINITY),n=at(n,Number.NEGATIVE_INFINITY),{min:at(t,s),max:at(e,n),minDefined:X(t),maxDefined:X(e)}}getMinMax(t){let{min:e,max:s,minDefined:n,maxDefined:o}=this.getUserBounds(),r;if(n&&o)return{min:e,max:s};const a=this.getMatchingVisibleMetas();for(let l=0,c=a.length;l<c;++l)r=a[l].controller.getMinMax(this,t),n||(e=Math.min(e,r.min)),o||(s=Math.max(s,r.max));return e=o&&e>s?s:e,s=n&&e>s?e:s,{min:at(e,at(s,e)),max:at(s,at(e,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){H(this.options.beforeUpdate,[this])}update(t,e,s){const{beginAtZero:n,grace:o,ticks:r}=this.options,a=r.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=e,this._margins=s=Object.assign({left:0,right:0,top:0,bottom:0},s),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+s.left+s.right:this.height+s.top+s.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=Yr(this,o,n),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const l=a<this.ticks.length;this._convertTicksToLabels(l?Is(this.ticks,a):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),r.display&&(r.autoSkip||r.source==="auto")&&(this.ticks=vl(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),l&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t=this.options.reverse,e,s;this.isHorizontal()?(e=this.left,s=this.right):(e=this.top,s=this.bottom,t=!t),this._startPixel=e,this._endPixel=s,this._reversePixels=t,this._length=s-e,this._alignToPixels=this.options.alignToPixels}afterUpdate(){H(this.options.afterUpdate,[this])}beforeSetDimensions(){H(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){H(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),H(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){H(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const e=this.options.ticks;let s,n,o;for(s=0,n=t.length;s<n;s++)o=t[s],o.label=H(e.callback,[o.value,s,t],this)}afterTickToLabelConversion(){H(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){H(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,e=t.ticks,s=Ds(this.ticks.length,t.ticks.maxTicksLimit),n=e.minRotation||0,o=e.maxRotation;let r=n,a,l,c;if(!this._isVisible()||!e.display||n>=o||s<=1||!this.isHorizontal()){this.labelRotation=n;return}const d=this._getLabelSizes(),h=d.widest.width,u=d.highest.height,f=K(this.chart.width-h,0,this.maxWidth);a=t.offset?this.maxWidth/s:f/(s-1),h+6>a&&(a=f/(s-(t.offset?.5:1)),l=this.maxHeight-te(t.grid)-e.padding-Es(t.title,this.chart.options.font),c=Math.sqrt(h*h+u*u),r=vr(Math.min(Math.asin(K((d.highest.height+6)/a,-1,1)),Math.asin(K(l/c,-1,1))-Math.asin(K(u/c,-1,1)))),r=Math.max(n,Math.min(o,r))),this.labelRotation=r}afterCalculateLabelRotation(){H(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){H(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:e,options:{ticks:s,title:n,grid:o}}=this,r=this._isVisible(),a=this.isHorizontal();if(r){const l=Es(n,e.options.font);if(a?(t.width=this.maxWidth,t.height=te(o)+l):(t.height=this.maxHeight,t.width=te(o)+l),s.display&&this.ticks.length){const{first:c,last:d,widest:h,highest:u}=this._getLabelSizes(),f=s.padding*2,m=vt(this.labelRotation),p=Math.cos(m),g=Math.sin(m);if(a){const v=s.mirror?0:g*h.width+p*u.height;t.height=Math.min(this.maxHeight,t.height+v+f)}else{const v=s.mirror?0:p*h.width+g*u.height;t.width=Math.min(this.maxWidth,t.width+v+f)}this._calculatePadding(c,d,g,p)}}this._handleMargins(),a?(this.width=this._length=e.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=e.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,e,s,n){const{ticks:{align:o,padding:r},position:a}=this.options,l=this.labelRotation!==0,c=a!=="top"&&this.axis==="x";if(this.isHorizontal()){const d=this.getPixelForTick(0)-this.left,h=this.right-this.getPixelForTick(this.ticks.length-1);let u=0,f=0;l?c?(u=n*t.width,f=s*e.height):(u=s*t.height,f=n*e.width):o==="start"?f=e.width:o==="end"?u=t.width:o!=="inner"&&(u=t.width/2,f=e.width/2),this.paddingLeft=Math.max((u-d+r)*this.width/(this.width-d),0),this.paddingRight=Math.max((f-h+r)*this.width/(this.width-h),0)}else{let d=e.height/2,h=t.height/2;o==="start"?(d=0,h=t.height):o==="end"&&(d=e.height,h=0),this.paddingTop=d+r,this.paddingBottom=h+r}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){H(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:e}=this.options;return e==="top"||e==="bottom"||t==="x"}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){this.beforeTickToLabelConversion(),this.generateTickLabels(t);let e,s;for(e=0,s=t.length;e<s;e++)B(t[e].label)&&(t.splice(e,1),s--,e--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const e=this.options.ticks.sampleSize;let s=this.ticks;e<s.length&&(s=Is(s,e)),this._labelSizes=t=this._computeLabelSizes(s,s.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,e,s){const{ctx:n,_longestTextCache:o}=this,r=[],a=[],l=Math.floor(e/Ds(e,s));let c=0,d=0,h,u,f,m,p,g,v,w,S,k,y;for(h=0;h<e;h+=l){if(m=t[h].label,p=this._resolveTickFontOptions(h),n.font=g=p.string,v=o[g]=o[g]||{data:{},gc:[]},w=p.lineHeight,S=k=0,!B(m)&&!V(m))S=cs(n,v.data,v.gc,S,m),k=w;else if(V(m))for(u=0,f=m.length;u<f;++u)y=m[u],!B(y)&&!V(y)&&(S=cs(n,v.data,v.gc,S,y),k+=w);r.push(S),a.push(k),c=Math.max(S,c),d=Math.max(k,d)}Ml(o,e);const M=r.indexOf(c),b=a.indexOf(d),x=C=>({width:r[C]||0,height:a[C]||0});return{first:x(0),last:x(e-1),widest:x(M),highest:x(b),widths:r,heights:a}}getLabelForValue(t){return t}getPixelForValue(t,e){return NaN}getValueForPixel(t){}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const e=this._startPixel+t*this._length;return yr(this._alignToPixels?At(this.chart,e,0):e)}getDecimalForPixel(t){const e=(t-this._startPixel)/this._length;return this._reversePixels?1-e:e}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:e}=this;return t<0&&e<0?e:t>0&&e>0?t:0}getContext(t){const e=this.ticks||[];if(t>=0&&t<e.length){const s=e[t];return s.$context||(s.$context=Tl(this.getContext(),t,s))}return this.$context||(this.$context=Cl(this.chart.getContext(),this))}_tickSize(){const t=this.options.ticks,e=vt(this.labelRotation),s=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e)),o=this._getLabelSizes(),r=t.autoSkipPadding||0,a=o?o.widest.width+r:0,l=o?o.highest.height+r:0;return this.isHorizontal()?l*s>a*n?a/s:l/n:l*n<a*s?l/s:a/n}_isVisible(){const t=this.options.display;return t!=="auto"?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const e=this.axis,s=this.chart,n=this.options,{grid:o,position:r,border:a}=n,l=o.offset,c=this.isHorizontal(),h=this.ticks.length+(l?1:0),u=te(o),f=[],m=a.setContext(this.getContext()),p=m.display?m.width:0,g=p/2,v=function(R){return At(s,R,p)};let w,S,k,y,M,b,x,C,T,A,L,F;if(r==="top")w=v(this.bottom),b=this.bottom-u,C=w-g,A=v(t.top)+g,F=t.bottom;else if(r==="bottom")w=v(this.top),A=t.top,F=v(t.bottom)-g,b=w+g,C=this.top+u;else if(r==="left")w=v(this.right),M=this.right-u,x=w-g,T=v(t.left)+g,L=t.right;else if(r==="right")w=v(this.left),T=t.left,L=v(t.right)-g,M=w+g,x=this.left+u;else if(e==="x"){if(r==="center")w=v((t.top+t.bottom)/2+.5);else if(E(r)){const R=Object.keys(r)[0],N=r[R];w=v(this.chart.scales[R].getPixelForValue(N))}A=t.top,F=t.bottom,b=w+g,C=b+u}else if(e==="y"){if(r==="center")w=v((t.left+t.right)/2);else if(E(r)){const R=Object.keys(r)[0],N=r[R];w=v(this.chart.scales[R].getPixelForValue(N))}M=w-g,x=M-u,T=t.left,L=t.right}const O=I(n.ticks.maxTicksLimit,h),D=Math.max(1,Math.ceil(h/O));for(S=0;S<h;S+=D){const R=this.getContext(S),N=o.setContext(R),nt=a.setContext(R),U=N.lineWidth,Rt=N.color,Se=nt.dash||[],Bt=nt.dashOffset,Xt=N.tickWidth,Mt=N.tickColor,Kt=N.tickBorderDash||[],Ct=N.tickBorderDashOffset;k=Sl(this,S,l),k!==void 0&&(y=At(s,k,U),c?M=x=T=L=y:b=C=A=F=y,f.push({tx1:M,ty1:b,tx2:x,ty2:C,x1:T,y1:A,x2:L,y2:F,width:U,color:Rt,borderDash:Se,borderDashOffset:Bt,tickWidth:Xt,tickColor:Mt,tickBorderDash:Kt,tickBorderDashOffset:Ct}))}return this._ticksLength=h,this._borderValue=w,f}_computeLabelItems(t){const e=this.axis,s=this.options,{position:n,ticks:o}=s,r=this.isHorizontal(),a=this.ticks,{align:l,crossAlign:c,padding:d,mirror:h}=o,u=te(s.grid),f=u+d,m=h?-d:f,p=-vt(this.labelRotation),g=[];let v,w,S,k,y,M,b,x,C,T,A,L,F="middle";if(n==="top")M=this.bottom-m,b=this._getXAxisLabelAlignment();else if(n==="bottom")M=this.top+m,b=this._getXAxisLabelAlignment();else if(n==="left"){const D=this._getYAxisLabelAlignment(u);b=D.textAlign,y=D.x}else if(n==="right"){const D=this._getYAxisLabelAlignment(u);b=D.textAlign,y=D.x}else if(e==="x"){if(n==="center")M=(t.top+t.bottom)/2+f;else if(E(n)){const D=Object.keys(n)[0],R=n[D];M=this.chart.scales[D].getPixelForValue(R)+f}b=this._getXAxisLabelAlignment()}else if(e==="y"){if(n==="center")y=(t.left+t.right)/2-f;else if(E(n)){const D=Object.keys(n)[0],R=n[D];y=this.chart.scales[D].getPixelForValue(R)}b=this._getYAxisLabelAlignment(u).textAlign}e==="y"&&(l==="start"?F="top":l==="end"&&(F="bottom"));const O=this._getLabelSizes();for(v=0,w=a.length;v<w;++v){S=a[v],k=S.label;const D=o.setContext(this.getContext(v));x=this.getPixelForTick(v)+o.labelOffset,C=this._resolveTickFontOptions(v),T=C.lineHeight,A=V(k)?k.length:1;const R=A/2,N=D.color,nt=D.textStrokeColor,U=D.textStrokeWidth;let Rt=b;r?(y=x,b==="inner"&&(v===w-1?Rt=this.options.reverse?"left":"right":v===0?Rt=this.options.reverse?"right":"left":Rt="center"),n==="top"?c==="near"||p!==0?L=-A*T+T/2:c==="center"?L=-O.highest.height/2-R*T+T:L=-O.highest.height+T/2:c==="near"||p!==0?L=T/2:c==="center"?L=O.highest.height/2-R*T:L=O.highest.height-A*T,h&&(L*=-1),p!==0&&!D.showLabelBackdrop&&(y+=T/2*Math.sin(p))):(M=x,L=(1-A)*T/2);let Se;if(D.showLabelBackdrop){const Bt=st(D.backdropPadding),Xt=O.heights[v],Mt=O.widths[v];let Kt=L-Bt.top,Ct=0-Bt.left;switch(F){case"middle":Kt-=Xt/2;break;case"bottom":Kt-=Xt;break}switch(b){case"center":Ct-=Mt/2;break;case"right":Ct-=Mt;break;case"inner":v===w-1?Ct-=Mt:v>0&&(Ct-=Mt/2);break}Se={left:Ct,top:Kt,width:Mt+Bt.width,height:Xt+Bt.height,color:D.backdropColor}}g.push({label:k,font:C,textOffset:L,options:{rotation:p,color:N,strokeColor:nt,strokeWidth:U,textAlign:Rt,textBaseline:F,translation:[y,M],backdrop:Se}})}return g}_getXAxisLabelAlignment(){const{position:t,ticks:e}=this.options;if(-vt(this.labelRotation))return t==="top"?"left":"right";let n="center";return e.align==="start"?n="left":e.align==="end"?n="right":e.align==="inner"&&(n="inner"),n}_getYAxisLabelAlignment(t){const{position:e,ticks:{crossAlign:s,mirror:n,padding:o}}=this.options,r=this._getLabelSizes(),a=t+o,l=r.widest.width;let c,d;return e==="left"?n?(d=this.right+o,s==="near"?c="left":s==="center"?(c="center",d+=l/2):(c="right",d+=l)):(d=this.right-a,s==="near"?c="right":s==="center"?(c="center",d-=l/2):(c="left",d=this.left)):e==="right"?n?(d=this.left+o,s==="near"?c="right":s==="center"?(c="center",d-=l/2):(c="left",d-=l)):(d=this.left+a,s==="near"?c="left":s==="center"?(c="center",d+=l/2):(c="right",d=this.right)):c="right",{textAlign:c,x:d}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,e=this.options.position;if(e==="left"||e==="right")return{top:0,left:this.left,bottom:t.height,right:this.right};if(e==="top"||e==="bottom")return{top:this.top,left:0,bottom:this.bottom,right:t.width}}drawBackground(){const{ctx:t,options:{backgroundColor:e},left:s,top:n,width:o,height:r}=this;e&&(t.save(),t.fillStyle=e,t.fillRect(s,n,o,r),t.restore())}getLineWidthForValue(t){const e=this.options.grid;if(!this._isVisible()||!e.display)return 0;const n=this.ticks.findIndex(o=>o.value===t);return n>=0?e.setContext(this.getContext(n)).lineWidth:0}drawGrid(t){const e=this.options.grid,s=this.ctx,n=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let o,r;const a=(l,c,d)=>{!d.width||!d.color||(s.save(),s.lineWidth=d.width,s.strokeStyle=d.color,s.setLineDash(d.borderDash||[]),s.lineDashOffset=d.borderDashOffset,s.beginPath(),s.moveTo(l.x,l.y),s.lineTo(c.x,c.y),s.stroke(),s.restore())};if(e.display)for(o=0,r=n.length;o<r;++o){const l=n[o];e.drawOnChartArea&&a({x:l.x1,y:l.y1},{x:l.x2,y:l.y2},l),e.drawTicks&&a({x:l.tx1,y:l.ty1},{x:l.tx2,y:l.ty2},{color:l.tickColor,width:l.tickWidth,borderDash:l.tickBorderDash,borderDashOffset:l.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:e,options:{border:s,grid:n}}=this,o=s.setContext(this.getContext()),r=s.display?o.width:0;if(!r)return;const a=n.setContext(this.getContext(0)).lineWidth,l=this._borderValue;let c,d,h,u;this.isHorizontal()?(c=At(t,this.left,r)-r/2,d=At(t,this.right,a)+a/2,h=u=l):(h=At(t,this.top,r)-r/2,u=At(t,this.bottom,a)+a/2,c=d=l),e.save(),e.lineWidth=o.width,e.strokeStyle=o.color,e.beginPath(),e.moveTo(c,h),e.lineTo(d,u),e.stroke(),e.restore()}drawLabels(t){if(!this.options.ticks.display)return;const s=this.ctx,n=this._computeLabelArea();n&&Qe(s,n);const o=this.getLabelItems(t);for(const r of o){const a=r.options,l=r.font,c=r.label,d=r.textOffset;we(s,c,0,d,l,a)}n&&Je(s)}drawTitle(){const{ctx:t,options:{position:e,title:s,reverse:n}}=this;if(!s.display)return;const o=Y(s.font),r=st(s.padding),a=s.align;let l=o.lineHeight/2;e==="bottom"||e==="center"||E(e)?(l+=r.bottom,V(s.text)&&(l+=o.lineHeight*(s.text.length-1))):l+=r.top;const{titleX:c,titleY:d,maxWidth:h,rotation:u}=Ll(this,l,e,a);we(t,s.text,0,0,o,{color:s.color,maxWidth:h,rotation:u,textAlign:Al(a,e,n),textBaseline:"middle",translation:[c,d]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,e=t.ticks&&t.ticks.z||0,s=I(t.grid&&t.grid.z,-1),n=I(t.border&&t.border.z,0);return!this._isVisible()||this.draw!==Yt.prototype.draw?[{z:e,draw:o=>{this.draw(o)}}]:[{z:s,draw:o=>{this.drawBackground(),this.drawGrid(o),this.drawTitle()}},{z:n,draw:()=>{this.drawBorder()}},{z:e,draw:o=>{this.drawLabels(o)}}]}getMatchingVisibleMetas(t){const e=this.chart.getSortedVisibleDatasetMetas(),s=this.axis+"AxisID",n=[];let o,r;for(o=0,r=e.length;o<r;++o){const a=e[o];a[s]===this.id&&(!t||a.type===t)&&n.push(a)}return n}_resolveTickFontOptions(t){const e=this.options.ticks.setContext(this.getContext(t));return Y(e.font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class Fe{constructor(t,e,s){this.type=t,this.scope=e,this.override=s,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const e=Object.getPrototypeOf(t);let s;Il(e)&&(s=this.register(e));const n=this.items,o=t.id,r=this.scope+"."+o;if(!o)throw new Error("class does not have id: "+t);return o in n||(n[o]=t,Pl(t,r,s),this.override&&j.override(t.id,t.overrides)),r}get(t){return this.items[t]}unregister(t){const e=this.items,s=t.id,n=this.scope;s in e&&delete e[s],n&&s in j[n]&&(delete j[n][s],this.override&&delete $t[s])}}function Pl(i,t,e){const s=me(Object.create(null),[e?j.get(e):{},j.get(t),i.defaults]);j.set(t,s),i.defaultRoutes&&Dl(t,i.defaultRoutes),i.descriptors&&j.describe(t,i.descriptors)}function Dl(i,t){Object.keys(t).forEach(e=>{const s=e.split("."),n=s.pop(),o=[i].concat(s).join("."),r=t[e].split("."),a=r.pop(),l=r.join(".");j.route(o,n,l,a)})}function Il(i){return"id"in i&&"defaults"in i}class El{constructor(){this.controllers=new Fe(Vt,"datasets",!0),this.elements=new Fe(dt,"elements"),this.plugins=new Fe(Object,"plugins"),this.scales=new Fe(Yt,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,e,s){[...e].forEach(n=>{const o=s||this._getRegistryForType(n);s||o.isForType(n)||o===this.plugins&&n.id?this._exec(t,o,n):$(n,r=>{const a=s||this._getRegistryForType(r);this._exec(t,a,r)})})}_exec(t,e,s){const n=Oi(t);H(s["before"+n],[],s),e[t](s),H(s["after"+n],[],s)}_getRegistryForType(t){for(let e=0;e<this._typedRegistries.length;e++){const s=this._typedRegistries[e];if(s.isForType(t))return s}return this.plugins}_get(t,e,s){const n=e.get(t);if(n===void 0)throw new Error('"'+t+'" is not a registered '+s+".");return n}}var ct=new El;class Fl{constructor(){this._init=void 0}notify(t,e,s,n){if(e==="beforeInit"&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),this._init===void 0)return;const o=n?this._descriptors(t).filter(n):this._descriptors(t),r=this._notify(o,t,e,s);return e==="afterDestroy"&&(this._notify(o,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),r}_notify(t,e,s,n){n=n||{};for(const o of t){const r=o.plugin,a=r[s],l=[e,n,o.options];if(H(a,l,r)===!1&&n.cancelable)return!1}return!0}invalidate(){B(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const e=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),e}_createDescriptors(t,e){const s=t&&t.config,n=I(s.options&&s.options.plugins,{}),o=Ol(s);return n===!1&&!e?[]:zl(t,o,n,e)}_notifyStateChanges(t){const e=this._oldCache||[],s=this._cache,n=(o,r)=>o.filter(a=>!r.some(l=>a.plugin.id===l.plugin.id));this._notify(n(e,s),t,"stop"),this._notify(n(s,e),t,"start")}}function Ol(i){const t={},e=[],s=Object.keys(ct.plugins.items);for(let o=0;o<s.length;o++)e.push(ct.getPlugin(s[o]));const n=i.plugins||[];for(let o=0;o<n.length;o++){const r=n[o];e.indexOf(r)===-1&&(e.push(r),t[r.id]=!0)}return{plugins:e,localIds:t}}function $l(i,t){return!t&&i===!1?null:i===!0?{}:i}function zl(i,{plugins:t,localIds:e},s,n){const o=[],r=i.getContext();for(const a of t){const l=a.id,c=$l(s[l],n);c!==null&&o.push({plugin:a,options:Rl(i.config,{plugin:a,local:e[l]},c,r)})}return o}function Rl(i,{plugin:t,local:e},s,n){const o=i.pluginScopeKeys(t),r=i.getOptionScopes(s,o);return e&&t.defaults&&r.push(t.defaults),i.createResolver(r,n,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function Si(i,t){const e=j.datasets[i]||{};return((t.datasets||{})[i]||{}).indexAxis||t.indexAxis||e.indexAxis||"x"}function Bl(i,t){let e=i;return i==="_index_"?e=t:i==="_value_"&&(e=t==="x"?"y":"x"),e}function Nl(i,t){return i===t?"_index_":"_value_"}function Fs(i){if(i==="x"||i==="y"||i==="r")return i}function Hl(i){if(i==="top"||i==="bottom")return"x";if(i==="left"||i==="right")return"y"}function Mi(i,...t){if(Fs(i))return i;for(const e of t){const s=e.axis||Hl(e.position)||i.length>1&&Fs(i[0].toLowerCase());if(s)return s}throw new Error(`Cannot determine type of '${i}' axis. Please provide 'axis' or 'position' option.`)}function Os(i,t,e){if(e[t+"AxisID"]===i)return{axis:t}}function Wl(i,t){if(t.data&&t.data.datasets){const e=t.data.datasets.filter(s=>s.xAxisID===i||s.yAxisID===i);if(e.length)return Os(i,"x",e[0])||Os(i,"y",e[0])}return{}}function jl(i,t){const e=$t[i.type]||{scales:{}},s=t.scales||{},n=Si(i.type,t),o=Object.create(null);return Object.keys(s).forEach(r=>{const a=s[r];if(!E(a))return console.error(`Invalid scale configuration for scale: ${r}`);if(a._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${r}`);const l=Mi(r,a,Wl(r,i),j.scales[a.type]),c=Nl(l,n),d=e.scales||{};o[r]=ce(Object.create(null),[{axis:l},a,d[l],d[c]])}),i.data.datasets.forEach(r=>{const a=r.type||i.type,l=r.indexAxis||Si(a,t),d=($t[a]||{}).scales||{};Object.keys(d).forEach(h=>{const u=Bl(h,l),f=r[u+"AxisID"]||u;o[f]=o[f]||Object.create(null),ce(o[f],[{axis:u},s[f],d[h]])})}),Object.keys(o).forEach(r=>{const a=o[r];ce(a,[j.scales[a.type],j.scale])}),o}function Kn(i){const t=i.options||(i.options={});t.plugins=I(t.plugins,{}),t.scales=jl(i,t)}function Zn(i){return i=i||{},i.datasets=i.datasets||[],i.labels=i.labels||[],i}function Vl(i){return i=i||{},i.data=Zn(i.data),Kn(i),i}const $s=new Map,Qn=new Set;function Oe(i,t){let e=$s.get(i);return e||(e=t(),$s.set(i,e),Qn.add(e)),e}const ee=(i,t,e)=>{const s=ve(t,e);s!==void 0&&i.add(s)};class Gl{constructor(t){this._config=Vl(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=Zn(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),Kn(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return Oe(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,e){return Oe(`${t}.transition.${e}`,()=>[[`datasets.${t}.transitions.${e}`,`transitions.${e}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,e){return Oe(`${t}-${e}`,()=>[[`datasets.${t}.elements.${e}`,`datasets.${t}`,`elements.${e}`,""]])}pluginScopeKeys(t){const e=t.id,s=this.type;return Oe(`${s}-plugin-${e}`,()=>[[`plugins.${e}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,e){const s=this._scopeCache;let n=s.get(t);return(!n||e)&&(n=new Map,s.set(t,n)),n}getOptionScopes(t,e,s){const{options:n,type:o}=this,r=this._cachedScopes(t,s),a=r.get(e);if(a)return a;const l=new Set;e.forEach(d=>{t&&(l.add(t),d.forEach(h=>ee(l,t,h))),d.forEach(h=>ee(l,n,h)),d.forEach(h=>ee(l,$t[o]||{},h)),d.forEach(h=>ee(l,j,h)),d.forEach(h=>ee(l,wi,h))});const c=Array.from(l);return c.length===0&&c.push(Object.create(null)),Qn.has(e)&&r.set(e,c),c}chartOptionScopes(){const{options:t,type:e}=this;return[t,$t[e]||{},j.datasets[e]||{},{type:e},j,wi]}resolveNamedOptions(t,e,s,n=[""]){const o={$shared:!0},{resolver:r,subPrefixes:a}=zs(this._resolverCache,t,n);let l=r;if(ql(r,e)){o.$shared=!1,s=St(s)?s():s;const c=this.createResolver(t,s,a);l=Ut(r,s,c)}for(const c of e)o[c]=l[c];return o}createResolver(t,e,s=[""],n){const{resolver:o}=zs(this._resolverCache,t,s);return E(e)?Ut(o,e,void 0,n):o}}function zs(i,t,e){let s=i.get(t);s||(s=new Map,i.set(t,s));const n=e.join();let o=s.get(n);return o||(o={resolver:Hi(t,e),subPrefixes:e.filter(a=>!a.toLowerCase().includes("hover"))},s.set(n,o)),o}const Ul=i=>E(i)&&Object.getOwnPropertyNames(i).some(t=>St(i[t]));function ql(i,t){const{isScriptable:e,isIndexable:s}=In(i);for(const n of t){const o=e(n),r=s(n),a=(r||o)&&i[n];if(o&&(St(a)||Ul(a))||r&&V(a))return!0}return!1}var Yl="4.5.1";const Xl=["top","bottom","left","right","chartArea"];function Rs(i,t){return i==="top"||i==="bottom"||Xl.indexOf(i)===-1&&t==="x"}function Bs(i,t){return function(e,s){return e[i]===s[i]?e[t]-s[t]:e[i]-s[i]}}function Ns(i){const t=i.chart,e=t.options.animation;t.notifyPlugins("afterRender"),H(e&&e.onComplete,[i],t)}function Kl(i){const t=i.chart,e=t.options.animation;H(e&&e.onProgress,[i],t)}function Jn(i){return Vi()&&typeof i=="string"?i=document.getElementById(i):i&&i.length&&(i=i[0]),i&&i.canvas&&(i=i.canvas),i}const Ne={},Hs=i=>{const t=Jn(i);return Object.values(Ne).filter(e=>e.canvas===t).pop()};function Zl(i,t,e){const s=Object.keys(i);for(const n of s){const o=+n;if(o>=t){const r=i[n];delete i[n],(e>0||o>t)&&(i[o+e]=r)}}}function Ql(i,t,e,s){return!e||i.type==="mouseout"?null:s?t:i}class ot{static register(...t){ct.add(...t),Ws()}static unregister(...t){ct.remove(...t),Ws()}constructor(t,e){const s=this.config=new Gl(e),n=Jn(t),o=Hs(n);if(o)throw new Error("Canvas is already in use. Chart with ID '"+o.id+"' must be destroyed before the canvas with ID '"+o.canvas.id+"' can be reused.");const r=s.createResolver(s.chartOptionScopes(),this.getContext());this.platform=new(s.platform||ml(n)),this.platform.updateConfig(s);const a=this.platform.acquireContext(n,r.aspectRatio),l=a&&a.canvas,c=l&&l.height,d=l&&l.width;if(this.id=nr(),this.ctx=a,this.canvas=l,this.width=d,this.height=c,this._options=r,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new Fl,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=Sr(h=>this.update(h),r.resizeDelay||0),this._dataChanges=[],Ne[this.id]=this,!a||!l){console.error("Failed to create chart: can't acquire context from the given item");return}ft.listen(this,"complete",Ns),ft.listen(this,"progress",Kl),this._initialize(),this.attached&&this.update()}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:e},width:s,height:n,_aspectRatio:o}=this;return B(t)?e&&o?o:n?s/n:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return ct}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():fs(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return ds(this.canvas,this.ctx),this}stop(){return ft.stop(this),this}resize(t,e){ft.running(this)?this._resizeBeforeDraw={width:t,height:e}:this._resize(t,e)}_resize(t,e){const s=this.options,n=this.canvas,o=s.maintainAspectRatio&&this.aspectRatio,r=this.platform.getMaximumSize(n,t,e,o),a=s.devicePixelRatio||this.platform.getDevicePixelRatio(),l=this.width?"resize":"attach";this.width=r.width,this.height=r.height,this._aspectRatio=this.aspectRatio,fs(this,a,!0)&&(this.notifyPlugins("resize",{size:r}),H(s.onResize,[this,r],this),this.attached&&this._doResize(l)&&this.render())}ensureScalesHaveIDs(){const e=this.options.scales||{};$(e,(s,n)=>{s.id=n})}buildOrUpdateScales(){const t=this.options,e=t.scales,s=this.scales,n=Object.keys(s).reduce((r,a)=>(r[a]=!1,r),{});let o=[];e&&(o=o.concat(Object.keys(e).map(r=>{const a=e[r],l=Mi(r,a),c=l==="r",d=l==="x";return{options:a,dposition:c?"chartArea":d?"bottom":"left",dtype:c?"radialLinear":d?"category":"linear"}}))),$(o,r=>{const a=r.options,l=a.id,c=Mi(l,a),d=I(a.type,r.dtype);(a.position===void 0||Rs(a.position,c)!==Rs(r.dposition))&&(a.position=r.dposition),n[l]=!0;let h=null;if(l in s&&s[l].type===d)h=s[l];else{const u=ct.getScale(d);h=new u({id:l,type:d,ctx:this.ctx,chart:this}),s[h.id]=h}h.init(a,t)}),$(n,(r,a)=>{r||delete s[a]}),$(s,r=>{it.configure(this,r,r.options),it.addBox(this,r)})}_updateMetasets(){const t=this._metasets,e=this.data.datasets.length,s=t.length;if(t.sort((n,o)=>n.index-o.index),s>e){for(let n=e;n<s;++n)this._destroyDatasetMeta(n);t.splice(e,s-e)}this._sortedMetasets=t.slice(0).sort(Bs("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:e}}=this;t.length>e.length&&delete this._stacks,t.forEach((s,n)=>{e.filter(o=>o===s._dataset).length===0&&this._destroyDatasetMeta(n)})}buildOrUpdateControllers(){const t=[],e=this.data.datasets;let s,n;for(this._removeUnreferencedMetasets(),s=0,n=e.length;s<n;s++){const o=e[s];let r=this.getDatasetMeta(s);const a=o.type||this.config.type;if(r.type&&r.type!==a&&(this._destroyDatasetMeta(s),r=this.getDatasetMeta(s)),r.type=a,r.indexAxis=o.indexAxis||Si(a,this.options),r.order=o.order||0,r.index=s,r.label=""+o.label,r.visible=this.isDatasetVisible(s),r.controller)r.controller.updateIndex(s),r.controller.linkScales();else{const l=ct.getController(a),{datasetElementType:c,dataElementType:d}=j.datasets[a];Object.assign(l,{dataElementType:ct.getElement(d),datasetElementType:c&&ct.getElement(c)}),r.controller=new l(this,s),t.push(r.controller)}}return this._updateMetasets(),t}_resetElements(){$(this.data.datasets,(t,e)=>{this.getDatasetMeta(e).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const e=this.config;e.update();const s=this._options=e.createResolver(e.chartOptionScopes(),this.getContext()),n=this._animationsDisabled=!s.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0})===!1)return;const o=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let r=0;for(let c=0,d=this.data.datasets.length;c<d;c++){const{controller:h}=this.getDatasetMeta(c),u=!n&&o.indexOf(h)===-1;h.buildOrUpdateElements(u),r=Math.max(+h.getMaxOverflow(),r)}r=this._minPadding=s.layout.autoPadding?r:0,this._updateLayout(r),n||$(o,c=>{c.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(Bs("z","_idx"));const{_active:a,_lastEvent:l}=this;l?this._eventHandler(l,!0):a.length&&this._updateHoverStyles(a,a,!0),this.render()}_updateScales(){$(this.scales,t=>{it.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,e=new Set(Object.keys(this._listeners)),s=new Set(t.events);(!ts(e,s)||!!this._responsiveListeners!==t.responsive)&&(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,e=this._getUniformDataChanges()||[];for(const{method:s,start:n,count:o}of e){const r=s==="_removeElements"?-o:o;Zl(t,n,r)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const e=this.data.datasets.length,s=o=>new Set(t.filter(r=>r[0]===o).map((r,a)=>a+","+r.splice(1).join(","))),n=s(0);for(let o=1;o<e;o++)if(!ts(n,s(o)))return;return Array.from(n).map(o=>o.split(",")).map(o=>({method:o[1],start:+o[2],count:+o[3]}))}_updateLayout(t){if(this.notifyPlugins("beforeLayout",{cancelable:!0})===!1)return;it.update(this,this.width,this.height,t);const e=this.chartArea,s=e.width<=0||e.height<=0;this._layers=[],$(this.boxes,n=>{s&&n.position==="chartArea"||(n.configure&&n.configure(),this._layers.push(...n._layers()))},this),this._layers.forEach((n,o)=>{n._idx=o}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})!==!1){for(let e=0,s=this.data.datasets.length;e<s;++e)this.getDatasetMeta(e).controller.configure();for(let e=0,s=this.data.datasets.length;e<s;++e)this._updateDataset(e,St(t)?t({datasetIndex:e}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,e){const s=this.getDatasetMeta(t),n={meta:s,index:t,mode:e,cancelable:!0};this.notifyPlugins("beforeDatasetUpdate",n)!==!1&&(s.controller._update(e),n.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",n))}render(){this.notifyPlugins("beforeRender",{cancelable:!0})!==!1&&(ft.has(this)?this.attached&&!ft.running(this)&&ft.start(this):(this.draw(),Ns({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:s,height:n}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(s,n)}if(this.clear(),this.width<=0||this.height<=0||this.notifyPlugins("beforeDraw",{cancelable:!0})===!1)return;const e=this._layers;for(t=0;t<e.length&&e[t].z<=0;++t)e[t].draw(this.chartArea);for(this._drawDatasets();t<e.length;++t)e[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const e=this._sortedMetasets,s=[];let n,o;for(n=0,o=e.length;n<o;++n){const r=e[n];(!t||r.visible)&&s.push(r)}return s}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0})===!1)return;const t=this.getSortedVisibleDatasetMetas();for(let e=t.length-1;e>=0;--e)this._drawDataset(t[e]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const e=this.ctx,s={meta:t,index:t.index,cancelable:!0},n=Wn(this,t);this.notifyPlugins("beforeDatasetDraw",s)!==!1&&(n&&Qe(e,n),t.controller.draw(),n&&Je(e),s.cancelable=!1,this.notifyPlugins("afterDatasetDraw",s))}isPointInArea(t){return xe(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,e,s,n){const o=Xa.modes[e];return typeof o=="function"?o(this,t,s,n):[]}getDatasetMeta(t){const e=this.data.datasets[t],s=this._metasets;let n=s.filter(o=>o&&o._dataset===e).pop();return n||(n={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:e&&e.order||0,index:t,_dataset:e,_parsed:[],_sorted:!1},s.push(n)),n}getContext(){return this.$context||(this.$context=zt(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const e=this.data.datasets[t];if(!e)return!1;const s=this.getDatasetMeta(t);return typeof s.hidden=="boolean"?!s.hidden:!e.hidden}setDatasetVisibility(t,e){const s=this.getDatasetMeta(t);s.hidden=!e}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,e,s){const n=s?"show":"hide",o=this.getDatasetMeta(t),r=o.controller._resolveAnimations(void 0,n);Ue(e)?(o.data[e].hidden=!s,this.update()):(this.setDatasetVisibility(t,s),r.update(o,{visible:s}),this.update(a=>a.datasetIndex===t?n:void 0))}hide(t,e){this._updateVisibility(t,e,!1)}show(t,e){this._updateVisibility(t,e,!0)}_destroyDatasetMeta(t){const e=this._metasets[t];e&&e.controller&&e.controller._destroy(),delete this._metasets[t]}_stop(){let t,e;for(this.stop(),ft.remove(this),t=0,e=this.data.datasets.length;t<e;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:e}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),ds(t,e),this.platform.releaseContext(e),this.canvas=null,this.ctx=null),delete Ne[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,e=this.platform,s=(o,r)=>{e.addEventListener(this,o,r),t[o]=r},n=(o,r,a)=>{o.offsetX=r,o.offsetY=a,this._eventHandler(o)};$(this.options.events,o=>s(o,n))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,e=this.platform,s=(l,c)=>{e.addEventListener(this,l,c),t[l]=c},n=(l,c)=>{t[l]&&(e.removeEventListener(this,l,c),delete t[l])},o=(l,c)=>{this.canvas&&this.resize(l,c)};let r;const a=()=>{n("attach",a),this.attached=!0,this.resize(),s("resize",o),s("detach",r)};r=()=>{this.attached=!1,n("resize",o),this._stop(),this._resize(0,0),s("attach",a)},e.isAttached(this.canvas)?a():r()}unbindEvents(){$(this._listeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._listeners={},$(this._responsiveListeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,e,s){const n=s?"set":"remove";let o,r,a,l;for(e==="dataset"&&(o=this.getDatasetMeta(t[0].datasetIndex),o.controller["_"+n+"DatasetHoverStyle"]()),a=0,l=t.length;a<l;++a){r=t[a];const c=r&&this.getDatasetMeta(r.datasetIndex).controller;c&&c[n+"HoverStyle"](r.element,r.datasetIndex,r.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const e=this._active||[],s=t.map(({datasetIndex:o,index:r})=>{const a=this.getDatasetMeta(o);if(!a)throw new Error("No dataset found at index "+o);return{datasetIndex:o,element:a.data[r],index:r}});!Ve(s,e)&&(this._active=s,this._lastEvent=null,this._updateHoverStyles(s,e))}notifyPlugins(t,e,s){return this._plugins.notify(this,t,e,s)}isPluginEnabled(t){return this._plugins._cache.filter(e=>e.plugin.id===t).length===1}_updateHoverStyles(t,e,s){const n=this.options.hover,o=(l,c)=>l.filter(d=>!c.some(h=>d.datasetIndex===h.datasetIndex&&d.index===h.index)),r=o(e,t),a=s?t:o(t,e);r.length&&this.updateHoverStyle(r,n.mode,!1),a.length&&n.mode&&this.updateHoverStyle(a,n.mode,!0)}_eventHandler(t,e){const s={event:t,replay:e,cancelable:!0,inChartArea:this.isPointInArea(t)},n=r=>(r.options.events||this.options.events).includes(t.native.type);if(this.notifyPlugins("beforeEvent",s,n)===!1)return;const o=this._handleEvent(t,e,s.inChartArea);return s.cancelable=!1,this.notifyPlugins("afterEvent",s,n),(o||s.changed)&&this.render(),this}_handleEvent(t,e,s){const{_active:n=[],options:o}=this,r=e,a=this._getActiveElements(t,n,s,r),l=dr(t),c=Ql(t,this._lastEvent,s,l);s&&(this._lastEvent=null,H(o.onHover,[t,a,this],this),l&&H(o.onClick,[t,a,this],this));const d=!Ve(a,n);return(d||e)&&(this._active=a,this._updateHoverStyles(a,n,e)),this._lastEvent=c,d}_getActiveElements(t,e,s,n){if(t.type==="mouseout")return[];if(!s)return e;const o=this.options.hover;return this.getElementsAtEventForMode(t,o.mode,o,n)}}P(ot,"defaults",j),P(ot,"instances",Ne),P(ot,"overrides",$t),P(ot,"registry",ct),P(ot,"version",Yl),P(ot,"getChart",Hs);function Ws(){return $(ot.instances,i=>i._plugins.invalidate())}function Jl(i,t,e){const{startAngle:s,x:n,y:o,outerRadius:r,innerRadius:a,options:l}=t,{borderWidth:c,borderJoinStyle:d}=l,h=Math.min(c/r,J(s-e));if(i.beginPath(),i.arc(n,o,r-c/2,s+h/2,e-h/2),a>0){const u=Math.min(c/a,J(s-e));i.arc(n,o,a+c/2,e-u/2,s+u/2,!0)}else{const u=Math.min(c/2,r*J(s-e));if(d==="round")i.arc(n,o,u,e-z/2,s+z/2,!0);else if(d==="bevel"){const f=2*u*u,m=-f*Math.cos(e+z/2)+n,p=-f*Math.sin(e+z/2)+o,g=f*Math.cos(s+z/2)+n,v=f*Math.sin(s+z/2)+o;i.lineTo(m,p),i.lineTo(g,v)}}i.closePath(),i.moveTo(0,0),i.rect(0,0,i.canvas.width,i.canvas.height),i.clip("evenodd")}function tc(i,t,e){const{startAngle:s,pixelMargin:n,x:o,y:r,outerRadius:a,innerRadius:l}=t;let c=n/a;i.beginPath(),i.arc(o,r,a,s-c,e+c),l>n?(c=n/l,i.arc(o,r,l,e+c,s-c,!0)):i.arc(o,r,n,e+G,s-G),i.closePath(),i.clip()}function ec(i){return Ni(i,["outerStart","outerEnd","innerStart","innerEnd"])}function ic(i,t,e,s){const n=ec(i.options.borderRadius),o=(e-t)/2,r=Math.min(o,s*t/2),a=l=>{const c=(e-Math.min(o,l))*s/2;return K(l,0,Math.min(o,c))};return{outerStart:a(n.outerStart),outerEnd:a(n.outerEnd),innerStart:K(n.innerStart,0,r),innerEnd:K(n.innerEnd,0,r)}}function Wt(i,t,e,s){return{x:e+i*Math.cos(t),y:s+i*Math.sin(t)}}function Ke(i,t,e,s,n,o){const{x:r,y:a,startAngle:l,pixelMargin:c,innerRadius:d}=t,h=Math.max(t.outerRadius+s+e-c,0),u=d>0?d+s+e+c:0;let f=0;const m=n-l;if(s){const D=d>0?d-s:0,R=h>0?h-s:0,N=(D+R)/2,nt=N!==0?m*N/(N+s):m;f=(m-nt)/2}const p=Math.max(.001,m*h-e/z)/h,g=(m-p)/2,v=l+g+f,w=n-g-f,{outerStart:S,outerEnd:k,innerStart:y,innerEnd:M}=ic(t,u,h,w-v),b=h-S,x=h-k,C=v+S/b,T=w-k/x,A=u+y,L=u+M,F=v+y/A,O=w-M/L;if(i.beginPath(),o){const D=(C+T)/2;if(i.arc(r,a,h,C,D),i.arc(r,a,h,D,T),k>0){const U=Wt(x,T,r,a);i.arc(U.x,U.y,k,T,w+G)}const R=Wt(L,w,r,a);if(i.lineTo(R.x,R.y),M>0){const U=Wt(L,O,r,a);i.arc(U.x,U.y,M,w+G,O+Math.PI)}const N=(w-M/u+(v+y/u))/2;if(i.arc(r,a,u,w-M/u,N,!0),i.arc(r,a,u,N,v+y/u,!0),y>0){const U=Wt(A,F,r,a);i.arc(U.x,U.y,y,F+Math.PI,v-G)}const nt=Wt(b,v,r,a);if(i.lineTo(nt.x,nt.y),S>0){const U=Wt(b,C,r,a);i.arc(U.x,U.y,S,v-G,C)}}else{i.moveTo(r,a);const D=Math.cos(C)*h+r,R=Math.sin(C)*h+a;i.lineTo(D,R);const N=Math.cos(T)*h+r,nt=Math.sin(T)*h+a;i.lineTo(N,nt)}i.closePath()}function sc(i,t,e,s,n){const{fullCircles:o,startAngle:r,circumference:a}=t;let l=t.endAngle;if(o){Ke(i,t,e,s,l,n);for(let c=0;c<o;++c)i.fill();isNaN(a)||(l=r+(a%W||W))}return Ke(i,t,e,s,l,n),i.fill(),l}function nc(i,t,e,s,n){const{fullCircles:o,startAngle:r,circumference:a,options:l}=t,{borderWidth:c,borderJoinStyle:d,borderDash:h,borderDashOffset:u,borderRadius:f}=l,m=l.borderAlign==="inner";if(!c)return;i.setLineDash(h||[]),i.lineDashOffset=u,m?(i.lineWidth=c*2,i.lineJoin=d||"round"):(i.lineWidth=c,i.lineJoin=d||"bevel");let p=t.endAngle;if(o){Ke(i,t,e,s,p,n);for(let g=0;g<o;++g)i.stroke();isNaN(a)||(p=r+(a%W||W))}m&&tc(i,t,p),l.selfJoin&&p-r>=z&&f===0&&d!=="miter"&&Jl(i,t,p),o||(Ke(i,t,e,s,p,n),i.stroke())}class re extends dt{constructor(e){super();P(this,"circumference");P(this,"endAngle");P(this,"fullCircles");P(this,"innerRadius");P(this,"outerRadius");P(this,"pixelMargin");P(this,"startAngle");this.options=void 0,this.circumference=void 0,this.startAngle=void 0,this.endAngle=void 0,this.innerRadius=void 0,this.outerRadius=void 0,this.pixelMargin=0,this.fullCircles=0,e&&Object.assign(this,e)}inRange(e,s,n){const o=this.getProps(["x","y"],n),{angle:r,distance:a}=Cn(o,{x:e,y:s}),{startAngle:l,endAngle:c,innerRadius:d,outerRadius:h,circumference:u}=this.getProps(["startAngle","endAngle","innerRadius","outerRadius","circumference"],n),f=(this.options.spacing+this.options.borderWidth)/2,m=I(u,c-l),p=ye(r,l,c)&&l!==c,g=m>=W||p,v=Et(a,d+f,h+f);return g&&v}getCenterPoint(e){const{x:s,y:n,startAngle:o,endAngle:r,innerRadius:a,outerRadius:l}=this.getProps(["x","y","startAngle","endAngle","innerRadius","outerRadius"],e),{offset:c,spacing:d}=this.options,h=(o+r)/2,u=(a+l+d+c)/2;return{x:s+Math.cos(h)*u,y:n+Math.sin(h)*u}}tooltipPosition(e){return this.getCenterPoint(e)}draw(e){const{options:s,circumference:n}=this,o=(s.offset||0)/4,r=(s.spacing||0)/2,a=s.circular;if(this.pixelMargin=s.borderAlign==="inner"?.33:0,this.fullCircles=n>W?Math.floor(n/W):0,n===0||this.innerRadius<0||this.outerRadius<0)return;e.save();const l=(this.startAngle+this.endAngle)/2;e.translate(Math.cos(l)*o,Math.sin(l)*o);const c=1-Math.sin(Math.min(z,n||0)),d=o*c;e.fillStyle=s.backgroundColor,e.strokeStyle=s.borderColor,sc(e,this,d,r,a),nc(e,this,d,r,a),e.restore()}}P(re,"id","arc"),P(re,"defaults",{borderAlign:"center",borderColor:"#fff",borderDash:[],borderDashOffset:0,borderJoinStyle:void 0,borderRadius:0,borderWidth:2,offset:0,spacing:0,angle:void 0,circular:!0,selfJoin:!1}),P(re,"defaultRoutes",{backgroundColor:"backgroundColor"}),P(re,"descriptors",{_scriptable:!0,_indexable:e=>e!=="borderDash"});function to(i,t,e=t){i.lineCap=I(e.borderCapStyle,t.borderCapStyle),i.setLineDash(I(e.borderDash,t.borderDash)),i.lineDashOffset=I(e.borderDashOffset,t.borderDashOffset),i.lineJoin=I(e.borderJoinStyle,t.borderJoinStyle),i.lineWidth=I(e.borderWidth,t.borderWidth),i.strokeStyle=I(e.borderColor,t.borderColor)}function oc(i,t,e){i.lineTo(e.x,e.y)}function rc(i){return i.stepped?Rr:i.tension||i.cubicInterpolationMode==="monotone"?Br:oc}function eo(i,t,e={}){const s=i.length,{start:n=0,end:o=s-1}=e,{start:r,end:a}=t,l=Math.max(n,r),c=Math.min(o,a),d=n<r&&o<r||n>a&&o>a;return{count:s,start:l,loop:t.loop,ilen:c<l&&!d?s+c-l:c-l}}function ac(i,t,e,s){const{points:n,options:o}=t,{count:r,start:a,loop:l,ilen:c}=eo(n,e,s),d=rc(o);let{move:h=!0,reverse:u}=s||{},f,m,p;for(f=0;f<=c;++f)m=n[(a+(u?c-f:f))%r],!m.skip&&(h?(i.moveTo(m.x,m.y),h=!1):d(i,p,m,u,o.stepped),p=m);return l&&(m=n[(a+(u?c:0))%r],d(i,p,m,u,o.stepped)),!!l}function lc(i,t,e,s){const n=t.points,{count:o,start:r,ilen:a}=eo(n,e,s),{move:l=!0,reverse:c}=s||{};let d=0,h=0,u,f,m,p,g,v;const w=k=>(r+(c?a-k:k))%o,S=()=>{p!==g&&(i.lineTo(d,g),i.lineTo(d,p),i.lineTo(d,v))};for(l&&(f=n[w(0)],i.moveTo(f.x,f.y)),u=0;u<=a;++u){if(f=n[w(u)],f.skip)continue;const k=f.x,y=f.y,M=k|0;M===m?(y<p?p=y:y>g&&(g=y),d=(h*d+k)/++h):(S(),i.lineTo(k,y),m=M,h=0,p=g=y),v=y}S()}function Ci(i){const t=i.options,e=t.borderDash&&t.borderDash.length;return!i._decimated&&!i._loop&&!t.tension&&t.cubicInterpolationMode!=="monotone"&&!t.stepped&&!e?lc:ac}function cc(i){return i.stepped?ba:i.tension||i.cubicInterpolationMode==="monotone"?ya:Dt}function dc(i,t,e,s){let n=t._path;n||(n=t._path=new Path2D,t.path(n,e,s)&&n.closePath()),to(i,t.options),i.stroke(n)}function hc(i,t,e,s){const{segments:n,options:o}=t,r=Ci(t);for(const a of n)to(i,o,a.style),i.beginPath(),r(i,t,a,{start:e,end:e+s-1})&&i.closePath(),i.stroke()}const uc=typeof Path2D=="function";function fc(i,t,e,s){uc&&!t.options.segment?dc(i,t,e,s):hc(i,t,e,s)}class wt extends dt{constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,e){const s=this.options;if((s.tension||s.cubicInterpolationMode==="monotone")&&!s.stepped&&!this._pointsUpdated){const n=s.spanGaps?this._loop:this._fullLoop;da(this._points,s,t,n,e),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=Ma(this,this.options.segment))}first(){const t=this.segments,e=this.points;return t.length&&e[t[0].start]}last(){const t=this.segments,e=this.points,s=t.length;return s&&e[t[s-1].end]}interpolate(t,e){const s=this.options,n=t[e],o=this.points,r=Hn(this,{property:e,start:n,end:n});if(!r.length)return;const a=[],l=cc(s);let c,d;for(c=0,d=r.length;c<d;++c){const{start:h,end:u}=r[c],f=o[h],m=o[u];if(f===m){a.push(f);continue}const p=Math.abs((n-f[e])/(m[e]-f[e])),g=l(f,m,p,s.stepped);g[e]=t[e],a.push(g)}return a.length===1?a[0]:a}pathSegment(t,e,s){return Ci(this)(t,this,e,s)}path(t,e,s){const n=this.segments,o=Ci(this);let r=this._loop;e=e||0,s=s||this.points.length-e;for(const a of n)r&=o(t,this,a,{start:e,end:e+s-1});return!!r}draw(t,e,s,n){const o=this.options||{};(this.points||[]).length&&o.borderWidth&&(t.save(),fc(t,this,s,n),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}P(wt,"id","line"),P(wt,"defaults",{borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0}),P(wt,"defaultRoutes",{backgroundColor:"backgroundColor",borderColor:"borderColor"}),P(wt,"descriptors",{_scriptable:!0,_indexable:t=>t!=="borderDash"&&t!=="fill"});function js(i,t,e,s){const n=i.options,{[e]:o}=i.getProps([e],s);return Math.abs(t-o)<n.radius+n.hitRadius}class He extends dt{constructor(e){super();P(this,"parsed");P(this,"skip");P(this,"stop");this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,e&&Object.assign(this,e)}inRange(e,s,n){const o=this.options,{x:r,y:a}=this.getProps(["x","y"],n);return Math.pow(e-r,2)+Math.pow(s-a,2)<Math.pow(o.hitRadius+o.radius,2)}inXRange(e,s){return js(this,e,"x",s)}inYRange(e,s){return js(this,e,"y",s)}getCenterPoint(e){const{x:s,y:n}=this.getProps(["x","y"],e);return{x:s,y:n}}size(e){e=e||this.options||{};let s=e.radius||0;s=Math.max(s,s&&e.hoverRadius||0);const n=s&&e.borderWidth||0;return(s+n)*2}draw(e,s){const n=this.options;this.skip||n.radius<.1||!xe(this,s,this.size(n)/2)||(e.strokeStyle=n.borderColor,e.lineWidth=n.borderWidth,e.fillStyle=n.backgroundColor,ki(e,n,this.x,this.y))}getRange(){const e=this.options||{};return e.radius+e.hitRadius}}P(He,"id","point"),P(He,"defaults",{borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0}),P(He,"defaultRoutes",{backgroundColor:"backgroundColor",borderColor:"borderColor"});function pc(i,t,e){const s=i.segments,n=i.points,o=t.points,r=[];for(const a of s){let{start:l,end:c}=a;c=ii(l,c,n);const d=Ti(e,n[l],n[c],a.loop);if(!t.segments){r.push({source:a,target:d,start:n[l],end:n[c]});continue}const h=Hn(t,d);for(const u of h){const f=Ti(e,o[u.start],o[u.end],u.loop),m=Nn(a,n,f);for(const p of m)r.push({source:p,target:u,start:{[e]:Vs(d,f,"start",Math.max)},end:{[e]:Vs(d,f,"end",Math.min)}})}}return r}function Ti(i,t,e,s){if(s)return;let n=t[i],o=e[i];return i==="angle"&&(n=J(n),o=J(o)),{property:i,start:n,end:o}}function gc(i,t){const{x:e=null,y:s=null}=i||{},n=t.points,o=[];return t.segments.forEach(({start:r,end:a})=>{a=ii(r,a,n);const l=n[r],c=n[a];s!==null?(o.push({x:l.x,y:s}),o.push({x:c.x,y:s})):e!==null&&(o.push({x:e,y:l.y}),o.push({x:e,y:c.y}))}),o}function ii(i,t,e){for(;t>i;t--){const s=e[t];if(!isNaN(s.x)&&!isNaN(s.y))break}return t}function Vs(i,t,e,s){return i&&t?s(i[e],t[e]):i?i[e]:t?t[e]:0}function io(i,t){let e=[],s=!1;return V(i)?(s=!0,e=i):e=gc(i,t),e.length?new wt({points:e,options:{tension:0},_loop:s,_fullLoop:s}):null}function Gs(i){return i&&i.fill!==!1}function mc(i,t,e){let n=i[t].fill;const o=[t];let r;if(!e)return n;for(;n!==!1&&o.indexOf(n)===-1;){if(!X(n))return n;if(r=i[n],!r)return!1;if(r.visible)return n;o.push(n),n=r.fill}return!1}function vc(i,t,e){const s=wc(i);if(E(s))return isNaN(s.value)?!1:s;let n=parseFloat(s);return X(n)&&Math.floor(n)===n?bc(s[0],t,n,e):["origin","start","end","stack","shape"].indexOf(s)>=0&&s}function bc(i,t,e,s){return(i==="-"||i==="+")&&(e=t+e),e===t||e<0||e>=s?!1:e}function yc(i,t){let e=null;return i==="start"?e=t.bottom:i==="end"?e=t.top:E(i)?e=t.getPixelForValue(i.value):t.getBasePixel&&(e=t.getBasePixel()),e}function xc(i,t,e){let s;return i==="start"?s=e:i==="end"?s=t.options.reverse?t.min:t.max:E(i)?s=i.value:s=t.getBaseValue(),s}function wc(i){const t=i.options,e=t.fill;let s=I(e&&e.target,e);return s===void 0&&(s=!!t.backgroundColor),s===!1||s===null?!1:s===!0?"origin":s}function kc(i){const{scale:t,index:e,line:s}=i,n=[],o=s.segments,r=s.points,a=_c(t,e);a.push(io({x:null,y:t.bottom},s));for(let l=0;l<o.length;l++){const c=o[l];for(let d=c.start;d<=c.end;d++)Sc(n,r[d],a)}return new wt({points:n,options:{}})}function _c(i,t){const e=[],s=i.getMatchingVisibleMetas("line");for(let n=0;n<s.length;n++){const o=s[n];if(o.index===t)break;o.hidden||e.unshift(o.dataset)}return e}function Sc(i,t,e){const s=[];for(let n=0;n<e.length;n++){const o=e[n],{first:r,last:a,point:l}=Mc(o,t,"x");if(!(!l||r&&a)){if(r)s.unshift(l);else if(i.push(l),!a)break}}i.push(...s)}function Mc(i,t,e){const s=i.interpolate(t,e);if(!s)return{};const n=s[e],o=i.segments,r=i.points;let a=!1,l=!1;for(let c=0;c<o.length;c++){const d=o[c],h=r[d.start][e],u=r[d.end][e];if(Et(n,h,u)){a=n===h,l=n===u;break}}return{first:a,last:l,point:s}}class so{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,e,s){const{x:n,y:o,radius:r}=this;return e=e||{start:0,end:W},t.arc(n,o,r,e.end,e.start,!0),!s.bounds}interpolate(t){const{x:e,y:s,radius:n}=this,o=t.angle;return{x:e+Math.cos(o)*n,y:s+Math.sin(o)*n,angle:o}}}function Cc(i){const{chart:t,fill:e,line:s}=i;if(X(e))return Tc(t,e);if(e==="stack")return kc(i);if(e==="shape")return!0;const n=Ac(i);return n instanceof so?n:io(n,s)}function Tc(i,t){const e=i.getDatasetMeta(t);return e&&i.isDatasetVisible(t)?e.dataset:null}function Ac(i){return(i.scale||{}).getPointPositionForValue?Pc(i):Lc(i)}function Lc(i){const{scale:t={},fill:e}=i,s=yc(e,t);if(X(s)){const n=t.isHorizontal();return{x:n?s:null,y:n?null:s}}return null}function Pc(i){const{scale:t,fill:e}=i,s=t.options,n=t.getLabels().length,o=s.reverse?t.max:t.min,r=xc(e,t,o),a=[];if(s.grid.circular){const l=t.getPointPositionForValue(0,o);return new so({x:l.x,y:l.y,radius:t.getDistanceFromCenterForValue(r)})}for(let l=0;l<n;++l)a.push(t.getPointPositionForValue(l,r));return a}function mi(i,t,e){const s=Cc(t),{chart:n,index:o,line:r,scale:a,axis:l}=t,c=r.options,d=c.fill,h=c.backgroundColor,{above:u=h,below:f=h}=d||{},m=n.getDatasetMeta(o),p=Wn(n,m);s&&r.points.length&&(Qe(i,e),Dc(i,{line:r,target:s,above:u,below:f,area:e,scale:a,axis:l,clip:p}),Je(i))}function Dc(i,t){const{line:e,target:s,above:n,below:o,area:r,scale:a,clip:l}=t,c=e._loop?"angle":t.axis;i.save();let d=o;o!==n&&(c==="x"?(Us(i,s,r.top),vi(i,{line:e,target:s,color:n,scale:a,property:c,clip:l}),i.restore(),i.save(),Us(i,s,r.bottom)):c==="y"&&(qs(i,s,r.left),vi(i,{line:e,target:s,color:o,scale:a,property:c,clip:l}),i.restore(),i.save(),qs(i,s,r.right),d=n)),vi(i,{line:e,target:s,color:d,scale:a,property:c,clip:l}),i.restore()}function Us(i,t,e){const{segments:s,points:n}=t;let o=!0,r=!1;i.beginPath();for(const a of s){const{start:l,end:c}=a,d=n[l],h=n[ii(l,c,n)];o?(i.moveTo(d.x,d.y),o=!1):(i.lineTo(d.x,e),i.lineTo(d.x,d.y)),r=!!t.pathSegment(i,a,{move:r}),r?i.closePath():i.lineTo(h.x,e)}i.lineTo(t.first().x,e),i.closePath(),i.clip()}function qs(i,t,e){const{segments:s,points:n}=t;let o=!0,r=!1;i.beginPath();for(const a of s){const{start:l,end:c}=a,d=n[l],h=n[ii(l,c,n)];o?(i.moveTo(d.x,d.y),o=!1):(i.lineTo(e,d.y),i.lineTo(d.x,d.y)),r=!!t.pathSegment(i,a,{move:r}),r?i.closePath():i.lineTo(e,h.y)}i.lineTo(e,t.first().y),i.closePath(),i.clip()}function vi(i,t){const{line:e,target:s,property:n,color:o,scale:r,clip:a}=t,l=pc(e,s,n);for(const{source:c,target:d,start:h,end:u}of l){const{style:{backgroundColor:f=o}={}}=c,m=s!==!0;i.save(),i.fillStyle=f,Ic(i,r,a,m&&Ti(n,h,u)),i.beginPath();const p=!!e.pathSegment(i,c);let g;if(m){p?i.closePath():Ys(i,s,u,n);const v=!!s.pathSegment(i,d,{move:p,reverse:!0});g=p&&v,g||Ys(i,s,h,n)}i.closePath(),i.fill(g?"evenodd":"nonzero"),i.restore()}}function Ic(i,t,e,s){const n=t.chart.chartArea,{property:o,start:r,end:a}=s||{};if(o==="x"||o==="y"){let l,c,d,h;o==="x"?(l=r,c=n.top,d=a,h=n.bottom):(l=n.left,c=r,d=n.right,h=a),i.beginPath(),e&&(l=Math.max(l,e.left),d=Math.min(d,e.right),c=Math.max(c,e.top),h=Math.min(h,e.bottom)),i.rect(l,c,d-l,h-c),i.clip()}}function Ys(i,t,e,s){const n=t.interpolate(e,s);n&&i.lineTo(n.x,n.y)}var Ec={id:"filler",afterDatasetsUpdate(i,t,e){const s=(i.data.datasets||[]).length,n=[];let o,r,a,l;for(r=0;r<s;++r)o=i.getDatasetMeta(r),a=o.dataset,l=null,a&&a.options&&a instanceof wt&&(l={visible:i.isDatasetVisible(r),index:r,fill:vc(a,r,s),chart:i,axis:o.controller.options.indexAxis,scale:o.vScale,line:a}),o.$filler=l,n.push(l);for(r=0;r<s;++r)l=n[r],!(!l||l.fill===!1)&&(l.fill=mc(n,r,e.propagate))},beforeDraw(i,t,e){const s=e.drawTime==="beforeDraw",n=i.getSortedVisibleDatasetMetas(),o=i.chartArea;for(let r=n.length-1;r>=0;--r){const a=n[r].$filler;a&&(a.line.updateControlPoints(o,a.axis),s&&a.fill&&mi(i.ctx,a,o))}},beforeDatasetsDraw(i,t,e){if(e.drawTime!=="beforeDatasetsDraw")return;const s=i.getSortedVisibleDatasetMetas();for(let n=s.length-1;n>=0;--n){const o=s[n].$filler;Gs(o)&&mi(i.ctx,o,i.chartArea)}},beforeDatasetDraw(i,t,e){const s=t.meta.$filler;!Gs(s)||e.drawTime!=="beforeDatasetDraw"||mi(i.ctx,s,i.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const Xs=(i,t)=>{let{boxHeight:e=t,boxWidth:s=t}=i;return i.usePointStyle&&(e=Math.min(e,t),s=i.pointStyleWidth||Math.min(s,t)),{boxWidth:s,boxHeight:e,itemHeight:Math.max(t,e)}},Fc=(i,t)=>i!==null&&t!==null&&i.datasetIndex===t.datasetIndex&&i.index===t.index;class Ks extends dt{constructor(t){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,e,s){this.maxWidth=t,this.maxHeight=e,this._margins=s,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){const t=this.options.labels||{};let e=H(t.generateLabels,[this.chart],this)||[];t.filter&&(e=e.filter(s=>t.filter(s,this.chart.data))),t.sort&&(e=e.sort((s,n)=>t.sort(s,n,this.chart.data))),this.options.reverse&&e.reverse(),this.legendItems=e}fit(){const{options:t,ctx:e}=this;if(!t.display){this.width=this.height=0;return}const s=t.labels,n=Y(s.font),o=n.size,r=this._computeTitleHeight(),{boxWidth:a,itemHeight:l}=Xs(s,o);let c,d;e.font=n.string,this.isHorizontal()?(c=this.maxWidth,d=this._fitRows(r,o,a,l)+10):(d=this.maxHeight,c=this._fitCols(r,n,a,l)+10),this.width=Math.min(c,t.maxWidth||this.maxWidth),this.height=Math.min(d,t.maxHeight||this.maxHeight)}_fitRows(t,e,s,n){const{ctx:o,maxWidth:r,options:{labels:{padding:a}}}=this,l=this.legendHitBoxes=[],c=this.lineWidths=[0],d=n+a;let h=t;o.textAlign="left",o.textBaseline="middle";let u=-1,f=-d;return this.legendItems.forEach((m,p)=>{const g=s+e/2+o.measureText(m.text).width;(p===0||c[c.length-1]+g+2*a>r)&&(h+=d,c[c.length-(p>0?0:1)]=0,f+=d,u++),l[p]={left:0,top:f,row:u,width:g,height:n},c[c.length-1]+=g+a}),h}_fitCols(t,e,s,n){const{ctx:o,maxHeight:r,options:{labels:{padding:a}}}=this,l=this.legendHitBoxes=[],c=this.columnSizes=[],d=r-t;let h=a,u=0,f=0,m=0,p=0;return this.legendItems.forEach((g,v)=>{const{itemWidth:w,itemHeight:S}=Oc(s,e,o,g,n);v>0&&f+S+2*a>d&&(h+=u+a,c.push({width:u,height:f}),m+=u+a,p++,u=f=0),l[v]={left:m,top:f,col:p,width:w,height:S},u=Math.max(u,w),f+=S+a}),h+=u,c.push({width:u,height:f}),h}adjustHitBoxes(){if(!this.options.display)return;const t=this._computeTitleHeight(),{legendHitBoxes:e,options:{align:s,labels:{padding:n},rtl:o}}=this,r=jt(o,this.left,this.width);if(this.isHorizontal()){let a=0,l=q(s,this.left+n,this.right-this.lineWidths[a]);for(const c of e)a!==c.row&&(a=c.row,l=q(s,this.left+n,this.right-this.lineWidths[a])),c.top+=this.top+t+n,c.left=r.leftForLtr(r.x(l),c.width),l+=c.width+n}else{let a=0,l=q(s,this.top+t+n,this.bottom-this.columnSizes[a].height);for(const c of e)c.col!==a&&(a=c.col,l=q(s,this.top+t+n,this.bottom-this.columnSizes[a].height)),c.top=l,c.left+=this.left+n,c.left=r.leftForLtr(r.x(c.left),c.width),l+=c.height+n}}isHorizontal(){return this.options.position==="top"||this.options.position==="bottom"}draw(){if(this.options.display){const t=this.ctx;Qe(t,this),this._draw(),Je(t)}}_draw(){const{options:t,columnSizes:e,lineWidths:s,ctx:n}=this,{align:o,labels:r}=t,a=j.color,l=jt(t.rtl,this.left,this.width),c=Y(r.font),{padding:d}=r,h=c.size,u=h/2;let f;this.drawTitle(),n.textAlign=l.textAlign("left"),n.textBaseline="middle",n.lineWidth=.5,n.font=c.string;const{boxWidth:m,boxHeight:p,itemHeight:g}=Xs(r,h),v=function(M,b,x){if(isNaN(m)||m<=0||isNaN(p)||p<0)return;n.save();const C=I(x.lineWidth,1);if(n.fillStyle=I(x.fillStyle,a),n.lineCap=I(x.lineCap,"butt"),n.lineDashOffset=I(x.lineDashOffset,0),n.lineJoin=I(x.lineJoin,"miter"),n.lineWidth=C,n.strokeStyle=I(x.strokeStyle,a),n.setLineDash(I(x.lineDash,[])),r.usePointStyle){const T={radius:p*Math.SQRT2/2,pointStyle:x.pointStyle,rotation:x.rotation,borderWidth:C},A=l.xPlus(M,m/2),L=b+u;Dn(n,T,A,L,r.pointStyleWidth&&m)}else{const T=b+Math.max((h-p)/2,0),A=l.leftForLtr(M,m),L=fe(x.borderRadius);n.beginPath(),Object.values(L).some(F=>F!==0)?_i(n,{x:A,y:T,w:m,h:p,radius:L}):n.rect(A,T,m,p),n.fill(),C!==0&&n.stroke()}n.restore()},w=function(M,b,x){we(n,x.text,M,b+g/2,c,{strikethrough:x.hidden,textAlign:l.textAlign(x.textAlign)})},S=this.isHorizontal(),k=this._computeTitleHeight();S?f={x:q(o,this.left+d,this.right-s[0]),y:this.top+d+k,line:0}:f={x:this.left+d,y:q(o,this.top+k+d,this.bottom-e[0].height),line:0},zn(this.ctx,t.textDirection);const y=g+d;this.legendItems.forEach((M,b)=>{n.strokeStyle=M.fontColor,n.fillStyle=M.fontColor;const x=n.measureText(M.text).width,C=l.textAlign(M.textAlign||(M.textAlign=r.textAlign)),T=m+u+x;let A=f.x,L=f.y;l.setWidth(this.width),S?b>0&&A+T+d>this.right&&(L=f.y+=y,f.line++,A=f.x=q(o,this.left+d,this.right-s[f.line])):b>0&&L+y>this.bottom&&(A=f.x=A+e[f.line].width+d,f.line++,L=f.y=q(o,this.top+k+d,this.bottom-e[f.line].height));const F=l.x(A);if(v(F,L,M),A=Mr(C,A+m+u,S?A+T:this.right,t.rtl),w(l.x(A),L,M),S)f.x+=T+d;else if(typeof M.text!="string"){const O=c.lineHeight;f.y+=no(M,O)+d}else f.y+=y}),Rn(this.ctx,t.textDirection)}drawTitle(){const t=this.options,e=t.title,s=Y(e.font),n=st(e.padding);if(!e.display)return;const o=jt(t.rtl,this.left,this.width),r=this.ctx,a=e.position,l=s.size/2,c=n.top+l;let d,h=this.left,u=this.width;if(this.isHorizontal())u=Math.max(...this.lineWidths),d=this.top+c,h=q(t.align,h,this.right-u);else{const m=this.columnSizes.reduce((p,g)=>Math.max(p,g.height),0);d=c+q(t.align,this.top,this.bottom-m-t.labels.padding-this._computeTitleHeight())}const f=q(a,h,h+u);r.textAlign=o.textAlign(zi(a)),r.textBaseline="middle",r.strokeStyle=e.color,r.fillStyle=e.color,r.font=s.string,we(r,e.text,f,d,s)}_computeTitleHeight(){const t=this.options.title,e=Y(t.font),s=st(t.padding);return t.display?e.lineHeight+s.height:0}_getLegendItemAt(t,e){let s,n,o;if(Et(t,this.left,this.right)&&Et(e,this.top,this.bottom)){for(o=this.legendHitBoxes,s=0;s<o.length;++s)if(n=o[s],Et(t,n.left,n.left+n.width)&&Et(e,n.top,n.top+n.height))return this.legendItems[s]}return null}handleEvent(t){const e=this.options;if(!Rc(t.type,e))return;const s=this._getLegendItemAt(t.x,t.y);if(t.type==="mousemove"||t.type==="mouseout"){const n=this._hoveredItem,o=Fc(n,s);n&&!o&&H(e.onLeave,[t,n,this],this),this._hoveredItem=s,s&&!o&&H(e.onHover,[t,s,this],this)}else s&&H(e.onClick,[t,s,this],this)}}function Oc(i,t,e,s,n){const o=$c(s,i,t,e),r=zc(n,s,t.lineHeight);return{itemWidth:o,itemHeight:r}}function $c(i,t,e,s){let n=i.text;return n&&typeof n!="string"&&(n=n.reduce((o,r)=>o.length>r.length?o:r)),t+e.size/2+s.measureText(n).width}function zc(i,t,e){let s=i;return typeof t.text!="string"&&(s=no(t,e)),s}function no(i,t){const e=i.text?i.text.length:0;return t*e}function Rc(i,t){return!!((i==="mousemove"||i==="mouseout")&&(t.onHover||t.onLeave)||t.onClick&&(i==="click"||i==="mouseup"))}var oo={id:"legend",_element:Ks,start(i,t,e){const s=i.legend=new Ks({ctx:i.ctx,options:e,chart:i});it.configure(i,s,e),it.addBox(i,s)},stop(i){it.removeBox(i,i.legend),delete i.legend},beforeUpdate(i,t,e){const s=i.legend;it.configure(i,s,e),s.options=e},afterUpdate(i){const t=i.legend;t.buildLabels(),t.adjustHitBoxes()},afterEvent(i,t){t.replay||i.legend.handleEvent(t.event)},defaults:{display:!0,position:"top",align:"center",fullSize:!0,reverse:!1,weight:1e3,onClick(i,t,e){const s=t.datasetIndex,n=e.chart;n.isDatasetVisible(s)?(n.hide(s),t.hidden=!0):(n.show(s),t.hidden=!1)},onHover:null,onLeave:null,labels:{color:i=>i.chart.options.color,boxWidth:40,padding:10,generateLabels(i){const t=i.data.datasets,{labels:{usePointStyle:e,pointStyle:s,textAlign:n,color:o,useBorderRadius:r,borderRadius:a}}=i.legend.options;return i._getSortedDatasetMetas().map(l=>{const c=l.controller.getStyle(e?0:void 0),d=st(c.borderWidth);return{text:t[l.index].label,fillStyle:c.backgroundColor,fontColor:o,hidden:!l.visible,lineCap:c.borderCapStyle,lineDash:c.borderDash,lineDashOffset:c.borderDashOffset,lineJoin:c.borderJoinStyle,lineWidth:(d.width+d.height)/4,strokeStyle:c.borderColor,pointStyle:s||c.pointStyle,rotation:c.rotation,textAlign:n||c.textAlign,borderRadius:r&&(a||c.borderRadius),datasetIndex:l.index}},this)}},title:{color:i=>i.chart.options.color,display:!1,position:"center",text:""}},descriptors:{_scriptable:i=>!i.startsWith("on"),labels:{_scriptable:i=>!["generateLabels","filter","sort"].includes(i)}}};class ro extends dt{constructor(t){super(),this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this._padding=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,e){const s=this.options;if(this.left=0,this.top=0,!s.display){this.width=this.height=this.right=this.bottom=0;return}this.width=this.right=t,this.height=this.bottom=e;const n=V(s.text)?s.text.length:1;this._padding=st(s.padding);const o=n*Y(s.font).lineHeight+this._padding.height;this.isHorizontal()?this.height=o:this.width=o}isHorizontal(){const t=this.options.position;return t==="top"||t==="bottom"}_drawArgs(t){const{top:e,left:s,bottom:n,right:o,options:r}=this,a=r.align;let l=0,c,d,h;return this.isHorizontal()?(d=q(a,s,o),h=e+t,c=o-s):(r.position==="left"?(d=s+t,h=q(a,n,e),l=z*-.5):(d=o-t,h=q(a,e,n),l=z*.5),c=n-e),{titleX:d,titleY:h,maxWidth:c,rotation:l}}draw(){const t=this.ctx,e=this.options;if(!e.display)return;const s=Y(e.font),o=s.lineHeight/2+this._padding.top,{titleX:r,titleY:a,maxWidth:l,rotation:c}=this._drawArgs(o);we(t,e.text,0,0,s,{color:e.color,maxWidth:l,rotation:c,textAlign:zi(e.align),textBaseline:"middle",translation:[r,a]})}}function Bc(i,t){const e=new ro({ctx:i.ctx,options:t,chart:i});it.configure(i,e,t),it.addBox(i,e),i.titleBlock=e}var Nc={id:"title",_element:ro,start(i,t,e){Bc(i,e)},stop(i){const t=i.titleBlock;it.removeBox(i,t),delete i.titleBlock},beforeUpdate(i,t,e){const s=i.titleBlock;it.configure(i,s,e),s.options=e},defaults:{align:"center",display:!1,font:{weight:"bold"},fullSize:!0,padding:10,position:"top",text:"",weight:2e3},defaultRoutes:{color:"color"},descriptors:{_scriptable:!0,_indexable:!1}};const ae={average(i){if(!i.length)return!1;let t,e,s=new Set,n=0,o=0;for(t=0,e=i.length;t<e;++t){const a=i[t].element;if(a&&a.hasValue()){const l=a.tooltipPosition();s.add(l.x),n+=l.y,++o}}return o===0||s.size===0?!1:{x:[...s].reduce((a,l)=>a+l)/s.size,y:n/o}},nearest(i,t){if(!i.length)return!1;let e=t.x,s=t.y,n=Number.POSITIVE_INFINITY,o,r,a;for(o=0,r=i.length;o<r;++o){const l=i[o].element;if(l&&l.hasValue()){const c=l.getCenterPoint(),d=xi(t,c);d<n&&(n=d,a=l)}}if(a){const l=a.tooltipPosition();e=l.x,s=l.y}return{x:e,y:s}}};function lt(i,t){return t&&(V(t)?Array.prototype.push.apply(i,t):i.push(t)),i}function pt(i){return(typeof i=="string"||i instanceof String)&&i.indexOf(`
`)>-1?i.split(`
`):i}function Hc(i,t){const{element:e,datasetIndex:s,index:n}=t,o=i.getDatasetMeta(s).controller,{label:r,value:a}=o.getLabelAndValue(n);return{chart:i,label:r,parsed:o.getParsed(n),raw:i.data.datasets[s].data[n],formattedValue:a,dataset:o.getDataset(),dataIndex:n,datasetIndex:s,element:e}}function Zs(i,t){const e=i.chart.ctx,{body:s,footer:n,title:o}=i,{boxWidth:r,boxHeight:a}=t,l=Y(t.bodyFont),c=Y(t.titleFont),d=Y(t.footerFont),h=o.length,u=n.length,f=s.length,m=st(t.padding);let p=m.height,g=0,v=s.reduce((k,y)=>k+y.before.length+y.lines.length+y.after.length,0);if(v+=i.beforeBody.length+i.afterBody.length,h&&(p+=h*c.lineHeight+(h-1)*t.titleSpacing+t.titleMarginBottom),v){const k=t.displayColors?Math.max(a,l.lineHeight):l.lineHeight;p+=f*k+(v-f)*l.lineHeight+(v-1)*t.bodySpacing}u&&(p+=t.footerMarginTop+u*d.lineHeight+(u-1)*t.footerSpacing);let w=0;const S=function(k){g=Math.max(g,e.measureText(k).width+w)};return e.save(),e.font=c.string,$(i.title,S),e.font=l.string,$(i.beforeBody.concat(i.afterBody),S),w=t.displayColors?r+2+t.boxPadding:0,$(s,k=>{$(k.before,S),$(k.lines,S),$(k.after,S)}),w=0,e.font=d.string,$(i.footer,S),e.restore(),g+=m.width,{width:g,height:p}}function Wc(i,t){const{y:e,height:s}=t;return e<s/2?"top":e>i.height-s/2?"bottom":"center"}function jc(i,t,e,s){const{x:n,width:o}=s,r=e.caretSize+e.caretPadding;if(i==="left"&&n+o+r>t.width||i==="right"&&n-o-r<0)return!0}function Vc(i,t,e,s){const{x:n,width:o}=e,{width:r,chartArea:{left:a,right:l}}=i;let c="center";return s==="center"?c=n<=(a+l)/2?"left":"right":n<=o/2?c="left":n>=r-o/2&&(c="right"),jc(c,i,t,e)&&(c="center"),c}function Qs(i,t,e){const s=e.yAlign||t.yAlign||Wc(i,e);return{xAlign:e.xAlign||t.xAlign||Vc(i,t,e,s),yAlign:s}}function Gc(i,t){let{x:e,width:s}=i;return t==="right"?e-=s:t==="center"&&(e-=s/2),e}function Uc(i,t,e){let{y:s,height:n}=i;return t==="top"?s+=e:t==="bottom"?s-=n+e:s-=n/2,s}function Js(i,t,e,s){const{caretSize:n,caretPadding:o,cornerRadius:r}=i,{xAlign:a,yAlign:l}=e,c=n+o,{topLeft:d,topRight:h,bottomLeft:u,bottomRight:f}=fe(r);let m=Gc(t,a);const p=Uc(t,l,c);return l==="center"?a==="left"?m+=c:a==="right"&&(m-=c):a==="left"?m-=Math.max(d,u)+n:a==="right"&&(m+=Math.max(h,f)+n),{x:K(m,0,s.width-t.width),y:K(p,0,s.height-t.height)}}function $e(i,t,e){const s=st(e.padding);return t==="center"?i.x+i.width/2:t==="right"?i.x+i.width-s.right:i.x+s.left}function tn(i){return lt([],pt(i))}function qc(i,t,e){return zt(i,{tooltip:t,tooltipItems:e,type:"tooltip"})}function en(i,t){const e=t&&t.dataset&&t.dataset.tooltip&&t.dataset.tooltip.callbacks;return e?i.override(e):i}const ao={beforeTitle:ut,title(i){if(i.length>0){const t=i[0],e=t.chart.data.labels,s=e?e.length:0;if(this&&this.options&&this.options.mode==="dataset")return t.dataset.label||"";if(t.label)return t.label;if(s>0&&t.dataIndex<s)return e[t.dataIndex]}return""},afterTitle:ut,beforeBody:ut,beforeLabel:ut,label(i){if(this&&this.options&&this.options.mode==="dataset")return i.label+": "+i.formattedValue||i.formattedValue;let t=i.dataset.label||"";t&&(t+=": ");const e=i.formattedValue;return B(e)||(t+=e),t},labelColor(i){const e=i.chart.getDatasetMeta(i.datasetIndex).controller.getStyle(i.dataIndex);return{borderColor:e.borderColor,backgroundColor:e.backgroundColor,borderWidth:e.borderWidth,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(i){const e=i.chart.getDatasetMeta(i.datasetIndex).controller.getStyle(i.dataIndex);return{pointStyle:e.pointStyle,rotation:e.rotation}},afterLabel:ut,afterBody:ut,beforeFooter:ut,footer:ut,afterFooter:ut};function Z(i,t,e,s){const n=i[t].call(e,s);return typeof n>"u"?ao[t].call(e,s):n}class Ai extends dt{constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const e=this.chart,s=this.options.setContext(this.getContext()),n=s.enabled&&e.options.animation&&s.animations,o=new jn(this.chart,n);return n._cacheable&&(this._cachedAnimations=Object.freeze(o)),o}getContext(){return this.$context||(this.$context=qc(this.chart.getContext(),this,this._tooltipItems))}getTitle(t,e){const{callbacks:s}=e,n=Z(s,"beforeTitle",this,t),o=Z(s,"title",this,t),r=Z(s,"afterTitle",this,t);let a=[];return a=lt(a,pt(n)),a=lt(a,pt(o)),a=lt(a,pt(r)),a}getBeforeBody(t,e){return tn(Z(e.callbacks,"beforeBody",this,t))}getBody(t,e){const{callbacks:s}=e,n=[];return $(t,o=>{const r={before:[],lines:[],after:[]},a=en(s,o);lt(r.before,pt(Z(a,"beforeLabel",this,o))),lt(r.lines,Z(a,"label",this,o)),lt(r.after,pt(Z(a,"afterLabel",this,o))),n.push(r)}),n}getAfterBody(t,e){return tn(Z(e.callbacks,"afterBody",this,t))}getFooter(t,e){const{callbacks:s}=e,n=Z(s,"beforeFooter",this,t),o=Z(s,"footer",this,t),r=Z(s,"afterFooter",this,t);let a=[];return a=lt(a,pt(n)),a=lt(a,pt(o)),a=lt(a,pt(r)),a}_createItems(t){const e=this._active,s=this.chart.data,n=[],o=[],r=[];let a=[],l,c;for(l=0,c=e.length;l<c;++l)a.push(Hc(this.chart,e[l]));return t.filter&&(a=a.filter((d,h,u)=>t.filter(d,h,u,s))),t.itemSort&&(a=a.sort((d,h)=>t.itemSort(d,h,s))),$(a,d=>{const h=en(t.callbacks,d);n.push(Z(h,"labelColor",this,d)),o.push(Z(h,"labelPointStyle",this,d)),r.push(Z(h,"labelTextColor",this,d))}),this.labelColors=n,this.labelPointStyles=o,this.labelTextColors=r,this.dataPoints=a,a}update(t,e){const s=this.options.setContext(this.getContext()),n=this._active;let o,r=[];if(!n.length)this.opacity!==0&&(o={opacity:0});else{const a=ae[s.position].call(this,n,this._eventPosition);r=this._createItems(s),this.title=this.getTitle(r,s),this.beforeBody=this.getBeforeBody(r,s),this.body=this.getBody(r,s),this.afterBody=this.getAfterBody(r,s),this.footer=this.getFooter(r,s);const l=this._size=Zs(this,s),c=Object.assign({},a,l),d=Qs(this.chart,s,c),h=Js(s,c,d,this.chart);this.xAlign=d.xAlign,this.yAlign=d.yAlign,o={opacity:1,x:h.x,y:h.y,width:l.width,height:l.height,caretX:a.x,caretY:a.y}}this._tooltipItems=r,this.$context=void 0,o&&this._resolveAnimations().update(this,o),t&&s.external&&s.external.call(this,{chart:this.chart,tooltip:this,replay:e})}drawCaret(t,e,s,n){const o=this.getCaretPosition(t,s,n);e.lineTo(o.x1,o.y1),e.lineTo(o.x2,o.y2),e.lineTo(o.x3,o.y3)}getCaretPosition(t,e,s){const{xAlign:n,yAlign:o}=this,{caretSize:r,cornerRadius:a}=s,{topLeft:l,topRight:c,bottomLeft:d,bottomRight:h}=fe(a),{x:u,y:f}=t,{width:m,height:p}=e;let g,v,w,S,k,y;return o==="center"?(k=f+p/2,n==="left"?(g=u,v=g-r,S=k+r,y=k-r):(g=u+m,v=g+r,S=k-r,y=k+r),w=g):(n==="left"?v=u+Math.max(l,d)+r:n==="right"?v=u+m-Math.max(c,h)-r:v=this.caretX,o==="top"?(S=f,k=S-r,g=v-r,w=v+r):(S=f+p,k=S+r,g=v+r,w=v-r),y=S),{x1:g,x2:v,x3:w,y1:S,y2:k,y3:y}}drawTitle(t,e,s){const n=this.title,o=n.length;let r,a,l;if(o){const c=jt(s.rtl,this.x,this.width);for(t.x=$e(this,s.titleAlign,s),e.textAlign=c.textAlign(s.titleAlign),e.textBaseline="middle",r=Y(s.titleFont),a=s.titleSpacing,e.fillStyle=s.titleColor,e.font=r.string,l=0;l<o;++l)e.fillText(n[l],c.x(t.x),t.y+r.lineHeight/2),t.y+=r.lineHeight+a,l+1===o&&(t.y+=s.titleMarginBottom-a)}}_drawColorBox(t,e,s,n,o){const r=this.labelColors[s],a=this.labelPointStyles[s],{boxHeight:l,boxWidth:c}=o,d=Y(o.bodyFont),h=$e(this,"left",o),u=n.x(h),f=l<d.lineHeight?(d.lineHeight-l)/2:0,m=e.y+f;if(o.usePointStyle){const p={radius:Math.min(c,l)/2,pointStyle:a.pointStyle,rotation:a.rotation,borderWidth:1},g=n.leftForLtr(u,c)+c/2,v=m+l/2;t.strokeStyle=o.multiKeyBackground,t.fillStyle=o.multiKeyBackground,ki(t,p,g,v),t.strokeStyle=r.borderColor,t.fillStyle=r.backgroundColor,ki(t,p,g,v)}else{t.lineWidth=E(r.borderWidth)?Math.max(...Object.values(r.borderWidth)):r.borderWidth||1,t.strokeStyle=r.borderColor,t.setLineDash(r.borderDash||[]),t.lineDashOffset=r.borderDashOffset||0;const p=n.leftForLtr(u,c),g=n.leftForLtr(n.xPlus(u,1),c-2),v=fe(r.borderRadius);Object.values(v).some(w=>w!==0)?(t.beginPath(),t.fillStyle=o.multiKeyBackground,_i(t,{x:p,y:m,w:c,h:l,radius:v}),t.fill(),t.stroke(),t.fillStyle=r.backgroundColor,t.beginPath(),_i(t,{x:g,y:m+1,w:c-2,h:l-2,radius:v}),t.fill()):(t.fillStyle=o.multiKeyBackground,t.fillRect(p,m,c,l),t.strokeRect(p,m,c,l),t.fillStyle=r.backgroundColor,t.fillRect(g,m+1,c-2,l-2))}t.fillStyle=this.labelTextColors[s]}drawBody(t,e,s){const{body:n}=this,{bodySpacing:o,bodyAlign:r,displayColors:a,boxHeight:l,boxWidth:c,boxPadding:d}=s,h=Y(s.bodyFont);let u=h.lineHeight,f=0;const m=jt(s.rtl,this.x,this.width),p=function(x){e.fillText(x,m.x(t.x+f),t.y+u/2),t.y+=u+o},g=m.textAlign(r);let v,w,S,k,y,M,b;for(e.textAlign=r,e.textBaseline="middle",e.font=h.string,t.x=$e(this,g,s),e.fillStyle=s.bodyColor,$(this.beforeBody,p),f=a&&g!=="right"?r==="center"?c/2+d:c+2+d:0,k=0,M=n.length;k<M;++k){for(v=n[k],w=this.labelTextColors[k],e.fillStyle=w,$(v.before,p),S=v.lines,a&&S.length&&(this._drawColorBox(e,t,k,m,s),u=Math.max(h.lineHeight,l)),y=0,b=S.length;y<b;++y)p(S[y]),u=h.lineHeight;$(v.after,p)}f=0,u=h.lineHeight,$(this.afterBody,p),t.y-=o}drawFooter(t,e,s){const n=this.footer,o=n.length;let r,a;if(o){const l=jt(s.rtl,this.x,this.width);for(t.x=$e(this,s.footerAlign,s),t.y+=s.footerMarginTop,e.textAlign=l.textAlign(s.footerAlign),e.textBaseline="middle",r=Y(s.footerFont),e.fillStyle=s.footerColor,e.font=r.string,a=0;a<o;++a)e.fillText(n[a],l.x(t.x),t.y+r.lineHeight/2),t.y+=r.lineHeight+s.footerSpacing}}drawBackground(t,e,s,n){const{xAlign:o,yAlign:r}=this,{x:a,y:l}=t,{width:c,height:d}=s,{topLeft:h,topRight:u,bottomLeft:f,bottomRight:m}=fe(n.cornerRadius);e.fillStyle=n.backgroundColor,e.strokeStyle=n.borderColor,e.lineWidth=n.borderWidth,e.beginPath(),e.moveTo(a+h,l),r==="top"&&this.drawCaret(t,e,s,n),e.lineTo(a+c-u,l),e.quadraticCurveTo(a+c,l,a+c,l+u),r==="center"&&o==="right"&&this.drawCaret(t,e,s,n),e.lineTo(a+c,l+d-m),e.quadraticCurveTo(a+c,l+d,a+c-m,l+d),r==="bottom"&&this.drawCaret(t,e,s,n),e.lineTo(a+f,l+d),e.quadraticCurveTo(a,l+d,a,l+d-f),r==="center"&&o==="left"&&this.drawCaret(t,e,s,n),e.lineTo(a,l+h),e.quadraticCurveTo(a,l,a+h,l),e.closePath(),e.fill(),n.borderWidth>0&&e.stroke()}_updateAnimationTarget(t){const e=this.chart,s=this.$animations,n=s&&s.x,o=s&&s.y;if(n||o){const r=ae[t.position].call(this,this._active,this._eventPosition);if(!r)return;const a=this._size=Zs(this,t),l=Object.assign({},r,this._size),c=Qs(e,t,l),d=Js(t,l,c,e);(n._to!==d.x||o._to!==d.y)&&(this.xAlign=c.xAlign,this.yAlign=c.yAlign,this.width=a.width,this.height=a.height,this.caretX=r.x,this.caretY=r.y,this._resolveAnimations().update(this,d))}}_willRender(){return!!this.opacity}draw(t){const e=this.options.setContext(this.getContext());let s=this.opacity;if(!s)return;this._updateAnimationTarget(e);const n={width:this.width,height:this.height},o={x:this.x,y:this.y};s=Math.abs(s)<.001?0:s;const r=st(e.padding),a=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;e.enabled&&a&&(t.save(),t.globalAlpha=s,this.drawBackground(o,t,n,e),zn(t,e.textDirection),o.y+=r.top,this.drawTitle(o,t,e),this.drawBody(o,t,e),this.drawFooter(o,t,e),Rn(t,e.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,e){const s=this._active,n=t.map(({datasetIndex:a,index:l})=>{const c=this.chart.getDatasetMeta(a);if(!c)throw new Error("Cannot find a dataset at index "+a);return{datasetIndex:a,element:c.data[l],index:l}}),o=!Ve(s,n),r=this._positionChanged(n,e);(o||r)&&(this._active=n,this._eventPosition=e,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,e,s=!0){if(e&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const n=this.options,o=this._active||[],r=this._getActiveElements(t,o,e,s),a=this._positionChanged(r,t),l=e||!Ve(r,o)||a;return l&&(this._active=r,(n.enabled||n.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,e))),l}_getActiveElements(t,e,s,n){const o=this.options;if(t.type==="mouseout")return[];if(!n)return e.filter(a=>this.chart.data.datasets[a.datasetIndex]&&this.chart.getDatasetMeta(a.datasetIndex).controller.getParsed(a.index)!==void 0);const r=this.chart.getElementsAtEventForMode(t,o.mode,o,s);return o.reverse&&r.reverse(),r}_positionChanged(t,e){const{caretX:s,caretY:n,options:o}=this,r=ae[o.position].call(this,t,e);return r!==!1&&(s!==r.x||n!==r.y)}}P(Ai,"positioners",ae);var lo={id:"tooltip",_element:Ai,positioners:ae,afterInit(i,t,e){e&&(i.tooltip=new Ai({chart:i,options:e}))},beforeUpdate(i,t,e){i.tooltip&&i.tooltip.initialize(e)},reset(i,t,e){i.tooltip&&i.tooltip.initialize(e)},afterDraw(i){const t=i.tooltip;if(t&&t._willRender()){const e={tooltip:t};if(i.notifyPlugins("beforeTooltipDraw",{...e,cancelable:!0})===!1)return;t.draw(i.ctx),i.notifyPlugins("afterTooltipDraw",e)}},afterEvent(i,t){if(i.tooltip){const e=t.replay;i.tooltip.handleEvent(t.event,e,t.inChartArea)&&(t.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(i,t)=>t.bodyFont.size,boxWidth:(i,t)=>t.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:ao},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:i=>i!=="filter"&&i!=="itemSort"&&i!=="external",_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};const Yc=(i,t,e,s)=>(typeof t=="string"?(e=i.push(t)-1,s.unshift({index:e,label:t})):isNaN(t)&&(e=null),e);function Xc(i,t,e,s){const n=i.indexOf(t);if(n===-1)return Yc(i,t,e,s);const o=i.lastIndexOf(t);return n!==o?e:n}const Kc=(i,t)=>i===null?null:K(Math.round(i),0,t);function sn(i){const t=this.getLabels();return i>=0&&i<t.length?t[i]:i}class Li extends Yt{constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const e=this._addedLabels;if(e.length){const s=this.getLabels();for(const{index:n,label:o}of e)s[n]===o&&s.splice(n,1);this._addedLabels=[]}super.init(t)}parse(t,e){if(B(t))return null;const s=this.getLabels();return e=isFinite(e)&&s[e]===t?e:Xc(s,t,I(e,t),this._addedLabels),Kc(e,s.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let{min:s,max:n}=this.getMinMax(!0);this.options.bounds==="ticks"&&(t||(s=0),e||(n=this.getLabels().length-1)),this.min=s,this.max=n}buildTicks(){const t=this.min,e=this.max,s=this.options.offset,n=[];let o=this.getLabels();o=t===0&&e===o.length-1?o:o.slice(t,e+1),this._valueRange=Math.max(o.length-(s?0:1),1),this._startValue=this.min-(s?.5:0);for(let r=t;r<=e;r++)n.push({value:r});return n}getLabelForValue(t){return sn.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return typeof t!="number"&&(t=this.parse(t)),t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}}P(Li,"id","category"),P(Li,"defaults",{ticks:{callback:sn}});function Zc(i,t){const e=[],{bounds:n,step:o,min:r,max:a,precision:l,count:c,maxTicks:d,maxDigits:h,includeBounds:u}=i,f=o||1,m=d-1,{min:p,max:g}=t,v=!B(r),w=!B(a),S=!B(c),k=(g-p)/(h+1);let y=is((g-p)/m/f)*f,M,b,x,C;if(y<1e-14&&!v&&!w)return[{value:p},{value:g}];C=Math.ceil(g/y)-Math.floor(p/y),C>m&&(y=is(C*y/m/f)*f),B(l)||(M=Math.pow(10,l),y=Math.ceil(y*M)/M),n==="ticks"?(b=Math.floor(p/y)*y,x=Math.ceil(g/y)*y):(b=p,x=g),v&&w&&o&&gr((a-r)/o,y/1e3)?(C=Math.round(Math.min((a-r)/y,d)),y=(a-r)/C,b=r,x=a):S?(b=v?r:b,x=w?a:x,C=c-1,y=(x-b)/C):(C=(x-b)/y,de(C,Math.round(C),y/1e3)?C=Math.round(C):C=Math.ceil(C));const T=Math.max(ss(y),ss(b));M=Math.pow(10,B(l)?T:l),b=Math.round(b*M)/M,x=Math.round(x*M)/M;let A=0;for(v&&(u&&b!==r?(e.push({value:r}),b<r&&A++,de(Math.round((b+A*y)*M)/M,r,nn(r,k,i))&&A++):b<r&&A++);A<C;++A){const L=Math.round((b+A*y)*M)/M;if(w&&L>a)break;e.push({value:L})}return w&&u&&x!==a?e.length&&de(e[e.length-1].value,a,nn(a,k,i))?e[e.length-1].value=a:e.push({value:a}):(!w||x===a)&&e.push({value:x}),e}function nn(i,t,{horizontal:e,minRotation:s}){const n=vt(s),o=(e?Math.sin(n):Math.cos(n))||.001,r=.75*t*(""+i).length;return Math.min(t/o,r)}class Qc extends Yt{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,e){return B(t)||(typeof t=="number"||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:e,maxDefined:s}=this.getUserBounds();let{min:n,max:o}=this;const r=l=>n=e?n:l,a=l=>o=s?o:l;if(t){const l=Gt(n),c=Gt(o);l<0&&c<0?a(0):l>0&&c>0&&r(0)}if(n===o){let l=o===0?1:Math.abs(o*.05);a(o+l),t||r(n-l)}this.min=n,this.max=o}getTickLimit(){const t=this.options.ticks;let{maxTicksLimit:e,stepSize:s}=t,n;return s?(n=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,n>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${n} ticks. Limiting to 1000.`),n=1e3)):(n=this.computeTickLimit(),e=e||11),e&&(n=Math.min(e,n)),n}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,e=t.ticks;let s=this.getTickLimit();s=Math.max(2,s);const n={maxTicks:s,bounds:t.bounds,min:t.min,max:t.max,precision:e.precision,step:e.stepSize,count:e.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:e.minRotation||0,includeBounds:e.includeBounds!==!1},o=this._range||this,r=Zc(n,o);return t.bounds==="ticks"&&mr(r,this,"value"),t.reverse?(r.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),r}configure(){const t=this.ticks;let e=this.min,s=this.max;if(super.configure(),this.options.offset&&t.length){const n=(s-e)/Math.max(t.length-1,1)/2;e-=n,s+=n}this._startValue=e,this._endValue=s,this._valueRange=s-e}getLabelForValue(t){return Bi(t,this.chart.options.locale,this.options.ticks.format)}}class Pi extends Qc{determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=X(t)?t:0,this.max=X(e)?e:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),e=t?this.width:this.height,s=vt(this.options.ticks.minRotation),n=(t?Math.sin(s):Math.cos(s))||.001,o=this._resolveTickFontOptions(0);return Math.ceil(e/Math.min(40,o.lineHeight/n))}getPixelForValue(t){return t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}P(Pi,"id","linear"),P(Pi,"defaults",{ticks:{callback:Pn.formatters.numeric}});const si={millisecond:{common:!0,size:1,steps:1e3},second:{common:!0,size:1e3,steps:60},minute:{common:!0,size:6e4,steps:60},hour:{common:!0,size:36e5,steps:24},day:{common:!0,size:864e5,steps:30},week:{common:!1,size:6048e5,steps:4},month:{common:!0,size:2628e6,steps:12},quarter:{common:!1,size:7884e6,steps:4},year:{common:!0,size:3154e7}},Q=Object.keys(si);function on(i,t){return i-t}function rn(i,t){if(B(t))return null;const e=i._adapter,{parser:s,round:n,isoWeekday:o}=i._parseOpts;let r=t;return typeof s=="function"&&(r=s(r)),X(r)||(r=typeof s=="string"?e.parse(r,s):e.parse(r)),r===null?null:(n&&(r=n==="week"&&(be(o)||o===!0)?e.startOf(r,"isoWeek",o):e.startOf(r,n)),+r)}function an(i,t,e,s){const n=Q.length;for(let o=Q.indexOf(i);o<n-1;++o){const r=si[Q[o]],a=r.steps?r.steps:Number.MAX_SAFE_INTEGER;if(r.common&&Math.ceil((e-t)/(a*r.size))<=s)return Q[o]}return Q[n-1]}function Jc(i,t,e,s,n){for(let o=Q.length-1;o>=Q.indexOf(e);o--){const r=Q[o];if(si[r].common&&i._adapter.diff(n,s,r)>=t-1)return r}return Q[e?Q.indexOf(e):0]}function td(i){for(let t=Q.indexOf(i)+1,e=Q.length;t<e;++t)if(si[Q[t]].common)return Q[t]}function ln(i,t,e){if(!e)i[t]=!0;else if(e.length){const{lo:s,hi:n}=$i(e,t),o=e[s]>=t?e[s]:e[n];i[o]=!0}}function ed(i,t,e,s){const n=i._adapter,o=+n.startOf(t[0].value,s),r=t[t.length-1].value;let a,l;for(a=o;a<=r;a=+n.add(a,1,s))l=e[a],l>=0&&(t[l].major=!0);return t}function cn(i,t,e){const s=[],n={},o=t.length;let r,a;for(r=0;r<o;++r)a=t[r],n[a]=r,s.push({value:a,major:!1});return o===0||!e?s:ed(i,s,n,e)}class Ze extends Yt{constructor(t){super(t),this._cache={data:[],labels:[],all:[]},this._unit="day",this._majorUnit=void 0,this._offsets={},this._normalized=!1,this._parseOpts=void 0}init(t,e={}){const s=t.time||(t.time={}),n=this._adapter=new Va._date(t.adapters.date);n.init(e),ce(s.displayFormats,n.formats()),this._parseOpts={parser:s.parser,round:s.round,isoWeekday:s.isoWeekday},super.init(t),this._normalized=e.normalized}parse(t,e){return t===void 0?null:rn(this,t)}beforeLayout(){super.beforeLayout(),this._cache={data:[],labels:[],all:[]}}determineDataLimits(){const t=this.options,e=this._adapter,s=t.time.unit||"day";let{min:n,max:o,minDefined:r,maxDefined:a}=this.getUserBounds();function l(c){!r&&!isNaN(c.min)&&(n=Math.min(n,c.min)),!a&&!isNaN(c.max)&&(o=Math.max(o,c.max))}(!r||!a)&&(l(this._getLabelBounds()),(t.bounds!=="ticks"||t.ticks.source!=="labels")&&l(this.getMinMax(!1))),n=X(n)&&!isNaN(n)?n:+e.startOf(Date.now(),s),o=X(o)&&!isNaN(o)?o:+e.endOf(Date.now(),s)+1,this.min=Math.min(n,o-1),this.max=Math.max(n+1,o)}_getLabelBounds(){const t=this.getLabelTimestamps();let e=Number.POSITIVE_INFINITY,s=Number.NEGATIVE_INFINITY;return t.length&&(e=t[0],s=t[t.length-1]),{min:e,max:s}}buildTicks(){const t=this.options,e=t.time,s=t.ticks,n=s.source==="labels"?this.getLabelTimestamps():this._generate();t.bounds==="ticks"&&n.length&&(this.min=this._userMin||n[0],this.max=this._userMax||n[n.length-1]);const o=this.min,r=this.max,a=wr(n,o,r);return this._unit=e.unit||(s.autoSkip?an(e.minUnit,this.min,this.max,this._getLabelCapacity(o)):Jc(this,a.length,e.minUnit,this.min,this.max)),this._majorUnit=!s.major.enabled||this._unit==="year"?void 0:td(this._unit),this.initOffsets(n),t.reverse&&a.reverse(),cn(this,a,this._majorUnit)}afterAutoSkip(){this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map(t=>+t.value))}initOffsets(t=[]){let e=0,s=0,n,o;this.options.offset&&t.length&&(n=this.getDecimalForValue(t[0]),t.length===1?e=1-n:e=(this.getDecimalForValue(t[1])-n)/2,o=this.getDecimalForValue(t[t.length-1]),t.length===1?s=o:s=(o-this.getDecimalForValue(t[t.length-2]))/2);const r=t.length<3?.5:.25;e=K(e,0,r),s=K(s,0,r),this._offsets={start:e,end:s,factor:1/(e+1+s)}}_generate(){const t=this._adapter,e=this.min,s=this.max,n=this.options,o=n.time,r=o.unit||an(o.minUnit,e,s,this._getLabelCapacity(e)),a=I(n.ticks.stepSize,1),l=r==="week"?o.isoWeekday:!1,c=be(l)||l===!0,d={};let h=e,u,f;if(c&&(h=+t.startOf(h,"isoWeek",l)),h=+t.startOf(h,c?"day":r),t.diff(s,e,r)>1e5*a)throw new Error(e+" and "+s+" are too far apart with stepSize of "+a+" "+r);const m=n.ticks.source==="data"&&this.getDataTimestamps();for(u=h,f=0;u<s;u=+t.add(u,a,r),f++)ln(d,u,m);return(u===s||n.bounds==="ticks"||f===1)&&ln(d,u,m),Object.keys(d).sort(on).map(p=>+p)}getLabelForValue(t){const e=this._adapter,s=this.options.time;return s.tooltipFormat?e.format(t,s.tooltipFormat):e.format(t,s.displayFormats.datetime)}format(t,e){const n=this.options.time.displayFormats,o=this._unit,r=e||n[o];return this._adapter.format(t,r)}_tickFormatFunction(t,e,s,n){const o=this.options,r=o.ticks.callback;if(r)return H(r,[t,e,s],this);const a=o.time.displayFormats,l=this._unit,c=this._majorUnit,d=l&&a[l],h=c&&a[c],u=s[e],f=c&&h&&u&&u.major;return this._adapter.format(t,n||(f?h:d))}generateTickLabels(t){let e,s,n;for(e=0,s=t.length;e<s;++e)n=t[e],n.label=this._tickFormatFunction(n.value,e,t)}getDecimalForValue(t){return t===null?NaN:(t-this.min)/(this.max-this.min)}getPixelForValue(t){const e=this._offsets,s=this.getDecimalForValue(t);return this.getPixelForDecimal((e.start+s)*e.factor)}getValueForPixel(t){const e=this._offsets,s=this.getDecimalForPixel(t)/e.factor-e.end;return this.min+s*(this.max-this.min)}_getLabelSize(t){const e=this.options.ticks,s=this.ctx.measureText(t).width,n=vt(this.isHorizontal()?e.maxRotation:e.minRotation),o=Math.cos(n),r=Math.sin(n),a=this._resolveTickFontOptions(0).size;return{w:s*o+a*r,h:s*r+a*o}}_getLabelCapacity(t){const e=this.options.time,s=e.displayFormats,n=s[e.unit]||s.millisecond,o=this._tickFormatFunction(t,0,cn(this,[t],this._majorUnit),n),r=this._getLabelSize(o),a=Math.floor(this.isHorizontal()?this.width/r.w:this.height/r.h)-1;return a>0?a:1}getDataTimestamps(){let t=this._cache.data||[],e,s;if(t.length)return t;const n=this.getMatchingVisibleMetas();if(this._normalized&&n.length)return this._cache.data=n[0].controller.getAllParsedValues(this);for(e=0,s=n.length;e<s;++e)t=t.concat(n[e].controller.getAllParsedValues(this));return this._cache.data=this.normalize(t)}getLabelTimestamps(){const t=this._cache.labels||[];let e,s;if(t.length)return t;const n=this.getLabels();for(e=0,s=n.length;e<s;++e)t.push(rn(this,n[e]));return this._cache.labels=this._normalized?t:this.normalize(t)}normalize(t){return _r(t.sort(on))}}P(Ze,"id","time"),P(Ze,"defaults",{bounds:"data",adapters:{},time:{parser:!1,unit:!1,round:!1,isoWeekday:!1,minUnit:"millisecond",displayFormats:{}},ticks:{source:"auto",callback:!1,major:{enabled:!1}}});function ze(i,t,e){let s=0,n=i.length-1,o,r,a,l;e?(t>=i[s].pos&&t<=i[n].pos&&({lo:s,hi:n}=Ft(i,"pos",t)),{pos:o,time:a}=i[s],{pos:r,time:l}=i[n]):(t>=i[s].time&&t<=i[n].time&&({lo:s,hi:n}=Ft(i,"time",t)),{time:o,pos:a}=i[s],{time:r,pos:l}=i[n]);const c=r-o;return c?a+(l-a)*(t-o)/c:a}class dn extends Ze{constructor(t){super(t),this._table=[],this._minPos=void 0,this._tableRange=void 0}initOffsets(){const t=this._getTimestampsForTable(),e=this._table=this.buildLookupTable(t);this._minPos=ze(e,this.min),this._tableRange=ze(e,this.max)-this._minPos,super.initOffsets(t)}buildLookupTable(t){const{min:e,max:s}=this,n=[],o=[];let r,a,l,c,d;for(r=0,a=t.length;r<a;++r)c=t[r],c>=e&&c<=s&&n.push(c);if(n.length<2)return[{time:e,pos:0},{time:s,pos:1}];for(r=0,a=n.length;r<a;++r)d=n[r+1],l=n[r-1],c=n[r],Math.round((d+l)/2)!==c&&o.push({time:c,pos:r/(a-1)});return o}_generate(){const t=this.min,e=this.max;let s=super.getDataTimestamps();return(!s.includes(t)||!s.length)&&s.splice(0,0,t),(!s.includes(e)||s.length===1)&&s.push(e),s.sort((n,o)=>n-o)}_getTimestampsForTable(){let t=this._cache.all||[];if(t.length)return t;const e=this.getDataTimestamps(),s=this.getLabelTimestamps();return e.length&&s.length?t=this.normalize(e.concat(s)):t=e.length?e:s,t=this._cache.all=t,t}getDecimalForValue(t){return(ze(this._table,t)-this._minPos)/this._tableRange}getValueForPixel(t){const e=this._offsets,s=this.getDecimalForPixel(t)/e.factor-e.end;return ze(this._table,s*this._tableRange+this._minPos,!0)}}P(dn,"id","timeseries"),P(dn,"defaults",Ze.defaults);ot.register(Re,wt,He,Pi,Li,Nc,Ec,lo,oo);function id(i,{labels:t,datasets:e,title:s="",yUnit:n=""}){if(!i)return null;const o=i.getContext("2d"),r=e.map(l=>{const c=l.color||"#3b82f6",d=o.createLinearGradient(0,0,0,250);return d.addColorStop(0,l.fillColor||`${c}40`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),{label:l.label,data:l.data,borderColor:c,backgroundColor:d,fill:!0,tension:.35,pointRadius:3,pointHoverRadius:6,pointBackgroundColor:c,borderWidth:2}});return new ot(o,{type:"line",data:{labels:t,datasets:r},options:{responsive:!0,maintainAspectRatio:!1,interaction:{mode:"index",intersect:!1},plugins:{legend:{display:e.length>1,position:"top",labels:{color:"#94a3b8",font:{family:"Inter",size:12},boxWidth:12,usePointStyle:!0}},tooltip:{backgroundColor:"rgba(15, 23, 42, 0.9)",titleFont:{family:"Inter",size:12,weight:"600"},bodyFont:{family:"Inter",size:12},padding:10,cornerRadius:8,borderColor:"rgba(255, 255, 255, 0.1)",borderWidth:1,callbacks:{label:l=>` ${l.dataset.label}: ${l.parsed.y}${n}`}}},scales:{x:{grid:{color:"rgba(255, 255, 255, 0.05)",drawBorder:!1},ticks:{color:"#94a3b8",font:{family:"Inter",size:11}}},y:{grid:{color:"rgba(255, 255, 255, 0.05)",drawBorder:!1},ticks:{color:"#94a3b8",font:{family:"Inter",size:11},callback:l=>`${l}${n}`}}}}})}ot.register(ne,re,lo,oo);function sd(i,{labels:t,data:e,colors:s,cutout:n="75%"}){if(!i)return null;const o=i.getContext("2d");return new ot(o,{type:"doughnut",data:{labels:t,datasets:[{data:e,backgroundColor:s||["#22c55e","#f59e0b","#ef4444","#64748b"],borderWidth:0,hoverOffset:4}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:n,plugins:{legend:{position:"bottom",labels:{color:"#94a3b8",font:{family:"Inter",size:12},boxWidth:10,usePointStyle:!0,padding:14}},tooltip:{backgroundColor:"rgba(15, 23, 42, 0.9)",titleFont:{family:"Inter",size:12,weight:"600"},bodyFont:{family:"Inter",size:12},padding:10,cornerRadius:8,borderColor:"rgba(255, 255, 255, 0.1)",borderWidth:1}}}})}function ni({title:i,subtitle:t="",contentHTML:e="",width:s="520px",onClose:n=null,onMounted:o=null}){let r=document.getElementById("app-slide-panel-container");r||(r=document.createElement("div"),r.id="app-slide-panel-container",document.body.appendChild(r)),r.innerHTML=`
    <div class="slide-panel-overlay" id="panel-overlay"></div>
    <div class="slide-panel" id="panel-drawer" style="width: ${s};">
      <div class="slide-panel-header">
        <div>
          <div class="modal-title" style="font-size: var(--font-size-lg);">${i}</div>
          ${t?`<div style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: 2px;">${t}</div>`:""}
        </div>
        <button class="modal-close" id="panel-close-btn" aria-label="Close drawer">
          ${_.x}
        </button>
      </div>
      <div class="slide-panel-body" id="panel-body">
        ${e}
      </div>
    </div>
  `;const a=r.querySelector("#panel-overlay"),l=r.querySelector("#panel-drawer"),c=r.querySelector("#panel-close-btn"),d=r.querySelector("#panel-body");function h(){a.classList.remove("active"),l.classList.remove("active"),document.removeEventListener("keydown",u),setTimeout(()=>{r.innerHTML="",n&&n()},300)}function u(f){f.key==="Escape"&&h()}return c.addEventListener("click",h),a.addEventListener("click",h),document.addEventListener("keydown",u),requestAnimationFrame(()=>{a.classList.add("active"),l.classList.add("active"),o&&o(d)}),{close:h,body:d}}function oi({title:i,contentHTML:t,maxWidth:e="580px",onClose:s=null}){let n=document.getElementById("app-modal-overlay");n||(n=document.createElement("div"),n.id="app-modal-overlay",n.className="modal-overlay",document.body.appendChild(n)),n.innerHTML=`
    <div class="modal" style="max-width: ${e};">
      <div class="modal-header">
        <div class="modal-title">${i}</div>
        <button class="modal-close" aria-label="Close modal">
          ${_.x}
        </button>
      </div>
      <div class="modal-body">
        ${t}
      </div>
    </div>
  `;function o(){n.classList.remove("active"),document.removeEventListener("keydown",r),s&&s()}function r(a){a.key==="Escape"&&o()}return n.querySelector(".modal-close").addEventListener("click",o),n.addEventListener("click",a=>{a.target===n&&o()}),document.addEventListener("keydown",r),requestAnimationFrame(()=>{n.classList.add("active")}),{close:o,element:n.querySelector(".modal")}}function nd(i){const e=_t().currentUser||{name:"Koussay Faidi",roleId:"network_manager"},s=vn(e.roleId||"network_manager"),n=_o();mn(new Date),i.innerHTML=`
    <!-- Page Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">${n}, ${e.name}</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="font-weight: 600; color: var(--color-primary);">
            ${_.shield}
            <span>${s.label}</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Attijari Bank • Enterprise Supervision</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>All 3 FortiGates Online</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2); align-items: center;">
        <button class="btn btn-secondary btn-sm" id="cockpit-export-btn">
          ${_.download}
          <span>Export Summary</span>
        </button>
        <button class="btn btn-primary btn-sm" id="cockpit-topology-btn">
          ${_.network}
          <span>Topology View</span>
        </button>
      </div>
    </div>

    <!-- Section 1: Network Pulse (8 KPIs) -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Network Pulse • Real-Time Health & Capacity</span>
        <span class="section-action" id="pulse-inspect-all" style="cursor: pointer;">Live Diagnostics &rarr;</span>
      </div>
      <div class="grid grid-4" id="kpi-grid" style="gap: var(--space-4);"></div>
    </div>

    <!-- Section 2: Telemetry Analytics + Attention Items -->
    <div class="grid grid-2" style="margin-bottom: var(--space-8); gap: var(--space-6);">
      <!-- Left: Telemetry Chart -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-header">
          <div>
            <div class="card-title">Aggregated WAN Throughput (24h)</div>
            <div class="card-subtitle">Bandwidth metrics across SiegeFW, AG1FW & AG2FW</div>
          </div>
          <span class="badge badge-primary">Mbps</span>
        </div>
        <div style="position: relative; height: 260px; width: 100%;">
          <canvas id="cockpit-telemetry-chart"></canvas>
        </div>
      </div>

      <!-- Right: Traffic / Health Distribution -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-header">
          <div>
            <div class="card-title">Cluster Traffic Distribution</div>
            <div class="card-subtitle">Proportion of corporate sessions by FortiGate node</div>
          </div>
          <span class="badge badge-info">3 Nodes</span>
        </div>
        <div style="position: relative; height: 260px; width: 100%;">
          <canvas id="cockpit-distribution-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Section 3: Attention Required (Alerts) -->
    <div class="section">
      <div class="section-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="section-title">Attention Required • Active Anomalies</span>
          <span class="badge badge-critical" style="font-size: 10px;">${bi.filter(v=>v.severity==="critical").length} Critical</span>
        </div>
        <span class="section-action" id="view-all-alerts-action" style="cursor: pointer;">Command Center &rarr;</span>
      </div>
      <div class="grid grid-3" id="cockpit-alerts-container" style="gap: var(--space-4);"></div>
    </div>

    <!-- Section 4: Quick Launchpad -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Strategic Launchpad</span>
      </div>
      <div id="cockpit-quick-actions"></div>
    </div>

    <!-- Section 5: World Watch & Industry Radar -->
    <div class="section">
      <div class="section-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="section-title">Global Radar • Cyber & Banking Tech Intelligence</span>
          <span class="badge badge-info">Tunisia & MENA Focus</span>
        </div>
        <span class="section-action" id="view-all-news-action" style="cursor: pointer;">Explore Radar &rarr;</span>
      </div>
      <div class="grid grid-3" id="cockpit-news-grid" style="gap: var(--space-4);"></div>
    </div>
  `;const o=i.querySelector("#kpi-grid");Do(s.kpiPriority).forEach(v=>{o.appendChild(Eo(v))});let a=null,l=null;const c=i.querySelector("#cockpit-telemetry-chart");c&&(a=id(c,{labels:["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],yUnit:" Mbps",datasets:[{label:"SiegeFW (Hub)",data:[120,110,145,380,420,390,280,190],color:"#3b82f6"},{label:"AG1FW (Branch 1)",data:[45,30,60,140,160,150,110,70],color:"#10b981"},{label:"AG2FW (Branch 2)",data:[65,50,80,210,240,230,160,95],color:"#f59e0b"}]}));const d=i.querySelector("#cockpit-distribution-chart");d&&(l=sd(d,{labels:["SiegeFW Hub (54%)","AG2FW Branch 2 (28%)","AG1FW Branch 1 (18%)"],data:[54,28,18],colors:["#3b82f6","#f59e0b","#10b981"]}));const h=i.querySelector("#cockpit-alerts-container");[...bi].slice(0,3).forEach(v=>{h.appendChild(Fo(v,w=>{ni({title:`${w.device} Incident Detail`,subtitle:`Severity: ${w.severity.toUpperCase()} • Incident #${w.id}`,contentHTML:`
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 6px;">${w.title}</div>
              <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">${w.message}</div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Target Node Telemetry</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Device Name</td><td><strong>${w.device}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Classification</td><td>${w.category}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Detected Time</td><td>${new Date(w.time).toLocaleString()}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Supervision Status</td><td><span class="badge badge-warning">Under Review</span></td></tr>
              </table>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Recommended Mitigation Action</div>
              <p style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 12px;">
                Initiate diagnostic health-check and dump active connection sessions from FortiOS CLI. If CPU exceeds 90%, apply temporary traffic shaping on non-critical VLANs.
              </p>
              <div style="display: flex; gap: 8px;">
                <button class="btn btn-primary btn-sm" id="btn-ack-alert">Acknowledge & Escalate</button>
                <button class="btn btn-secondary btn-sm" id="btn-goto-device">Inspect in Topology</button>
              </div>
            </div>
          </div>
        `,onMounted:S=>{const k=S.querySelector("#btn-ack-alert");k&&k.addEventListener("click",()=>{k.textContent="Acknowledged ✓",k.disabled=!0});const y=S.querySelector("#btn-goto-device");y&&y.addEventListener("click",()=>{et("#/network")})}})}))}),i.querySelector("#cockpit-quick-actions").appendChild(Oo());const m=i.querySelector("#cockpit-news-grid");bn.slice(0,6).forEach(v=>{m.appendChild(yn(v,w=>{oi({title:w.title,maxWidth:"650px",contentHTML:`
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div style="display: flex; gap: 8px; align-items: center; font-size: 12px; color: var(--color-text-muted);">
              <span class="badge badge-primary">${w.category}</span>
              <span>Region: <strong>${w.region||"International"}</strong></span>
              <span>&bull;</span>
              <span>${w.date}</span>
            </div>
            <div style="font-size: 14px; line-height: 1.6; color: var(--color-text-secondary);">
              <p style="margin-bottom: 12px; font-weight: 500; color: var(--color-text-primary); font-size: 15px;">${w.excerpt}</p>
              <p style="margin-bottom: 12px;">
                This strategic intelligence briefing outlines recent technological developments affecting enterprise financial IT operations.
                Attijari's FortiGate architecture remains shielded by stateful inspection and synchronized IPsec tunnels.
              </p>
              <div class="card" style="background: var(--color-bg-secondary); margin-top: 12px;">
                <div style="font-weight: 600; font-size: 13px; margin-bottom: 4px; color: var(--color-text-primary);">Operational Impact Summary</div>
                <div style="font-size: 12px; color: var(--color-text-secondary);">No direct emergency action required for current Attijari FortiOS versions, but vigilance on WAN endpoints is advised.</div>
              </div>
            </div>
          </div>
        `})}))}),i.querySelector("#cockpit-topology-btn").addEventListener("click",()=>et("#/network")),i.querySelector("#view-all-alerts-action").addEventListener("click",()=>et("#/command")),i.querySelector("#view-all-news-action").addEventListener("click",()=>et("#/radar")),i.querySelector("#pulse-inspect-all").addEventListener("click",()=>et("#/command"));const g=i.querySelector("#cockpit-export-btn");return g.addEventListener("click",()=>{g.textContent="Generating PDF...",setTimeout(()=>{g.innerHTML=`${_.checkCircle} <span>Downloaded</span>`,setTimeout(()=>{g.innerHTML=`${_.download} <span>Export Summary</span>`},2e3)},800)}),()=>{a&&a.destroy(),l&&l.destroy()}}function od(i){const t=[{id:"SIG-101",device:"AG2FW",severity:"critical",title:"Persistent High CPU & Session Congestion",impact:"High",confidence:"96%",rootCause:"Abrupt influx of concurrent SSL-VPN handshakes and unthrottled video streaming on Wi-Fi VLAN.",timestamp:"12 min ago"},{id:"SIG-102",device:"AG1FW",severity:"warning",title:"Interface port3 Cyclic Packet Drop",impact:"Medium",confidence:"89%",rootCause:"Duplex mismatch or physical cable impedance deviation on local uplink switch.",timestamp:"25 min ago"},{id:"SIG-103",device:"SiegeFW",severity:"info",title:"OSPF Adjacency Flap Stabilization",impact:"Low",confidence:"98%",rootCause:"Normal re-convergence observed after automated link heartbeat poll interval tune.",timestamp:"1 hour ago"}],e=[{id:"REC-01",title:"Enforce Traffic Shaping on Branch 2 Wi-Fi VLAN",category:"Bandwidth Optimization",riskScore:"-35% CPU Load",impact:"Branch 2 Operations",playbook:"Limit non-essential streaming to 5Mbps per client to immediately recover FortiGate CPU headroom.",status:"pending"},{id:"REC-02",title:"Trigger Auto-Failover to Secondary IPsec WAN Link",category:"Resilience",riskScore:"-28ms Latency",impact:"Inter-site Banking Sync",playbook:"Reroute critical banking transactions through secondary backup tunnel while port3 is inspected.",status:"pending"},{id:"REC-03",title:"Schedule FortiOS Security Patch Deployment",category:"Security Hygiene",riskScore:"+12 Security Score",impact:"Cluster-wide",playbook:"Apply FortiOS 7.4.4 firmware update during the upcoming Sunday maintenance window (02:00 UTC).",status:"scheduled"}];i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Decision Intelligence Center</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.brain}
            <span>Correlated Decision Support</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Automated Root Cause Diagnostics</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Cluster Convergence: 100%</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-refresh-signals">
          ${_.refresh}
          <span>Re-evaluate Signals</span>
        </button>
        <button class="btn btn-primary btn-sm" id="btn-goto-cockpit">
          ${_.gauge}
          <span>Back to Cockpit</span>
        </button>
      </div>
    </div>

    <!-- Executive Situation Overview -->
    <div class="card" style="margin-bottom: var(--space-8); background: linear-gradient(135deg, rgba(30,38,66,0.9) 0%, rgba(17,24,39,0.95) 100%); border-left: 4px solid var(--color-warning);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span class="badge badge-warning">Current Operational Posture: Moderate Caution</span>
            <span style="font-size: 12px; color: var(--color-text-muted);">Evaluation as of: Just now</span>
          </div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: var(--color-text-primary);">
            Branch 2 (AG2FW) Load Exceeding Baseline Thresholds While Core Hub Remains Stable
          </h2>
          <p style="font-size: 14px; color: var(--color-text-secondary); line-height: 1.6; max-width: 860px;">
            Telemetry aggregation indicates high load concentration on AG2FW (Branch 2) driven by concurrent user sessions.
            Hub FortiGate (SiegeFW) is operating smoothly with 42% CPU and zero route flaps. Rebalancing recommendations below will restore normal operations.
          </p>
        </div>

        <div style="display: flex; gap: var(--space-4); background: rgba(0,0,0,0.25); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-warning);">3</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">Signals</div>
          </div>
          <div style="width: 1px; background: var(--color-border);"></div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-primary);">2</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">Actions Pending</div>
          </div>
          <div style="width: 1px; background: var(--color-border);"></div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-healthy);">99.7%</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">SLA Met</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Key Signals Section -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Telemetry Signals & Root Causes</span>
        <span style="font-size: 12px; color: var(--color-text-muted);">Sorted by Impact</span>
      </div>
      <div class="grid grid-3" id="signals-grid" style="gap: var(--space-4);">
        ${t.map(s=>`
          <div class="card interactive signal-item" data-sig-id="${s.id}" style="border-left: 4px solid var(--color-${s.severity}); cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-weight: 700; font-size: 14px; color: var(--color-text-primary);">${s.device} &bull; ${s.id}</span>
              ${rt(s.severity)}
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 6px; color: var(--color-text-primary);">${s.title}</div>
            <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.4; margin-bottom: 12px;">
              ${s.rootCause}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--color-text-muted); border-top: 1px solid var(--color-border); padding-top: 8px;">
              <span>Confidence: <strong>${s.confidence}</strong></span>
              <span>${s.timestamp}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Impact Flow Analysis -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Cascade & Impact Analysis Flow</span>
      </div>
      <div class="card" style="padding: var(--space-6);">
        <div style="display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: var(--space-4); align-items: center;">
          <!-- Node 1: Origin -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-critical" style="font-size: 10px;">Primary Event</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">AG2FW</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">CPU 88% Spike</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">4,200 active sessions concurrent on branch gateway.</div>
          </div>

          <!-- Arrow -->
          <div style="color: var(--color-primary); font-size: 20px; text-align: center;">&rarr;</div>

          <!-- Node 2: Intermediate Impact -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-warning" style="font-size: 10px;">Degradation</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">VPN & Wi-Fi</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Latency Inflation (+33ms)</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">IPsec tunnel packet queue delays and slower portal logins.</div>
          </div>

          <!-- Arrow -->
          <div style="color: var(--color-primary); font-size: 20px; text-align: center;">&rarr;</div>

          <!-- Node 3: Business Boundary -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-healthy" style="font-size: 10px;">Containment</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">Core Banking</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Zero Hub Contamination</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">SiegeFW and AG1FW remain isolated from congestion.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recommendations / Action Items -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Recommended Playbooks & Mitigations</span>
        <span style="font-size: 12px; color: var(--color-text-muted);">Automated verification ready</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: var(--space-4);" id="recommendations-container">
        ${e.map(s=>`
          <div class="card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4);">
            <div style="flex: 1; min-width: 280px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span style="font-weight: 700; font-size: 15px; color: var(--color-text-primary);">${s.title}</span>
                <span class="badge badge-primary">${s.category}</span>
                <span class="badge badge-healthy">${s.riskScore}</span>
              </div>
              <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; margin-top: 4px;">
                ${s.playbook}
              </p>
            </div>
            <div style="display: flex; align-items: center; gap: var(--space-3);">
              <button class="btn btn-primary btn-sm action-btn" data-rec-id="${s.id}">
                ${_.zap}
                <span>Execute Playbook</span>
              </button>
              <button class="btn btn-secondary btn-sm action-details-btn" data-rec-id="${s.id}">
                <span>View Details</span>
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `,i.querySelectorAll(".action-btn").forEach(s=>{s.addEventListener("click",()=>{s.innerHTML="<span>Applying configuration...</span>",s.disabled=!0,setTimeout(()=>{s.innerHTML=`${_.checkCircle} <span>Playbook Applied</span>`,s.classList.remove("btn-primary"),s.classList.add("btn-secondary")},700)})}),i.querySelectorAll(".signal-item").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.sigId,o=t.find(r=>r.id===n);o&&ni({title:`${o.device} — Signal Analysis`,subtitle:`Telemetry Code ${o.id}`,contentHTML:`
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div class="card" style="background: var(--color-bg-secondary);">
                <div style="font-weight: 600; font-size: 15px; margin-bottom: 6px;">${o.title}</div>
                <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">${o.rootCause}</div>
              </div>
              <div class="card">
                <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Automated Confidence Matrix</div>
                <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.5;">
                  Confidence Score: <strong>${o.confidence}</strong><br/>
                  Telemetry Model: Deep Session Correlation (FortiOS 7.4)<br/>
                  Verified by: Central SiegeFW telemetry sync.
                </div>
              </div>
            </div>
          `})})}),i.querySelector("#btn-goto-cockpit").addEventListener("click",()=>et("#/cockpit")),i.querySelector("#btn-refresh-signals").addEventListener("click",()=>{const s=i.querySelector("#btn-refresh-signals");s.innerHTML="<span>Recalculating...</span>",setTimeout(()=>{s.innerHTML=`${_.checkCircle} <span>Updated</span>`,setTimeout(()=>{s.innerHTML=`${_.refresh} <span>Re-evaluate Signals</span>`},1500)},600)})}function rd(i){const t="https://app.powerbi.com/groups/999e0472-4050-4a27-84c0-cd03b4ee5f8c/reports/87b55581-1aa9-4f73-bc71-3ccb1bf923c1/276ade754416359674ae?experience=power-bi&filterPaneEnabled=false&navContentPaneEnabled=false",e="https://app.powerbi.com/reportEmbed?reportId=87b55581-1aa9-4f73-bc71-3ccb1bf923c1&groupId=999e0472-4050-4a27-84c0-cd03b4ee5f8c&autoAuth=true&pageName=276ade754416359674ae&filterPaneEnabled=false&navContentPaneEnabled=false";i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Analytics Lab</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.barChart}
            <span>Power BI Live Report</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Attijari Enterprise Workspace</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Rapport Connecté</span>
          </span>
        </div>
      </div>

      <!-- Actions -->
      <div style="display: flex; gap: var(--space-2); align-items: center; flex-wrap: wrap;">
        <button class="btn btn-secondary btn-sm" id="btn-bi-reload" title="Recharger le rapport">
          ${_.refresh}
          <span>Actualiser</span>
        </button>
        <a href="${t}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" title="Ouvrir dans Power BI">
          ${_.externalLink}
          <span>Ouvrir dans Power BI</span>
        </a>
        <button class="btn btn-primary btn-sm" id="btn-bi-fs" title="Plein écran">
          ${_.maximize}
          <span>Plein écran</span>
        </button>
      </div>
    </div>

    <!-- Clean Power BI Container (No filter pane, no bottom page tabs) -->
    <div class="card" id="powerbi-wrapper" style="padding: 0; overflow: hidden; border: 1px solid var(--color-border); background: var(--color-surface); box-shadow: var(--shadow-xl); border-radius: var(--radius-xl); height: calc(100vh - 165px); min-height: 700px; display: flex; flex-direction: column;">
      <iframe
        id="powerbi-frame"
        src="${e}"
        title="Attijari Power BI Report"
        style="width: 100%; height: 100%; flex: 1; border: none; display: block;"
        allowFullScreen="true"
        allow="fullscreen"
      ></iframe>
    </div>
  `;const s=i.querySelector("#powerbi-frame"),n=i.querySelector("#btn-bi-reload"),o=i.querySelector("#btn-bi-fs"),r=i.querySelector("#powerbi-wrapper");return n.addEventListener("click",()=>{n.innerHTML="<span>Rechargement...</span>",s&&(s.src=e),setTimeout(()=>{n.innerHTML=`${_.checkCircle} <span>Actualisé</span>`,setTimeout(()=>{n.innerHTML=`${_.refresh} <span>Actualiser</span>`},1500)},600)}),o.addEventListener("click",()=>{r.requestFullscreen?r.requestFullscreen():r.webkitRequestFullscreen&&r.webkitRequestFullscreen()}),()=>{}}const ad=[{id:"siegefw",name:"SiegeFW",type:"FortiGate",role:"HUB",ip:"192.168.245.1",location:"Siège — Central Site",status:"healthy",cpu:34,memory:58,uptime:2592e3,firmware:"FortiOS 7.4.3",serial:"FG100F2024000101",model:"FortiGate-100F",sessions:12840,interfaces:{total:10,up:9,down:1},vpnTunnels:{total:2,up:2,down:0},ospfNeighbors:2,lastSeen:new Date().toISOString()},{id:"ag1fw",name:"AG1FW",type:"FortiGate",role:"SPOKE",ip:"192.168.245.2",location:"Agence 1 — Agency 1",status:"warning",cpu:62,memory:71,uptime:1728e3,firmware:"FortiOS 7.4.3",serial:"FG60F2024000201",model:"FortiGate-60F",sessions:4210,interfaces:{total:8,up:7,down:1},vpnTunnels:{total:1,up:1,down:0},ospfNeighbors:1,lastSeen:new Date().toISOString()},{id:"ag2fw",name:"AG2FW",type:"FortiGate",role:"SPOKE",ip:"192.168.245.3",location:"Agence 2 — Agency 2",status:"critical",cpu:87,memory:82,uptime:864e3,firmware:"FortiOS 7.4.3",serial:"FG60F2024000301",model:"FortiGate-60F",sessions:6820,interfaces:{total:8,up:6,down:2},vpnTunnels:{total:1,up:1,down:0},ospfNeighbors:1,lastSeen:new Date().toISOString()}],co=[{id:"vpn-siege-ag1",name:"Siege-AG1",source:"SiegeFW",sourceIP:"192.168.245.1",destination:"AG1FW",destinationIP:"192.168.245.2",type:"IPsec",phase1:"Up",phase2:"Up",status:"healthy",latency:8,packetLoss:0,inTraffic:"78.4 Mbps",outTraffic:"65.2 Mbps",uptime:1728e3,encryption:"AES-256-GCM",authentication:"SHA256",lastUpdate:new Date().toISOString()},{id:"vpn-siege-ag2",name:"Siege-AG2",source:"SiegeFW",sourceIP:"192.168.245.1",destination:"AG2FW",destinationIP:"192.168.245.3",type:"IPsec",phase1:"Up",phase2:"Up",status:"warning",latency:45,packetLoss:1.2,inTraffic:"92.1 Mbps",outTraffic:"84.3 Mbps",uptime:864e3,encryption:"AES-256-GCM",authentication:"SHA256",lastUpdate:new Date().toISOString()},{id:"vpn-ag1-siege",name:"AG1-Siege",source:"AG1FW",sourceIP:"192.168.245.2",destination:"SiegeFW",destinationIP:"192.168.245.1",type:"IPsec",phase1:"Up",phase2:"Up",status:"healthy",latency:8,packetLoss:0,inTraffic:"65.2 Mbps",outTraffic:"78.4 Mbps",uptime:1728e3,encryption:"AES-256-GCM",authentication:"SHA256",lastUpdate:new Date().toISOString()},{id:"vpn-ag2-siege",name:"AG2-Siege",source:"AG2FW",sourceIP:"192.168.245.3",destination:"SiegeFW",destinationIP:"192.168.245.1",type:"IPsec",phase1:"Up",phase2:"Up",status:"warning",latency:45,packetLoss:1.2,inTraffic:"84.3 Mbps",outTraffic:"92.1 Mbps",uptime:864e3,encryption:"AES-256-GCM",authentication:"SHA256",lastUpdate:new Date().toISOString()}],ld=[{id:"ospf-siege-ag1",device:"SiegeFW",neighborId:"192.168.245.2",neighborName:"AG1FW",area:"0.0.0.0",state:"Full",priority:1,deadTime:"00:00:38",interface:"vpn-ag1",uptime:1728e3,status:"healthy"},{id:"ospf-siege-ag2",device:"SiegeFW",neighborId:"192.168.245.3",neighborName:"AG2FW",area:"0.0.0.0",state:"Full",priority:1,deadTime:"00:00:35",interface:"vpn-ag2",uptime:864e3,status:"healthy"},{id:"ospf-ag1-siege",device:"AG1FW",neighborId:"192.168.245.1",neighborName:"SiegeFW",area:"0.0.0.0",state:"Full",priority:1,deadTime:"00:00:32",interface:"vpn-siege",uptime:1728e3,status:"healthy"},{id:"ospf-ag2-siege",device:"AG2FW",neighborId:"192.168.245.1",neighborName:"SiegeFW",area:"0.0.0.0",state:"Full",priority:1,deadTime:"00:00:29",interface:"vpn-siege",uptime:864e3,status:"healthy"}];function hn(i,t,{onDeviceClick:e,onLinkClick:s}){if(!i)return null;const n=i.getContext("2d");let o=null,r=null,a=null,l=0,c=0;const d=[],h=5,u=[{id:"internet",name:"Internet / WAN Cloud",role:"TRANSIT",type:"cloud",ip:"Global WAN",status:"healthy",cpu:0,memory:0,radius:34,relX:.5,relY:.12},{id:"siegefw",name:"SiegeFW",role:"CENTRAL HUB",type:"hub",ip:"192.168.245.1",status:"healthy",cpu:34,memory:58,radius:46,relX:.5,relY:.42},{id:"ag1fw",name:"AG1FW",role:"BRANCH 1 (SPOKE)",type:"spoke",ip:"192.168.245.2",status:"healthy",cpu:62,memory:71,radius:40,relX:.24,relY:.78},{id:"ag2fw",name:"AG2FW",role:"BRANCH 2 (SPOKE)",type:"spoke",ip:"192.168.245.3",status:"critical",cpu:87,memory:82,radius:40,relX:.76,relY:.78}],f=[{id:"link-siege-ag1",source:"siegefw",target:"ag1fw",label:"IPsec Tunnel & OSPF",type:"vpn",status:"healthy",latency:"8 ms",loss:"0.0%",throughput:"143.6 Mbps",color:"#10b981",speed:.006},{id:"link-siege-ag2",source:"siegefw",target:"ag2fw",label:"IPsec Tunnel & OSPF",type:"vpn",status:"warning",latency:"45 ms",loss:"1.2%",throughput:"176.4 Mbps",color:"#f59e0b",speed:.005},{id:"link-wan-siege",source:"internet",target:"siegefw",label:"Hub WAN Uplink",type:"wan",status:"healthy",latency:"3 ms",loss:"0.0%",throughput:"435.0 Mbps",color:"#3b82f6",speed:.008},{id:"link-wan-ag1",source:"internet",target:"ag1fw",label:"Branch 1 DIA",type:"wan",status:"healthy",latency:"6 ms",loss:"0.0%",throughput:"120.2 Mbps",color:"#06b6d4",speed:.005},{id:"link-wan-ag2",source:"internet",target:"ag2fw",label:"Branch 2 DIA",type:"wan",status:"warning",latency:"22 ms",loss:"0.8%",throughput:"165.7 Mbps",color:"#f59e0b",speed:.005}];f.forEach(b=>{for(let x=0;x<h;x++)d.push({linkId:b.id,progress:x/h+Math.random()*.1,speed:b.speed*(.8+Math.random()*.4),color:b.color})});function m(){const b=i.parentElement.getBoundingClientRect(),x=window.devicePixelRatio||1;l=b.width,c=Math.max(b.height,500),i.width=l*x,i.height=c*x,i.style.width=`${l}px`,i.style.height=`${c}px`,n.scale(x,x)}m(),window.addEventListener("resize",m);function p(b){return{x:b.relX*l,y:b.relY*c}}function g(){n.strokeStyle="rgba(255, 255, 255, 0.03)",n.lineWidth=1;const b=40;for(let x=0;x<l;x+=b)n.beginPath(),n.moveTo(x,0),n.lineTo(x,c),n.stroke();for(let x=0;x<c;x+=b)n.beginPath(),n.moveTo(0,x),n.lineTo(l,x),n.stroke()}function v(b,x,C,T,A,L){const F=(A-C)*(A-C)+(L-T)*(L-T);if(F===0)return Math.hypot(b-C,x-T);let O=((b-C)*(A-C)+(x-T)*(L-T))/F;return O=Math.max(0,Math.min(1,O)),Math.hypot(b-(C+O*(A-C)),x-(T+O*(L-T)))}let w=0;function S(){w+=.02,n.clearRect(0,0,l,c),g(),f.forEach(b=>{const x=u.find(N=>N.id===b.source),C=u.find(N=>N.id===b.target);if(!x||!C)return;const T=p(x),A=p(C),L=a===b;n.save(),n.beginPath(),n.moveTo(T.x,T.y),n.lineTo(A.x,A.y),b.type==="vpn"?n.setLineDash([6,6]):n.setLineDash([]),n.strokeStyle=L?"#ffffff":b.color||"rgba(59, 130, 246, 0.4)",n.lineWidth=L?3.5:b.type==="vpn"?2.5:1.5,n.shadowBlur=L?12:6,n.shadowColor=b.color,n.stroke(),n.restore();const F=(T.x+A.x)/2,O=(T.y+A.y)/2;n.save(),n.font="11px Inter, sans-serif",n.textAlign="center",n.textBaseline="middle";const D=`${b.label} (${b.latency})`,R=n.measureText(D).width+16;n.fillStyle="rgba(15, 23, 42, 0.85)",n.strokeStyle=b.color,n.lineWidth=1,n.beginPath(),n.roundRect(F-R/2,O-11,R,22,6),n.fill(),n.stroke(),n.fillStyle=L?"#ffffff":"#cbd5e1",n.fillText(D,F,O),n.restore()}),d.forEach(b=>{const x=f.find(D=>D.id===b.linkId);if(!x)return;const C=u.find(D=>D.id===x.source),T=u.find(D=>D.id===x.target);if(!C||!T)return;const A=p(C),L=p(T);b.progress+=b.speed,b.progress>1&&(b.progress=0);const F=A.x+(L.x-A.x)*b.progress,O=A.y+(L.y-A.y)*b.progress;n.save(),n.beginPath(),n.arc(F,O,3,0,Math.PI*2),n.fillStyle=b.color,n.shadowBlur=10,n.shadowColor=b.color,n.fill(),n.restore()}),u.forEach(b=>{const x=p(b),C=r===b,T=b.status==="healthy"?"#10b981":b.status==="warning"?"#f59e0b":b.status==="critical"?"#ef4444":"#3b82f6",A=b.radius+6+Math.sin(w*3)*3;if(n.save(),n.beginPath(),n.arc(x.x,x.y,A,0,Math.PI*2),n.strokeStyle=`${T}44`,n.lineWidth=2,n.stroke(),C&&(n.beginPath(),n.arc(x.x,x.y,b.radius+14,0,Math.PI*2),n.fillStyle=`${T}22`,n.fill()),n.beginPath(),n.arc(x.x,x.y,b.radius,0,Math.PI*2),n.fillStyle="rgba(26, 32, 53, 0.95)",n.shadowBlur=C?20:12,n.shadowColor=T,n.fill(),n.lineWidth=C?3:2,n.strokeStyle=T,n.stroke(),n.restore(),n.save(),n.textAlign="center",n.textBaseline="middle",n.font=b.type==="cloud"?"20px Inter, sans-serif":"15px Inter, sans-serif",n.fillStyle="#ffffff",b.type==="cloud"?n.fillText("☁",x.x,x.y):n.fillText(b.type==="hub"?"HUB":"FW",x.x,x.y-2),n.restore(),n.save(),n.textAlign="center",n.font="600 13px Inter, sans-serif",n.fillStyle="#f8fafc",n.fillText(b.name,x.x,x.y+b.radius+18),n.font="500 11px Inter, sans-serif",n.fillStyle="#94a3b8",n.fillText(`${b.ip} • ${b.role}`,x.x,x.y+b.radius+34),b.type!=="cloud"){const L=`CPU: ${b.cpu}%`;n.font="600 10px Inter, sans-serif";const F=n.measureText(L).width+12;n.fillStyle=`${T}22`,n.strokeStyle=T,n.lineWidth=1,n.beginPath(),n.roundRect(x.x-F/2,x.y+b.radius+40,F,18,4),n.fill(),n.stroke(),n.fillStyle=T,n.fillText(L,x.x,x.y+b.radius+53)}n.restore()}),o=requestAnimationFrame(S)}S();function k(b){const x=i.getBoundingClientRect(),C=b.clientX-x.left,T=b.clientY-x.top;r=null;for(const A of u){const L=p(A);if(Math.hypot(C-L.x,T-L.y)<=A.radius+8){r=A;break}}if(a=null,!r)for(const A of f){const L=u.find(O=>O.id===A.source),F=u.find(O=>O.id===A.target);if(L&&F){const O=p(L),D=p(F);if(v(C,T,O.x,O.y,D.x,D.y)<16){a=A;break}}}i.style.cursor=r||a?"pointer":"default",t&&(r&&r.type!=="cloud"?(t.innerHTML=`
          <div class="topology-tooltip-name" style="display: flex; justify-content: space-between; align-items: center;">
            <span>${r.name}</span>
            <span class="badge badge-${r.status}" style="font-size: 9px;">${r.status}</span>
          </div>
          <div class="topology-tooltip-info">
            <div class="topology-tooltip-row"><span>IP Address:</span><strong>${r.ip}</strong></div>
            <div class="topology-tooltip-row"><span>Role:</span><strong>${r.role}</strong></div>
            <div class="topology-tooltip-row"><span>CPU Usage:</span><strong>${r.cpu}%</strong></div>
            <div class="topology-tooltip-row"><span>Memory:</span><strong>${r.memory}%</strong></div>
            <div class="topology-tooltip-row"><span>Firmware:</span><strong>FortiOS 7.4.3</strong></div>
          </div>
          <div style="font-size: 10px; color: var(--color-primary); margin-top: 6px; font-weight: 600;">
            Click to open node inspection drawer &rarr;
          </div>
        `,t.style.left=`${C+16}px`,t.style.top=`${T+16}px`,t.classList.add("visible")):a?(t.innerHTML=`
          <div class="topology-tooltip-name" style="display: flex; justify-content: space-between; align-items: center;">
            <span>${a.label}</span>
            <span class="badge badge-${a.status}" style="font-size: 9px;">${a.status}</span>
          </div>
          <div class="topology-tooltip-info">
            <div class="topology-tooltip-row"><span>Link Type:</span><strong>${a.type.toUpperCase()}</strong></div>
            <div class="topology-tooltip-row"><span>Latency:</span><strong>${a.latency}</strong></div>
            <div class="topology-tooltip-row"><span>Packet Loss:</span><strong>${a.loss}</strong></div>
            <div class="topology-tooltip-row"><span>Current Flow:</span><strong>${a.throughput}</strong></div>
          </div>
          <div style="font-size: 10px; color: var(--color-primary); margin-top: 6px; font-weight: 600;">
            Click to inspect link diagnostics &rarr;
          </div>
        `,t.style.left=`${C+16}px`,t.style.top=`${T+16}px`,t.classList.add("visible")):t.classList.remove("visible"))}function y(){r=null,a=null,t&&t.classList.remove("visible")}function M(){if(r&&r.type!=="cloud"){const b=ad.find(x=>x.id===r.id)||r;e&&e(b)}else a&&s&&s(a)}return i.addEventListener("mousemove",k),i.addEventListener("mouseleave",y),i.addEventListener("click",M),{destroy:()=>{o&&cancelAnimationFrame(o),window.removeEventListener("resize",m),i.removeEventListener("mousemove",k),i.removeEventListener("mouseleave",y),i.removeEventListener("click",M)}}}const ho=[{device:"SiegeFW",name:"port1",alias:"WAN",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"245.3 Mbps",outTraffic:"189.7 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"SiegeFW",name:"port2",alias:"LAN",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"312.8 Mbps",outTraffic:"278.4 Mbps",inErrors:0,outErrors:0,inDiscards:2,outDiscards:0,status:"healthy"},{device:"SiegeFW",name:"port3",alias:"DMZ",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"45.2 Mbps",outTraffic:"38.6 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"SiegeFW",name:"port4",alias:"MGMT",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"1.2 Mbps",outTraffic:"0.8 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"SiegeFW",name:"vpn-ag1",alias:"VPN-AG1",adminStatus:"Up",operStatus:"Up",speed:"N/A",inTraffic:"78.4 Mbps",outTraffic:"65.2 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"SiegeFW",name:"vpn-ag2",alias:"VPN-AG2",adminStatus:"Up",operStatus:"Up",speed:"N/A",inTraffic:"92.1 Mbps",outTraffic:"84.3 Mbps",inErrors:3,outErrors:0,inDiscards:1,outDiscards:0,status:"warning"},{device:"AG1FW",name:"port1",alias:"WAN",adminStatus:"Up",operStatus:"Up",speed:"100 Mbps",inTraffic:"67.4 Mbps",outTraffic:"52.8 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"AG1FW",name:"port2",alias:"LAN",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"125.6 Mbps",outTraffic:"98.3 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"AG1FW",name:"port3",alias:"GUEST",adminStatus:"Up",operStatus:"Up",speed:"100 Mbps",inTraffic:"12.4 Mbps",outTraffic:"8.7 Mbps",inErrors:14,outErrors:3,inDiscards:8,outDiscards:2,status:"warning"},{device:"AG1FW",name:"vpn-siege",alias:"VPN-SIEGE",adminStatus:"Up",operStatus:"Up",speed:"N/A",inTraffic:"65.2 Mbps",outTraffic:"78.4 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"AG2FW",name:"port1",alias:"WAN",adminStatus:"Up",operStatus:"Up",speed:"100 Mbps",inTraffic:"89.2 Mbps",outTraffic:"76.5 Mbps",inErrors:2,outErrors:0,inDiscards:1,outDiscards:0,status:"warning"},{device:"AG2FW",name:"port2",alias:"LAN",adminStatus:"Up",operStatus:"Up",speed:"1 Gbps",inTraffic:"178.3 Mbps",outTraffic:"145.7 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"},{device:"AG2FW",name:"port3",alias:"WIFI",adminStatus:"Up",operStatus:"Down",speed:"100 Mbps",inTraffic:"0 Mbps",outTraffic:"0 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"critical"},{device:"AG2FW",name:"port4",alias:"BACKUP",adminStatus:"Down",operStatus:"Down",speed:"100 Mbps",inTraffic:"0 Mbps",outTraffic:"0 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"offline"},{device:"AG2FW",name:"vpn-siege",alias:"VPN-SIEGE",adminStatus:"Up",operStatus:"Up",speed:"N/A",inTraffic:"84.3 Mbps",outTraffic:"92.1 Mbps",inErrors:0,outErrors:0,inDiscards:0,outDiscards:0,status:"healthy"}];function cd(i){let t=null;i.innerHTML=`
    <div class="topology-page">
      <!-- Header Controls -->
      <div class="topology-header">
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <h1 class="topbar-title" style="font-size: 18px;">Live Network Topology</h1>
            <span class="badge badge-healthy" style="font-size: 10px;">GNS3 FortiGate Cluster</span>
          </div>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">
            Interactive topology simulation &bull; Click any FortiGate node or link to open deep inspection
          </div>
        </div>

        <div class="topology-controls">
          <button class="btn btn-secondary btn-sm" id="btn-recenter" title="Recenter canvas">
            ${_.refresh}
            <span>Reset View</span>
          </button>
          <button class="btn btn-primary btn-sm" id="btn-fs-topo" title="Full screen">
            ${_.maximize}
            <span>Expand</span>
          </button>
        </div>
      </div>

      <!-- Canvas Area -->
      <div class="topology-canvas-wrapper" id="topology-wrapper">
        <canvas id="network-topology-canvas"></canvas>

        <!-- Hover Tooltip -->
        <div class="topology-tooltip" id="topology-tooltip"></div>

        <!-- Legend Overlay -->
        <div class="topology-legend">
          <div class="topology-legend-item">
            <span class="status-dot healthy"></span>
            <span>Healthy (&lt;70% Load)</span>
          </div>
          <div class="topology-legend-item">
            <span class="status-dot warning"></span>
            <span>Elevated (70-85%)</span>
          </div>
          <div class="topology-legend-item">
            <span class="status-dot critical"></span>
            <span>Critical (&gt;85% Load)</span>
          </div>
          <div class="topology-legend-item">
            <span style="display: inline-block; width: 14px; height: 2px; background: #3b82f6; border-bottom: 2px dashed #3b82f6;"></span>
            <span>IPsec VPN Tunnel</span>
          </div>
        </div>
      </div>
    </div>
  `;const e=i.querySelector("#network-topology-canvas"),s=i.querySelector("#topology-tooltip");function n(r){const a=ho.filter(h=>h.device.toLowerCase()===r.name.toLowerCase()),l=co.filter(h=>h.source.toLowerCase()===r.name.toLowerCase()||h.destination.toLowerCase()===r.name.toLowerCase()),c=ld.filter(h=>h.device.toLowerCase()===r.name.toLowerCase()),d=bi.filter(h=>h.deviceId===r.id||h.device.toLowerCase()===r.name.toLowerCase());ni({title:`${r.name} — Node Inspection`,subtitle:`${r.model||"FortiGate Gateway"} • ${r.location} • IP: ${r.ip}`,width:"560px",contentHTML:`
        <div style="display: flex; flex-direction: column; gap: var(--space-5);">
          <!-- Drawer Navigation Tabs -->
          <div class="tabs" id="drawer-tabs" style="margin-bottom: 0;">
            <div class="tab active" data-target="tab-overview">Overview</div>
            <div class="tab" data-target="tab-interfaces">Interfaces (${a.length})</div>
            <div class="tab" data-target="tab-vpn">VPN (${l.length})</div>
            <div class="tab" data-target="tab-ospf">OSPF (${c.length})</div>
            <div class="tab" data-target="tab-alerts">Alerts (${d.length})</div>
          </div>

          <!-- Tab Content 1: Overview -->
          <div class="drawer-tab-pane" id="tab-overview" style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <span style="font-weight: 600; font-size: 14px;">Hardware & Health Status</span>
                ${rt(r.status)}
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <span>CPU Utilization</span>
                    <strong style="color: ${r.cpu>80?"var(--color-critical)":"var(--color-text-primary)"};">${r.cpu}%</strong>
                  </div>
                  <div style="height: 6px; border-radius: 3px; background: var(--color-border); overflow: hidden;">
                    <div style="width: ${r.cpu}%; height: 100%; background: ${r.cpu>80?"var(--color-critical)":"var(--color-primary)"};"></div>
                  </div>
                </div>

                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <span>Memory Utilization</span>
                    <strong style="color: ${r.memory>80?"var(--color-critical)":"var(--color-text-primary)"};">${r.memory}%</strong>
                  </div>
                  <div style="height: 6px; border-radius: 3px; background: var(--color-border); overflow: hidden;">
                    <div style="width: ${r.memory}%; height: 100%; background: ${r.memory>80?"var(--color-warning)":"var(--color-primary)"};"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">System Identification</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Management IP</td><td><strong>${r.ip}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Topology Role</td><td>${r.role}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Serial Number</td><td><code>${r.serial||"FG100F20240001"}</code></td></tr>
                <tr><td style="color: var(--color-text-muted);">Firmware Release</td><td>${r.firmware||"FortiOS 7.4.3"}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Continuous Uptime</td><td>${ko(r.uptime||864e3)}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Concurrent Sessions</td><td>${(r.sessions||3200).toLocaleString()} active</td></tr>
              </table>
            </div>

            <div style="display: flex; gap: 8px;">
              <button class="btn btn-primary btn-sm" id="btn-device-reboot" style="flex: 1;">Diagnostic Ping</button>
              <button class="btn btn-secondary btn-sm" id="btn-device-cli" style="flex: 1;">FortiOS WebCLI</button>
            </div>
          </div>

          <!-- Tab Content 2: Interfaces -->
          <div class="drawer-tab-pane" id="tab-interfaces" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Port</th>
                  <th>Alias</th>
                  <th>Oper</th>
                  <th>Speed</th>
                  <th>Traffic In/Out</th>
                </tr>
              </thead>
              <tbody>
                ${a.map(h=>`
                  <tr>
                    <td><strong>${h.name}</strong></td>
                    <td>${h.alias}</td>
                    <td>${rt(h.status,h.operStatus)}</td>
                    <td>${h.speed}</td>
                    <td style="font-size: 11px;">${h.inTraffic} / ${h.outTraffic}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 3: VPN Tunnels -->
          <div class="drawer-tab-pane" id="tab-vpn" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Tunnel</th>
                  <th>Peer</th>
                  <th>Status</th>
                  <th>Latency</th>
                  <th>Throughput</th>
                </tr>
              </thead>
              <tbody>
                ${l.map(h=>`
                  <tr>
                    <td><strong>${h.name}</strong></td>
                    <td>${h.destinationIP}</td>
                    <td>${rt(h.status,h.phase1)}</td>
                    <td>${h.latency} ms</td>
                    <td>${h.inTraffic}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 4: OSPF -->
          <div class="drawer-tab-pane" id="tab-ospf" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Neighbor ID</th>
                  <th>Interface</th>
                  <th>State</th>
                  <th>Dead Timer</th>
                </tr>
              </thead>
              <tbody>
                ${c.map(h=>`
                  <tr>
                    <td><strong>${h.neighborId}</strong></td>
                    <td>${h.interface}</td>
                    <td><span class="badge badge-healthy">${h.state}</span></td>
                    <td>${h.deadTime}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 5: Alerts -->
          <div class="drawer-tab-pane" id="tab-alerts" style="display: none;">
            ${d.length===0?`
              <div style="text-align: center; padding: 24px; color: var(--color-text-muted); font-size: 13px;">
                No active anomalies for this FortiGate.
              </div>
            `:`
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${d.map(h=>`
                  <div class="card" style="padding: 10px; border-left: 3px solid var(--color-${h.severity});">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                      <span style="font-weight: 600; font-size: 13px;">${h.title}</span>
                      ${rt(h.severity)}
                    </div>
                    <div style="font-size: 12px; color: var(--color-text-secondary);">${h.message}</div>
                  </div>
                `).join("")}
              </div>
            `}
          </div>
        </div>
      `,onMounted:h=>{const u=h.querySelectorAll("#drawer-tabs .tab"),f=h.querySelectorAll(".drawer-tab-pane");u.forEach(m=>{m.addEventListener("click",()=>{u.forEach(v=>v.classList.remove("active")),f.forEach(v=>v.style.display="none"),m.classList.add("active");const p=m.dataset.target,g=h.querySelector(`#${p}`);g&&(g.style.display="flex")})})}})}function o(r){oi({title:`${r.label} — Link Telemetry`,maxWidth:"600px",contentHTML:`
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 13px; color: var(--color-text-muted);">Connection Path</div>
              <div style="font-weight: 700; font-size: 16px;">${r.source.toUpperCase()} &harr; ${r.target.toUpperCase()}</div>
            </div>
            ${rt(r.status)}
          </div>

          <div class="grid grid-3" style="gap: var(--space-3);">
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Latency</div>
              <div style="font-size: 20px; font-weight: 700; color: var(--color-text-primary); margin-top: 4px;">${r.latency}</div>
            </div>
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Packet Loss</div>
              <div style="font-size: 20px; font-weight: 700; color: ${parseFloat(r.loss)>0?"var(--color-warning)":"var(--color-healthy)"}; margin-top: 4px;">${r.loss}</div>
            </div>
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Current Load</div>
              <div style="font-size: 20px; font-weight: 700; color: var(--color-text-primary); margin-top: 4px;">${r.throughput}</div>
            </div>
          </div>

          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Crypto & Security Association</div>
            <table class="data-table" style="font-size: 12px;">
              <tr><td style="color: var(--color-text-muted);">Tunnel Architecture</td><td>IPsec Route-based (VTI)</td></tr>
              <tr><td style="color: var(--color-text-muted);">Phase 1 Proposal</td><td>AES256-GCM / SHA256 / DH Group 14 (Established)</td></tr>
              <tr><td style="color: var(--color-text-muted);">Phase 2 Proposal</td><td>ESP AES256-GCM / PFS Enabled (Active SA)</td></tr>
              <tr><td style="color: var(--color-text-muted);">OSPF Adjacency</td><td>Area 0.0.0.0 (Hello: 10s, Dead: 40s) &bull; State: FULL</td></tr>
            </table>
          </div>
        </div>
      `})}return t=hn(e,s,{onDeviceClick:n,onLinkClick:o}),i.querySelector("#btn-recenter").addEventListener("click",()=>{t&&(t.destroy(),t=hn(e,s,{onDeviceClick:n,onLinkClick:o}))}),i.querySelector("#btn-fs-topo").addEventListener("click",()=>{const r=i.querySelector("#topology-wrapper");r.requestFullscreen&&r.requestFullscreen()}),()=>{t&&t.destroy()}}const un=[{id:1,title:"Daily Network Report",period:"September 18, 2026",generated:"2026-09-18T06:00:00Z",status:"ready",type:"daily",icon:"activity"},{id:2,title:"Weekly Performance Report",period:"Sep 12 — Sep 18, 2026",generated:"2026-09-18T08:00:00Z",status:"ready",type:"weekly",icon:"barChart"},{id:3,title:"Monthly Executive Summary",period:"August 2026",generated:"2026-09-01T06:00:00Z",status:"ready",type:"monthly",icon:"fileText"},{id:4,title:"Availability Report",period:"Last 30 Days",generated:"2026-09-18T07:00:00Z",status:"ready",type:"monthly",icon:"checkCircle"},{id:5,title:"Incident Summary",period:"September 2026",generated:"2026-09-18T09:00:00Z",status:"generating",type:"monthly",icon:"alertTriangle"},{id:6,title:"Network Health Report",period:"Q3 2026",generated:"2026-09-15T06:00:00Z",status:"ready",type:"quarterly",icon:"shield"}],dd=[{id:1,time:"09:12",device:"AG1FW",event:"CPU utilization increase",description:"CPU usage rose from 45% to 62% following traffic spike on LAN interface",severity:"warning"},{id:2,time:"10:42",device:"AG2FW",event:"Interface port3 down",description:"WIFI interface went operationally down. Admin status remains Up.",severity:"critical"},{id:3,time:"11:03",device:"VPN",event:"Tunnel Siege-AG2 recovered",description:"IPsec tunnel phase 2 re-established after brief interruption",severity:"healthy"},{id:4,time:"11:28",device:"AG2FW",event:"High CPU alert triggered",description:"CPU exceeded 85% threshold. Elevated session count identified as root cause.",severity:"critical"},{id:5,time:"12:20",device:"OSPF",event:"Neighbor state change",description:"OSPF adjacency between SiegeFW and AG1FW briefly transitioned states",severity:"warning"},{id:6,time:"13:15",device:"SiegeFW",event:"Traffic increase detected",description:"WAN interface throughput increased by 23% compared to baseline",severity:"info"},{id:7,time:"14:02",device:"AG2FW",event:"Memory usage high",description:"Memory utilization reached 82%. Session table consuming significant resources.",severity:"critical"},{id:8,time:"14:45",device:"SiegeFW",event:"Firmware update notification",description:"FortiOS 7.4.4 available. Scheduled for next maintenance window.",severity:"info"}];function fn({columns:i,data:t,searchPlaceholder:e="Search records...",filterOptions:s=[],onRowClick:n=null,emptyMessage:o="No matching records found"}){const r=document.createElement("div");r.className="data-table-wrapper",[...t];let a={col:null,dir:"asc"},l="",c="all";const d=document.createElement("div");d.className="data-table-toolbar";const h=document.createElement("div");h.className="data-table-search",h.innerHTML=`
    ${_.search}
    <input type="text" placeholder="${e}" />
  `;const u=h.querySelector("input"),f=document.createElement("div");if(f.className="data-table-filters",s.length>0){const k=document.createElement("select");k.className="btn btn-secondary btn-sm",k.style.padding="var(--space-2) var(--space-3)",k.innerHTML=`
      <option value="all">All Categories</option>
      ${s.map(y=>`<option value="${y.value}">${y.label}</option>`).join("")}
    `,k.addEventListener("change",y=>{c=y.target.value,S()}),f.appendChild(k)}d.appendChild(h),d.appendChild(f),r.appendChild(d);const m=document.createElement("div");m.style.overflowX="auto";const p=document.createElement("table");p.className="data-table";const g=document.createElement("thead"),v=document.createElement("tr");i.forEach(k=>{const y=document.createElement("th");y.innerHTML=`
      <span>${k.label}</span>
      ${k.sortable!==!1?'<span class="sort-icon">▲▼</span>':""}
    `,k.sortable!==!1&&(y.style.cursor="pointer",y.addEventListener("click",()=>{a.col===k.key?a.dir=a.dir==="asc"?"desc":"asc":(a.col=k.key,a.dir="asc"),g.querySelectorAll("th").forEach(b=>b.classList.remove("sorted")),y.classList.add("sorted");const M=y.querySelector(".sort-icon");M&&(M.textContent=a.dir==="asc"?"▲":"▼"),S()})),v.appendChild(y)}),g.appendChild(v),p.appendChild(g);const w=document.createElement("tbody");p.appendChild(w),m.appendChild(p),r.appendChild(m);function S(){let k=[...t];if(c!=="all"&&(k=k.filter(y=>{var M,b,x;return((M=y.device)==null?void 0:M.toLowerCase())===c.toLowerCase()||((b=y.severity)==null?void 0:b.toLowerCase())===c.toLowerCase()||((x=y.status)==null?void 0:x.toLowerCase())===c.toLowerCase()})),l.trim()!==""){const y=l.toLowerCase();k=k.filter(M=>Object.values(M).some(b=>String(b).toLowerCase().includes(y)))}if(a.col&&k.sort((y,M)=>{let b=y[a.col],x=M[a.col];return typeof b=="number"&&typeof x=="number"?a.dir==="asc"?b-x:x-b:(b=String(b||"").toLowerCase(),x=String(x||"").toLowerCase(),a.dir==="asc"?b.localeCompare(x):x.localeCompare(b))}),w.innerHTML="",k.length===0){const y=document.createElement("tr");y.innerHTML=`
        <td colspan="${i.length}" style="text-align: center; padding: var(--space-8); color: var(--color-text-muted);">
          ${o}
        </td>
      `,w.appendChild(y);return}k.forEach(y=>{const M=document.createElement("tr");M.style.cursor=n?"pointer":"default",i.forEach(b=>{const x=document.createElement("td");b.render?x.innerHTML=b.render(y[b.key],y):x.textContent=y[b.key]!==void 0?y[b.key]:"—",M.appendChild(x)}),n&&M.addEventListener("click",()=>n(y)),w.appendChild(M)})}return u.addEventListener("input",k=>{l=k.target.value,S()}),S(),r}function hd(i=[]){const t=document.createElement("div");return t.className="timeline",i.forEach(e=>{const s=document.createElement("div");s.className="timeline-item";const n=e.severity||"info";s.innerHTML=`
      <div class="timeline-dot ${n}"></div>
      <div class="timeline-time">${e.time} &bull; <strong style="color: var(--color-text-primary);">${e.device}</strong></div>
      <div class="timeline-title">${e.event}</div>
      <div class="timeline-desc">${e.description}</div>
    `,t.appendChild(s)}),t}function ud(i){i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Command Center</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.monitor}
            <span>NOC Supervision Matrix</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Live Polling Every 30s</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>SNMP / FortiOS Agent Connected</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-export-telemetry">
          ${_.download}
          <span>Export Logs</span>
        </button>
        <button class="btn btn-primary btn-sm" id="btn-refresh-command">
          ${_.refresh}
          <span>Poll Now</span>
        </button>
      </div>
    </div>

    <!-- 6 Operational Summary Metric Cards -->
    <div class="grid grid-6" style="margin-bottom: var(--space-8); gap: var(--space-3);">
      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Gateways</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">3 / 3</div>
        <div style="font-size: 11px; color: var(--color-healthy);">100% Online</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Interfaces</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">26</div>
        <div style="font-size: 11px; color: var(--color-warning);">23 Up &bull; 3 Warn/Down</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">VPN Tunnels</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">4 / 4</div>
        <div style="font-size: 11px; color: var(--color-healthy);">Phase 1 & 2 Up</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">OSPF Peers</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">4</div>
        <div style="font-size: 11px; color: var(--color-healthy);">All FULL State</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Routing Table</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">18</div>
        <div style="font-size: 11px; color: var(--color-text-muted);">Active Prefixes</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Alerts</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-critical); margin: 4px 0;">2</div>
        <div style="font-size: 11px; color: var(--color-critical);">Critical items</div>
      </div>
    </div>

    <!-- Main Content Area: Interfaces + Timeline -->
    <div style="display: grid; grid-template-columns: 1fr 340px; gap: var(--space-6); margin-bottom: var(--space-8);">
      <!-- Left: Interface Supervision Table -->
      <div style="display: flex; flex-direction: column; gap: var(--space-4);">
        <div class="section-header" style="margin-bottom: 0;">
          <div>
            <span class="section-title">Network Interface Telemetry</span>
            <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Real-time throughput, operational statuses & errors</div>
          </div>
        </div>

        <div id="interface-table-container"></div>
      </div>

      <!-- Right: Live Event Timeline -->
      <div class="card" style="display: flex; flex-direction: column; height: 100%;">
        <div class="card-header">
          <div class="card-title" style="font-size: 14px;">Incident & Event Timeline</div>
          <span class="badge badge-primary">24h Log</span>
        </div>
        <div style="overflow-y: auto; max-height: 520px; padding-right: 8px;" id="timeline-container"></div>
      </div>
    </div>

    <!-- Lower Section: VPN Tunnel Telemetry Table -->
    <div class="section">
      <div class="section-header">
        <div>
          <span class="section-title">Site-to-Site IPsec VPN Tunnels</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Cross-branch encrypted links between Hub and Spoke firewalls</div>
        </div>
      </div>

      <div id="vpn-table-container"></div>
    </div>
  `;const t=i.querySelector("#interface-table-container"),e=fn({searchPlaceholder:"Search port, alias, or device...",filterOptions:[{label:"SiegeFW (Hub)",value:"SiegeFW"},{label:"AG1FW (Branch 1)",value:"AG1FW"},{label:"AG2FW (Branch 2)",value:"AG2FW"},{label:"Critical / Down",value:"critical"},{label:"Warning",value:"warning"}],columns:[{key:"device",label:"Device",sortable:!0,render:a=>`<strong>${a}</strong>`},{key:"name",label:"Port",sortable:!0},{key:"alias",label:"Alias",sortable:!0},{key:"status",label:"Oper Status",sortable:!0,render:(a,l)=>rt(a,l.operStatus)},{key:"speed",label:"Speed",sortable:!0},{key:"inTraffic",label:"Inbound",sortable:!0},{key:"outTraffic",label:"Outbound",sortable:!0},{key:"inErrors",label:"Errors / Discards",sortable:!0,render:(a,l)=>{const c=(l.inErrors||0)+(l.inDiscards||0);return c>0?`<span style="color: var(--color-warning); font-weight: 600;">${c} pkts</span>`:'<span style="color: var(--color-text-muted);">0</span>'}}],data:ho,onRowClick:a=>{ni({title:`${a.device} • ${a.name} (${a.alias})`,subtitle:"Interface Telemetry Details",contentHTML:`
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="font-weight: 600;">Port Status</span>
                ${rt(a.status,a.operStatus)}
              </div>
              <div style="font-size: 13px; color: var(--color-text-secondary);">
                Admin Status: <strong>${a.adminStatus}</strong> &bull; Oper Status: <strong>${a.operStatus}</strong> &bull; Link Speed: <strong>${a.speed}</strong>
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Traffic Rates</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Inbound Throughput</td><td><strong>${a.inTraffic}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Outbound Throughput</td><td><strong>${a.outTraffic}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">CRC / Input Errors</td><td>${a.inErrors}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Packet Discards</td><td>${a.inDiscards}</td></tr>
              </table>
            </div>

            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary btn-sm" style="flex: 1;">Clear Counters</button>
              <button class="btn btn-primary btn-sm" style="flex: 1;">Run Cable Test</button>
            </div>
          </div>
        `})}});t.appendChild(e),i.querySelector("#timeline-container").appendChild(hd(dd));const n=i.querySelector("#vpn-table-container"),o=fn({searchPlaceholder:"Search tunnel or gateway...",columns:[{key:"name",label:"Tunnel ID",sortable:!0,render:a=>`<strong>${a}</strong>`},{key:"source",label:"Local Gateway",sortable:!0},{key:"destination",label:"Remote Peer",sortable:!0},{key:"status",label:"Tunnel Status",sortable:!0,render:a=>rt(a,a==="healthy"?"UP":"DEGRADED")},{key:"latency",label:"Latency",sortable:!0,render:a=>`<strong>${a} ms</strong>`},{key:"packetLoss",label:"Loss %",sortable:!0,render:a=>a>0?`<span style="color: var(--color-warning);">${a}%</span>`:"0%"},{key:"inTraffic",label:"Inbound Rate",sortable:!0},{key:"outTraffic",label:"Outbound Rate",sortable:!0},{key:"encryption",label:"Cipher Suite",sortable:!1,render:(a,l)=>`<span style="font-size: 11px; color: var(--color-text-muted);">${a} / ${l.authentication}</span>`}],data:co});n.appendChild(o);const r=i.querySelector("#btn-refresh-command");r.addEventListener("click",()=>{r.innerHTML="<span>Polling SNMP MIBs...</span>",setTimeout(()=>{r.innerHTML=`${_.checkCircle} <span>Telemetry Fresh</span>`,setTimeout(()=>{r.innerHTML=`${_.refresh} <span>Poll Now</span>`},1500)},600)})}function fd(i){const e=_t().currentUser||{roleId:"network_manager"},s=vn(e.roleId||"network_manager"),n=Lo(bn,s,"category"),o=n.find(p=>p.featured)||n[0],r=n.filter(p=>p.id!==o.id),a=["All Categories","Cybersecurity","Network","Infrastructure","Technology","Cloud","Telecom","AI"];i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Global Radar</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.radar}
            <span>Open-Source Cyber & Telecom Intelligence</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Targeting Financial & Banking Infrastructure</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Feed Active: 16 Stories Processed</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2); align-items: center;">
        <div class="data-table-search" style="min-width: 220px;">
          ${_.search}
          <input type="text" id="radar-search-input" placeholder="Search news feeds..." />
        </div>
      </div>
    </div>

    <!-- Featured Hero Story -->
    <div class="card" id="radar-hero-card" style="padding: 0; overflow: hidden; margin-bottom: var(--space-8); cursor: pointer; border: 1px solid var(--color-border); background: linear-gradient(135deg, rgba(30,38,66,0.9) 0%, rgba(15,23,42,0.95) 100%);">
      <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 0;">
        <div style="padding: var(--space-8); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--space-3);">
              <span class="badge badge-critical">Featured Intelligence</span>
              <span class="badge badge-primary">${o.category}</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">&bull; ${o.date}</span>
            </div>
            <h2 style="font-size: 22px; font-weight: 700; line-height: 1.3; margin-bottom: var(--space-3); color: var(--color-text-primary);">
              ${o.title}
            </h2>
            <p style="font-size: 14px; color: var(--color-text-secondary); line-height: 1.6;">
              ${o.excerpt}
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-4); margin-top: var(--space-6);">
            <button class="btn btn-primary btn-sm">
              <span>Read Threat Analysis</span>
              ${_.arrowRight}
            </button>
            <span style="font-size: 12px; color: var(--color-text-muted);">Region: <strong>${o.region||"MENA / Global"}</strong></span>
          </div>
        </div>

        <div style="background: var(--color-bg-secondary); min-height: 240px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;">
          <svg width="100%" height="100%" viewBox="0 0 500 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ef4444" stop-opacity="0.3" />
                <stop offset="100%" stop-color="#1e2642" stop-opacity="0.9" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grad)" />
            <circle cx="250" cy="150" r="90" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,4" />
            <circle cx="250" cy="150" r="140" fill="none" stroke="#3b82f6" stroke-width="1" stroke-dasharray="8,8" />
            <path d="M50,150 L450,150 M250,20 L250,280" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
            <circle cx="250" cy="150" r="6" fill="#ef4444" />
          </svg>
          <div style="position: absolute; bottom: 16px; right: 16px; font-size: 11px; color: var(--color-text-muted); background: rgba(0,0,0,0.6); padding: 4px 8px; border-radius: 4px;">
            Attijari Cyber Threat Radar
          </div>
        </div>
      </div>
    </div>

    <!-- Category Filter Tabs -->
    <div class="tabs" id="radar-tabs" style="margin-bottom: var(--space-6);">
      ${a.map((p,g)=>`
        <div class="tab ${g===0?"active":""}" data-category="${p}">
          ${p}
        </div>
      `).join("")}
    </div>

    <!-- News Grid Container -->
    <div class="grid grid-3" id="radar-news-grid" style="gap: var(--space-5);"></div>
  `;const l=i.querySelector("#radar-news-grid");let c="All Categories",d="";function h(p){oi({title:p.title,maxWidth:"680px",contentHTML:`
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; gap: 8px; align-items: center; font-size: 12px; color: var(--color-text-muted);">
            <span class="badge badge-primary">${p.category}</span>
            <span>Region: <strong>${p.region||"International"}</strong></span>
            <span>&bull;</span>
            <span>Published: ${p.date}</span>
          </div>

          <div style="font-size: 14px; line-height: 1.6; color: var(--color-text-secondary);">
            <p style="font-size: 15px; font-weight: 500; color: var(--color-text-primary); margin-bottom: 12px;">
              ${p.excerpt}
            </p>
            <p style="margin-bottom: 12px;">
              Enterprise security advisory: Modern financial networks require synchronized telemetry between Central Hub gateways and regional agency endpoints.
              The FortiGate cluster deployed at Attijari leverages automated policy synchronization, IPSec route-based failover, and deep packet inspection to mitigate lateral infection.
            </p>
            <div class="card" style="background: var(--color-bg-secondary); margin-top: 12px;">
              <div style="font-weight: 600; font-size: 13px; color: var(--color-text-primary); margin-bottom: 4px;">Supervision Guidance</div>
              <div style="font-size: 12px; color: var(--color-text-secondary);">
                Maintain signature database updates on SiegeFW, AG1FW, and AG2FW. Current signature level is synchronized.
              </div>
            </div>
          </div>
        </div>
      `})}function u(){l.innerHTML="";let p=[...r];if(c!=="All Categories"&&(p=p.filter(g=>g.category.toLowerCase()===c.toLowerCase())),d.trim()!==""){const g=d.toLowerCase();p=p.filter(v=>v.title.toLowerCase().includes(g)||v.excerpt.toLowerCase().includes(g)||v.category.toLowerCase().includes(g))}if(p.length===0){l.innerHTML=`
        <div style="grid-column: 1 / -1; padding: 48px; text-align: center; color: var(--color-text-muted);">
          No radar articles match the selected category or search query.
        </div>
      `;return}p.forEach(g=>{l.appendChild(yn(g,h))})}i.querySelector("#radar-hero-card").addEventListener("click",()=>{h(o)});const f=i.querySelectorAll("#radar-tabs .tab");f.forEach(p=>{p.addEventListener("click",()=>{f.forEach(g=>g.classList.remove("active")),p.classList.add("active"),c=p.dataset.category,u()})}),i.querySelector("#radar-search-input").addEventListener("input",p=>{d=p.target.value,u()}),u()}function pd(i){i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Executive Reports</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.fileText}
            <span>Governance & Audit Archive</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Standardized Enterprise Format</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>6 Reports Available</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" id="btn-generate-report">
          ${_.zap}
          <span>Generate Custom Report</span>
        </button>
      </div>
    </div>

    <!-- Reports Grid -->
    <div class="grid grid-3" style="gap: var(--space-5);" id="reports-grid">
      ${un.map(e=>{const s=_[e.icon]||_.fileText;return`
          <div class="report-card" data-report-id="${e.id}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div class="report-card-icon">
                ${s}
              </div>
              ${rt(e.status==="ready"?"healthy":"warning",e.status==="ready"?"Available":"Generating")}
            </div>

            <div class="report-card-title">${e.title}</div>
            <div class="report-card-meta">
              <div>Coverage: <strong>${e.period}</strong></div>
              <div style="margin-top: 2px;">Generated: ${new Date(e.generated).toLocaleDateString()} &bull; Type: ${e.type.toUpperCase()}</div>
            </div>

            <div class="report-card-actions">
              <button class="btn btn-primary btn-sm btn-preview-report" data-id="${e.id}" style="flex: 1;">
                ${_.eye}
                <span>View Report</span>
              </button>
              <button class="btn btn-secondary btn-sm btn-download-report" data-id="${e.id}" title="Download PDF">
                ${_.download}
              </button>
            </div>
          </div>
        `}).join("")}
    </div>
  `;function t(e){oi({title:`${e.title} — Executive Document Preview`,maxWidth:"720px",contentHTML:`
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <!-- PDF Document Header -->
          <div style="border-bottom: 2px solid var(--color-border); padding-bottom: var(--space-4); display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <img src="/logo.png" alt="Logo" style="width: 32px; height: 32px; object-fit: contain;" onerror="this.outerHTML=''" />
              <div>
                <div style="font-weight: 700; font-size: 16px;">ATTIJARI BANK • DIRECTION DES SYSTÈMES D'INFORMATION</div>
                <div style="font-size: 11px; color: var(--color-text-muted);">Ref: ATT-NOC-2026-REP-${e.id} &bull; Security Level: INTERNAL CONFIDENTIAL</div>
              </div>
            </div>
            <span class="badge badge-primary">${e.type.toUpperCase()}</span>
          </div>

          <!-- Summary narrative -->
          <div class="card" style="background: var(--color-bg-secondary);">
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Executive Operational Assessment</div>
            <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.6;">
              During the period covered (<strong>${e.period}</strong>), the Attijari FortiGate infrastructure maintained an overall SLA compliance of <strong>99.7%</strong>.
              Core Hub (SiegeFW) and Agency 1 (AG1FW) operated within nominal metrics. Agency 2 (AG2FW) experienced short-term CPU elevated load that was successfully isolated.
            </p>
          </div>

          <!-- Key Metrics Table -->
          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Consolidated Node SLA & Performance</div>
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>FortiGate Node</th>
                  <th>Location</th>
                  <th>Uptime SLA</th>
                  <th>Mean Latency</th>
                  <th>Active Sessions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>SiegeFW (Hub)</strong></td>
                  <td>Siège Central</td>
                  <td><span class="badge badge-healthy">99.98%</span></td>
                  <td>— (Core)</td>
                  <td>12,840</td>
                </tr>
                <tr>
                  <td><strong>AG1FW (Spoke 1)</strong></td>
                  <td>Agence 1</td>
                  <td><span class="badge badge-healthy">99.85%</span></td>
                  <td>8.2 ms</td>
                  <td>4,210</td>
                </tr>
                <tr>
                  <td><strong>AG2FW (Spoke 2)</strong></td>
                  <td>Agence 2</td>
                  <td><span class="badge badge-warning">99.42%</span></td>
                  <td>45.0 ms</td>
                  <td>6,820</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Incident Summary -->
          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Compliance & Signature Verification</div>
            <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.5;">
              &bull; <strong>IPsec Tunnel Encryption:</strong> Verified compliant with AES-256-GCM banking standards.<br/>
              &bull; <strong>OSPF Adjacencies:</strong> Area 0.0.0.0 converged with zero permanent route drops.<br/>
              &bull; <strong>Audit Approval:</strong> Validated by Operations Security & Infrastructure Bureau.
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;">
            <button class="btn btn-primary btn-sm" id="btn-modal-pdf-download">
              ${_.download}
              <span>Download Signed PDF</span>
            </button>
          </div>
        </div>
      `})}i.querySelectorAll(".btn-preview-report").forEach(e=>{e.addEventListener("click",()=>{const s=Number(e.dataset.id),n=un.find(o=>o.id===s);n&&t(n)})}),i.querySelectorAll(".btn-download-report").forEach(e=>{e.addEventListener("click",()=>{e.innerHTML=`${_.checkCircle}`,setTimeout(()=>{e.innerHTML=`${_.download}`},1500)})}),i.querySelector("#btn-generate-report").addEventListener("click",()=>{const e=i.querySelector("#btn-generate-report");e.innerHTML="<span>Compiling Cluster Audit...</span>",setTimeout(()=>{e.innerHTML=`${_.checkCircle} <span>Report Ready</span>`,setTimeout(()=>{e.innerHTML=`${_.zap} <span>Generate Custom Report</span>`},2e3)},800)})}function uo(i){const e=_t().currentUser||gt[0];i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">User Profile</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.user}
            <span>Account Credentials & Preferences</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Role-Based Supervision Authorization</span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-profile-logout" style="color: var(--color-critical); border-color: rgba(239, 68, 68, 0.3);">
          ${_.logOut}
          <span>Terminate Session</span>
        </button>
      </div>
    </div>

    <!-- Main Profile Identity Card -->
    <div class="card" style="margin-bottom: var(--space-8); background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-secondary) 100%);">
      <div style="display: flex; align-items: center; gap: var(--space-6); flex-wrap: wrap;">
        <div style="width: 72px; height: 72px; border-radius: var(--radius-full); background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; color: white; box-shadow: 0 4px 16px rgba(59,130,246,0.35);">
          ${e.name.split(" ").map(s=>s[0]).join("").slice(0,2).toUpperCase()}
        </div>

        <div style="flex: 1; min-width: 260px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 4px;">
            <h2 style="font-size: 22px; font-weight: 700; color: var(--color-text-primary); margin: 0;">${e.name}</h2>
            <span class="badge badge-primary">${e.role}</span>
          </div>
          <div style="font-size: 13px; color: var(--color-text-muted); display: flex; gap: 12px; flex-wrap: wrap;">
            <span>${e.email}</span>
            <span>&bull;</span>
            <span>Direction des Systèmes d'Information (DSI)</span>
            <span>&bull;</span>
            <span>Attijari Bank • Siège Tunis</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Switch Demo Persona Grid -->
    <div class="section">
      <div class="section-header">
        <div>
          <span class="section-title">Live Role & Persona Switcher</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Switch persona to observe dynamic role-based dashboard prioritization</div>
        </div>
      </div>

      <div class="grid grid-4" style="gap: var(--space-4);" id="persona-switch-grid">
        ${gt.map(s=>{const n=s.id===e.id;return`
            <div class="card interactive persona-card ${n?"selected":""}" data-user-id="${s.id}" style="${n?"border-color: var(--color-primary); background: var(--color-primary-light);":""} cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="badge ${n?"badge-primary":"badge-info"}" style="font-size: 10px;">${n?"Active Persona":"Available"}</span>
                <span style="font-size: 11px; color: var(--color-text-muted);">Role #${s.id}</span>
              </div>
              <div style="font-weight: 700; font-size: 15px; color: var(--color-text-primary);">${s.name}</div>
              <div style="font-size: 13px; color: var(--color-primary); font-weight: 600; margin: 2px 0 6px;">${s.role}</div>
              <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.4;">
                ${s.roleId==="network_manager"?"Focus: Bandwidth, latency, OSPF & FortiGate interfaces.":s.roleId==="security_manager"?"Focus: Threat anomalies, IPsec cipher suites & policy logs.":s.roleId==="infra_manager"?"Focus: High availability, uptime SLA & gateway hardware.":"Focus: Strategic KPIs, enterprise SLA & monthly reporting."}
              </div>
            </div>
          `}).join("")}
      </div>
    </div>

    <!-- Preferences & Subscriptions -->
    <div class="grid grid-2" style="gap: var(--space-6);">
      <!-- Left: News Interests -->
      <div class="card">
        <div class="card-header">
          <div class="card-title" style="font-size: 15px;">Intelligence Topics & Radar Feeds</div>
          <span class="badge badge-primary">Curated</span>
        </div>
        <p style="font-size: 13px; color: var(--color-text-secondary); margin-bottom: var(--space-4);">
          Topics highlighted on your Executive Cockpit and Global Radar briefing.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;" id="topics-chips">
          ${["Cybersecurity","Network Infrastructure","Fintech Security","Cloud & SD-WAN","Banking Regulations","Tunisia Telecom","AI Operations"].map(s=>`
            <button class="btn btn-secondary btn-sm topic-tag active" style="font-size: 12px; border-radius: var(--radius-full);">
              ${s} ✓
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Right: Alert Notifications Subscriptions -->
      <div class="card">
        <div class="card-header">
          <div class="card-title" style="font-size: 15px;">Dispatch Channels & Notifications</div>
          <span class="badge badge-healthy">Active</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">Critical CPU & Threshold Triggers</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Instant banner alerts when FortiGate load &gt; 85%</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">VPN Tunnel State Transitions</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Alert on IPsec phase 1 or 2 reconnection events</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">Daily Executive Intelligence Digest</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Morning summary of network health at 07:00 UTC</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `,i.querySelectorAll(".persona-card").forEach(s=>{s.addEventListener("click",()=>{const n=Number(s.dataset.userId),o=gt.find(r=>r.id===n);o&&(bt({currentUser:o}),uo(i))})}),i.querySelectorAll(".topic-tag").forEach(s=>{s.addEventListener("click",()=>{s.classList.toggle("active"),s.classList.contains("active")?(s.textContent=s.textContent.replace(" +","")+" ✓",s.style.background="var(--color-primary-light)",s.style.borderColor="var(--color-primary)"):(s.textContent=s.textContent.replace(" ✓","")+" +",s.style.background="var(--color-surface)",s.style.borderColor="var(--color-border)")})}),i.querySelector("#btn-profile-logout").addEventListener("click",()=>{bo(),et("#/login")})}function Di(i){const t=We();i.innerHTML=`
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Portal Settings</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${_.settings}
            <span>System Preferences & Architecture Links</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Configuration v1.4</span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" id="btn-save-settings">
          ${_.checkCircle}
          <span>Save Changes</span>
        </button>
      </div>
    </div>

    <!-- Settings Sections Grid -->
    <div style="display: flex; flex-direction: column; gap: var(--space-6); max-width: 900px;">
      <!-- Section 1: Appearance & UI -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Appearance & Display Modes</div>
            <div class="card-subtitle">Choose interface theme, accent styling and canvas dynamics</div>
          </div>
          <span class="badge badge-primary">UI Tokens</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-5);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Interface Theme</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Dark mode reduces eye strain in NOC environments; light mode suitable for daytime reports.</div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-sm ${t==="dark"?"btn-primary":"btn-secondary"}" id="theme-btn-dark">
                ${_.moon}
                <span>Dark Theme</span>
              </button>
              <button class="btn btn-sm ${t==="light"?"btn-primary":"btn-secondary"}" id="theme-btn-light">
                ${_.sun}
                <span>Light Theme</span>
              </button>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: var(--space-4);">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Animated Topology Flow Particles</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Display real-time packet movement animations along network topology links.</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked id="toggle-particles" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- Section 2: Supervision Thresholds -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Supervision & Anomaly Thresholds</div>
            <div class="card-subtitle">Values triggering warning and critical state escalations across FortiGates</div>
          </div>
          <span class="badge badge-warning">NOC Rules</span>
        </div>

        <div class="grid grid-3" style="gap: var(--space-4);">
          <div class="form-group">
            <label class="form-label" for="thresh-cpu">CPU Alert Threshold (%)</label>
            <input type="number" class="form-input" id="thresh-cpu" value="85" min="50" max="95" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Trigger critical alert when exceeded</div>
          </div>

          <div class="form-group">
            <label class="form-label" for="thresh-mem">Memory Threshold (%)</label>
            <input type="number" class="form-input" id="thresh-mem" value="80" min="50" max="95" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Flag memory pool saturation</div>
          </div>

          <div class="form-group">
            <label class="form-label" for="thresh-lat">VPN Latency SLA (ms)</label>
            <input type="number" class="form-input" id="thresh-lat" value="40" min="10" max="150" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Max permissible tunnel latency</div>
          </div>
        </div>
      </div>

      <!-- Section 3: Integration Bridge Preparation (SQL Server & Power BI) -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Backend & SQL Server Bridge Preparation</div>
            <div class="card-subtitle">Ready for future database and Power BI connectivity configuration</div>
          </div>
          <span class="badge badge-info">Future Integrations</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div class="form-group">
            <label class="form-label" for="sql-conn-str">SQL Server Connection String (SSMS / Azure SQL)</label>
            <input type="text" class="form-input" id="sql-conn-str" value="Server=tcp:sql-attijari-noc.database.windows.net,1433;Database=FortiGateSupervision;User ID=attijari_admin;" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Direct connection string used by your backend ingestion script</div>
          </div>

          <div class="grid grid-2" style="gap: var(--space-4);">
            <div class="form-group">
              <label class="form-label" for="pbi-workspace-id">Power BI Workspace GUID</label>
              <input type="text" class="form-input" id="pbi-workspace-id" value="4a2e89d1-872f-4881-bc44-0192ea129841" />
            </div>
            <div class="form-group">
              <label class="form-label" for="pbi-report-id">Power BI Report ID</label>
              <input type="text" class="form-input" id="pbi-report-id" value="7e12f0a9-22cb-4091-a678-4395ef892301" />
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-border); padding-top: var(--space-4); margin-top: var(--space-2);">
            <div style="font-size: 12px; color: var(--color-text-secondary);">
              Frontend is completely standalone with mock data. Testing ping validates schema readiness.
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-test-db-connection">
              ${_.zap}
              <span>Test Connection Bridge</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;const e=i.querySelector("#theme-btn-dark"),s=i.querySelector("#theme-btn-light");e.addEventListener("click",()=>{pe("dark"),Di(i)}),s.addEventListener("click",()=>{pe("light"),Di(i)});const n=i.querySelector("#btn-test-db-connection");n.addEventListener("click",()=>{n.innerHTML="<span>Validating SQL handshake...</span>",setTimeout(()=>{n.innerHTML=`${_.checkCircle} <span style="color: var(--color-healthy);">Schema Bridge Validated (Mock 200 OK)</span>`,setTimeout(()=>{n.innerHTML=`${_.zap} <span>Test Connection Bridge</span>`},2500)},700)});const o=i.querySelector("#btn-save-settings");o.addEventListener("click",()=>{o.innerHTML="<span>Saving...</span>",setTimeout(()=>{o.innerHTML=`${_.checkCircle} <span>Settings Saved</span>`,setTimeout(()=>{o.innerHTML=`${_.checkCircle} <span>Save Changes</span>`},1500)},400)})}go();yo(To);ht("#/login",Ao);ht("#/cockpit",nd);ht("#/decision",od);ht("#/analytics",rd);ht("#/network",cd);ht("#/command",ud);ht("#/radar",fd);ht("#/reports",pd);ht("#/profile",uo);ht("#/settings",Di);document.addEventListener("DOMContentLoaded",()=>{gn()});(document.readyState==="interactive"||document.readyState==="complete")&&gn();

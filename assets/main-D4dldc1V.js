import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,An as i,At as a,B as o,Bn as s,C as c,Cn as l,Ct as u,D as d,Dn as f,E as p,En as m,Et as h,F as g,Fn as _,G as v,Gn as y,H as b,Hn as x,I as S,In as C,J as w,Jn as T,K as E,Kn as D,L as O,Ln as k,M as A,N as j,Nn as ee,O as te,On as M,P as N,Q as P,Qn as ne,R as re,Rn as ie,S as F,Sn as ae,St as oe,T as se,U as ce,Un as le,V as ue,Vn as de,W as I,Wn as fe,X as pe,Xn as me,Y as he,Yn as ge,Zn as _e,_ as et,_t as tt,a as nt,at as rt,b as it,bn as at,bt as ot,c as st,cn as ct,ct as L,d as lt,dn as ut,dt,er as ft,f as pt,fn as mt,ft as ht,g as gt,gt as _t,h as en,ht as tn,i as nn,it as rn,j as an,jn as on,jt as sn,kn as R,l as cn,ln,lt as un,m as dn,mn as z,mt as fn,n as B,nr as V,nt as pn,o as H,ot as mn,p as hn,pn as gn,pt as _n,q as er,qn as tr,r as nr,rt as rr,s as U,sn as ir,st as ar,t as or,tr as sr,tt as cr,u as lr,ut as ur,v as dr,vt as fr,wn as pr,wt as mr,x as hr,xn as gr,xt as _r,y as ei,yn as ti,yt as ni,z as ri,zn as ii}from"./guard-mc0ix5xn.js";var ai=[`s`,`h`,`c`,`d`],oi=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`],si={s:`ইস্কাপন`,h:`হরতন`,c:`চিড়িতন`,d:`রুইতন`,j:`জোকার`},ci={s:`♠`,h:`♥`,c:`♣`,d:`♦`,j:`★`},li={J:`গোলাম`,Q:`বিবি`,K:`সাহেব`,A:`টেক্কা`},W=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),ui=e=>e.c===`j`?`★`:ci[e.c]+(e.v===`10`?`10`:e.v);function di(e,{ranks:t=oi,decks:n=1,jokers:r=0,drop:i=[]}={}){let a=[];for(let e=0;e<n;e++){for(let e of ai)for(let n of t)i.includes(e+n)||a.push({c:e,v:n});for(let e=0;e<r;e++)a.push({c:`j`,v:`J`+e})}for(let t=a.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[a[t],a[n]]=[a[n],a[t]]}return a.forEach((e,t)=>{e.id=t}),a}var fi=(e,t=oi,n=ai)=>e.sort((e,r)=>n.indexOf(e.c)-n.indexOf(r.c)||t.indexOf(r.v)-t.indexOf(e.v)),pi=(e,t)=>{let n=e.findIndex(e=>e.id===t);return n<0?null:e.splice(n,1)[0]},mi=e=>JSON.parse(JSON.stringify(e));function hi(e,t,n){let r=mi(e),i=e.phase===`over`||e.phase===`show`;return i||(r.hands=r.hands.map((e,n)=>n===t?e:e.length)),Array.isArray(r.deck)&&(r.deck=r.deck.length),r.secret&&=r.secret.map((e,n)=>n===t||i?e:null),n?n(r,t,i)??r:r}function gi(e){return Array.isArray(e.hands)&&(e.hands=e.hands.map((e,t)=>Array.isArray(e)?e:Array.from({length:e},(e,n)=>({id:5e3+t*60+n,c:`x`,v:`x`})))),e}var _i=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`];function ea(e){let t=e.map(e=>_i.indexOf(e.v)).sort((e,t)=>t-e),n=e.every(t=>t.c===e[0].c),r=t[0]-t[1]===1&&t[1]-t[2]===1,i=t[0];return!r&&t[0]===12&&t[1]===1&&t[2]===0&&(r=!0,i=1.5),t[0]===t[2]?[6,t[0]]:r&&n?[5,i]:r?[4,i]:n?[3,...t]:t[0]===t[1]||t[1]===t[2]?[2,t[1],t[0]===t[1]?t[2]:t[0]]:[1,...t]}var ta=(e,t)=>{for(let n=0;n<Math.max(e.length,t.length);n++){let r=(e[n]??-1)-(t[n]??-1);if(r)return r}return 0},na={6:`তিনটা এক`,5:`রং-এর রান`,4:`রান`,3:`এক রং`,2:`জোড়া`,1:`বড় তাস`};function ra(e){let t=null;for(let n=0;n<4;n++){let r=ea(e.filter((e,t)=>t!==n));(!t||ta(r,t)>0)&&(t=[...r,_i.indexOf(e[n].v)])}return t}function ia(e,t){let n=e.slice(),r=[];for(let e of t.slice(0,-1)){let t=null,i=null,a=(r,o)=>{if(o.length===e){let n=e===4?ra(o):ea(o);(!i||ta(n,i)>0)&&(t=o.slice(),i=n)}else for(let e=r;e<n.length;e++)o.push(n[e]),a(e+1,o),o.pop()};a(0,[]),r.push(t.map(e=>e.id));for(let e of t)n.splice(n.indexOf(e),1)}return r.push(n.map(e=>e.id)),r}var aa=e=>[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`].indexOf(e),oa=(e,t)=>e.c===`j`||t&&e.v===t;function sa(e,t){if(e.length<3)return null;let n=e.filter(e=>oa(e,t)),r=e.filter(e=>!oa(e,t));if((e=>{if(!e.every(t=>t.c===e[0].c&&t.c!==`j`))return!1;for(let t of[!1,!0]){let n=e.map(e=>e.v===`A`&&t?13:aa(e.v)).sort((e,t)=>e-t);if(n.every((e,t)=>!t||e===n[t-1]+1))return!0}return!1})(e))return`pure`;if(!r.length)return`set`;if(r.every(e=>e.v===r[0].v)&&new Set(r.map(e=>e.c)).size===r.length&&e.length<=4)return e.length===3&&!n.length?`trial`:`set`;if(r.every(e=>e.c===r[0].c))for(let e of[!1,!0]){let t=r.map(t=>t.v===`A`&&e?13:aa(t.v)).sort((e,t)=>e-t);if(new Set(t).size===t.length&&t.at(-1)-t[0]+1-t.length<=n.length)return`run`}return null}var ca=e=>e.c===`j`?0:[`J`,`Q`,`K`,`A`,`10`].includes(e.v)?10:+e.v;function la(e,t,{needPure:n=1,needRuns:r=2,sizes:i=[3,4,5]}={}){let a=e.slice(),o=a.length,s={left:1/0,melds:[],rest:a},c=[];a.map((e,t)=>t);let l=(e,n=0,r=[])=>{if(r.length===e){let e=r.map(e=>a[e]),n=sa(e,t);n&&c.push({m:r.reduce((e,t)=>e|1<<t,0),t:n,ids:e.map(e=>e.id)})}else for(let t=n;t<o;t++)r.push(t),l(e,t+1,r),r.pop()};if(o<=22)for(let e of i)l(e);c.sort((e,t)=>(t.t===`pure`)-(e.t===`pure`));let u=0,d=a.reduce((e,n)=>e+(oa(n,t)?0:ca(n)),0),f=(e,i,o)=>{if(++u>6e4)return;let l=i.filter(e=>e.t===`pure`).length,d=i.filter(e=>e.t===`pure`||e.t===`run`).length;if(l>=n&&d>=r){let n=0;a.forEach((r,i)=>{!(e&1<<i)&&!oa(r,t)&&(n+=ca(r))}),n<s.left&&(s={left:n,melds:i.map(e=>({t:e.t,ids:e.ids})),rest:a.filter((t,n)=>!(e&1<<n)).map(e=>e.id)})}for(let t=o;t<c.length;t++)c[t].m&e||(i.push(c[t]),f(e|c[t].m,i,t+1),i.pop())};return f(0,[],0),s.left===1/0&&(s={left:Math.min(80,d),melds:[],rest:a.map(e=>e.id)}),s}function ua(e,t,{low:n=!1,target:r=0,teams:i=!1,prize:a=10}={}){e.got=t,t.forEach((t,n)=>{e.scores[n]+=t}),e.history.push({round:e.round,got:t.slice()}),e.phase=`over`;let o=e=>e.indexOf(n?Math.min(...e):Math.max(...e)),s=e.round>=e.mode||r>0&&e.scores.some(e=>e>=r);e.roundWinner=o(t),e.over=s,e.winner=s?o(e.scores):e.roundWinner,e.winners=i?[e.winner%2,e.winner%2+2]:[e.winner],e.gained=Math.max(0,Math.round(Math.abs(t[e.winner]))),e.prize=Math.max(10,Math.min(200,e.gained*a))}var da=e=>(e<0?`-`:``)+Math.floor(Math.abs(e)/10)+(Math.abs(e)%10?`.`+Math.abs(e)%10:``);function fa(e,t,n=oi){let r=null,i=e=>n.indexOf(e);for(let n of e){if(!r){r=n;continue}let e=n.card,a=r.card;(e.c===a.c?i(e.v)>i(a.v):t&&e.c===t)&&(r=n)}return r}var pa=e=>e.trick[0]?.card.c??null;function ma(e,t){let n=e.hands[t],r=pa(e);if(!r)return n.slice();let i=n.filter(e=>e.c===r);return i.length?i:n.slice()}function ha(e,t,n,{legal:r=ma,trump:i=e=>e.trump,order:a=oi,size:o}={}){if(e.phase!==`play`||e.turn!==t||!r(e,t).some(e=>e.id===n))return!1;let s=pi(e.hands[t],n);if(e.trick.push({p:t,card:s}),e.trick.length<(o||e.n))return e.turn=(t+1)%e.n,{card:s};let c=e.trick,l=fa(c,i(e),a).p;return e.won[l]++,e.tricks=(e.tricks||0)+1,(e.taken??=Array.from({length:e.n},()=>[]))[l].push(...c.map(e=>e.card)),e.last={w:l,cards:c},e.trick=[],e.turn=l,{card:s,took:l,trick:c}}function ga(e,t,{legal:n=ma,trump:r=e=>e.trump,order:i=oi,wants:a=()=>!0,value:o=()=>0}={}){let s=n(e,t),c=t=>i.indexOf(t.v)+(t.c===r(e)?20:0)+o(t)*.5,l=e=>e.slice().sort((e,t)=>c(e)-c(t))[0],u=e=>e.slice().sort((e,t)=>c(t)-c(e))[0],d=a(e,t);if(!e.trick.length){if(d){let t=s.filter(t=>t.v===i.at(-1)&&t.c!==r(e));if(t.length)return t[0].id}let t=s.filter(t=>t.c!==r(e));return l(t.length?t:s).id}let f=n=>fa([...e.trick,{p:t,card:n}],r(e),i).card===n,p=s.filter(f),m=e.trick.length===e.n-1,h=e.teams?e.trick.some(n=>n.p%2==t%2&&fa(e.trick,r(e),i).p===n.p):!1;if(d&&p.length&&!h)return(m||p.some(t=>t.c===r(e))?l(p):u(p)).id;if(h&&e.teams){let e=s.filter(e=>!f(e));return(e.length?e:s).slice().sort((e,t)=>o(t)-o(e)||c(e)-c(t))[0].id}return l(s).id}var _a=e=>oi.indexOf(e),eo=(e,t)=>t>=e?e*10+(t-e):-e*10;function to(e){let t=0,n=t=>e.filter(e=>e.c===t),r=n(`s`);for(let e of[`s`,`h`,`c`,`d`]){let i=n(e),a=e=>i.some(t=>t.v===e),o=i.length;a(`A`)&&(t+=e===`s`?1:.95),a(`K`)&&o>=2&&(t+=e===`s`?.9:.7),a(`Q`)&&o>=3&&(t+=e===`s`?.7:.35),e!==`s`&&o<=1&&r.length>=3&&(t+=o?.45:.8)}return t+Math.max(0,r.length-3)*.75+(r.some(e=>e.v===`J`)&&r.length>=4?.3:0)}function no(e,t){let n=e.hands[t],r=pa(e);if(!r)return n.slice();let i=fa(e.trick,`s`).card,a=n.filter(e=>e.c===r);if(a.length){if(i.c===`s`&&r!==`s`)return a;let e=a.filter(e=>_a(e.v)>_a(i.v));return e.length?e:a}let o=n.filter(e=>e.c===`s`);if(!o.length)return n.slice();if(i.c!==`s`)return o;let s=o.filter(e=>_a(e.v)>_a(i.v));return s.length?s:n.slice()}var ro=(e,t)=>{let n=e.hands[t],r=pa(e);if(!r)return n.slice();let i=n.filter(e=>e.c===r);return i.length?i:n.slice()};function io({id:e,name:t,en:n,hard:r}){let i=r?no:ro;return{id:e,name:t,en:n,min:4,max:4,def:4,modes:[3,5,7,10],mode:5,unit:`রাউন্ড`,cards:`৫২টি, প্রত্যেকে ১৩টি করে।`,short:r?`বড় তাস দিতেই হবে, কাটতেই হবে`:`ডাকো, পিঠ তোলো, ইস্কাপন তুরুপ`,rules:[[`তাস`,`৫২টি তাস, চারজন, প্রত্যেকে ১৩টি। কারো হাতে একটাও ইস্কাপন না থাকলে আবার বাটা হয়।`],[`ডাক`,`বাটার পর একে একে সবাই বলে কত পিঠ তুলবে, ১ থেকে ৮।`],[`খেলা`,`যে রং চালা হয় হাতে থাকলে সেটাই দিতে হবে। ইস্কাপন সবসময় তুরুপ, সবচেয়ে বড় ইস্কাপন বা চলতি রঙের সবচেয়ে বড় তাস পিঠ জেতে।`],...r?[[`কড়া নিয়ম`,`চলতি রঙে পারলে আগের চেয়ে বড় তাস দিতে হবে। রং না থাকলে ইস্কাপন দিয়ে কাটতেই হবে, পারলে আগের ইস্কাপনের চেয়ে বড়টা দিয়ে।`]]:[[`কাটা`,`রং না থাকলে যেকোনো তাস দেওয়া যায়, চাইলে ইস্কাপন দিয়ে কাটো।`]],[`পয়েন্ট`,`ডাকের সমান বা বেশি পিঠ পেলে ডাকের সমান পয়েন্ট, বাড়তি প্রতি পিঠে ০.১। কম পেলে পুরো ডাক মাইনাস।`],[`জয়`,`সব রাউন্ড শেষে যার পয়েন্ট সবচেয়ে বেশি।`]],fmt:da,start(e){for(;;){let t=di(e.rnd);if(e.hands=[0,1,2,3].map(e=>fi(t.slice(e*13,e*13+13))),e.hands.every(e=>e.some(e=>e.c===`s`)))break}Object.assign(e,{bids:[null,null,null,null],won:[0,0,0,0],trick:[],last:null,tricks:0,trump:`s`,phase:`bid`,turn:(e.dealer+1)%4})},act(e,t,n){if(n.t===`bid`){let r=n.n|0;return e.phase!==`bid`||e.turn!==t||r<1||r>8?!1:(e.bids[t]=r,e.turn=(t+1)%4,e.bids.every(e=>e!==null)&&(e.phase=`play`,e.turn=(e.dealer+1)%4),{bid:r})}if(n.t!==`play`)return!1;let r=ha(e,t,n.id,{legal:i,trump:()=>`s`});return r&&e.tricks===13&&ua(e,e.bids.map((t,n)=>eo(t,e.won[n])),{prize:.4}),r},think(e,t,n){return e.phase===`bid`?{t:`bid`,n:Math.max(1,Math.min(8,Math.round(to(e.hands[t])*1.18+.1+(n()-.5)*.4)))}:{t:`play`,id:ga(e,t,{legal:i,trump:()=>`s`,wants:(e,t)=>e.won[t]<e.bids[t]})}},ui(e,t){let n=e.turn===t&&e.phase!==`over`,a=e.trick[0]?.card.c,o=Array.isArray(e.hands[t])?Math.max(1,Math.min(8,Math.round(to(e.hands[t])*1.18+.1))):3;return{title:`রাউন্ড ${W(e.round)}/${W(e.mode)} · তুরুপ ♠${a?` · চলছে ${ci[a]}`:``}`,score:e.scores.map(e=>W(da(e))),seats:e.bids.map((t,n)=>({badge:t===null?e.phase===`bid`?`…`:``:`${W(e.won[n])}/${W(t)}`,made:t!==null&&e.won[n]>=t})),prompt:n?e.phase===`bid`?`কত পিঠ ডাকবে? হাত দেখে ${W(o)} মনে হচ্ছে`:`তাস দাও`:``,buttons:n&&e.phase===`bid`?Array.from({length:8},(e,t)=>({label:W(t+1),a:{t:`bid`,n:t+1},main:t+1===o})):[],playable:n&&e.phase===`play`?i(e,t).map(e=>e.id):[],why:r?`চলতি রং থাকলে সেটাই, পারলে বড়টা; না থাকলে ইস্কাপন`:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:`ডাক ${W(e.bids[n])} · পিঠ ${W(e.won[n])}`,value:`${e.got[n]>=0?`+`:``}${W(da(e.got[n]))} = ${W(da(t))}`}))})}}var ao=[`7`,`8`,`Q`,`K`,`10`,`A`,`9`,`J`],oo={J:3,9:2,A:1,10:1},so=e=>oo[e.v]||0,co=e=>e%2,lo=e=>e.shown?e.trump:null;function uo(e,t){let n=e.hands[t],r=pa(e);if(!r)return n.slice();let i=n.filter(e=>e.c===r);if(i.length)return i;if(e.must===t&&e.trump){let t=n.filter(t=>t.c===e.trump);if(t.length)return t}return n.slice()}function fo(e){let t=t=>e.filter(e=>e.c===t),n=null,r=-1;for(let e of[`s`,`h`,`c`,`d`]){let i=t(e),a=i.length*2+i.reduce((e,t)=>e+so(t),0);a>r&&(r=a,n=e)}return{suit:n,value:e.reduce((e,t)=>e+so(t)*1.2,0)+r*.9}}function po({id:e,name:t,en:n,minBid:r}){return{id:e,name:t,en:n,min:4,max:4,def:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৩২টি (৭ থেকে টেক্কা), প্রত্যেকে ৮টি।`,teams:!0,short:`দুই দল, লুকানো তুরুপ, ডাক ${W(r)}–২৮`,rules:[[`দল`,`চারজন দুই দলে, মুখোমুখি দুজন এক দল। ৩২টি তাস (৭ থেকে টেক্কা)।`],[`তাসের মান`,`বড় থেকে ছোট: গোলাম, ৯, টেক্কা, ১০, সাহেব, বিবি, ৮, ৭। পয়েন্ট: গোলাম ৩, ৯ ২, টেক্কা ১, ১০ ১, মোট ২৮।`],[`ডাক`,`প্রথমে সবাই ৪টা তাস পায়। একে একে ডাকো (${W(r)} থেকে ২৮) বা পাস। সবচেয়ে বড় ডাক যার, সে নিজের হাতের একটা রং গোপনে তুরুপ বানায়। তারপর আরো ৪টা করে তাস।`],[`তুরুপ দেখানো`,`যার হাতে চলতি রং নেই, সে "তুরুপ দেখাও" চাপতে পারে। তুরুপ খোলার পর থেকে তুরুপ সবার ওপরে, আর যে দেখতে চেয়েছে তার হাতে তুরুপ থাকলে সেটাই দিতে হবে।`],[`জোড়া`,`তুরুপের সাহেব-বিবি এক হাতে থাকলে আর তুরুপ খুললে: ডাকা দলের হলে লক্ষ্য ৪ কমে, অন্য দলের হলে ৪ বাড়ে।`],[`পয়েন্ট`,`ডাকা দল লক্ষ্যের সমান বা বেশি পয়েন্ট তুললে দলের +১, না পারলে −১।`],[`জয়`,`সব দান শেষে যে দলের পয়েন্ট বেশি।`]],start(e){let t=di(e.rnd,{ranks:ao});e.stock=t.slice(16),e.hands=[0,1,2,3].map(e=>fi(t.slice(e*4,e*4+4),ao)),Object.assign(e,{bid:0,bidder:-1,passed:[!1,!1,!1,!1],trump:null,shown:!1,must:-1,pair:0,target:0,won:[0,0,0,0],tpts:[0,0],trick:[],last:null,tricks:0,phase:`bid`,turn:(e.dealer+1)%4})},hideMove:e=>e.t===`trump`?{t:`trump`}:e,hide(e,t,n){!n&&!e.shown&&t!==e.bidder&&(e.trump=null),Array.isArray(e.stock)&&(e.stock=e.stock.length)},act(e,t,n){if(e.turn!==t)return!1;if(e.phase===`bid`&&(n.t===`bid`||n.t===`pass`)){if(n.t===`bid`){let i=n.n|0;if(i<Math.max(r,e.bid+1)||i>28)return!1;e.bid=i,e.bidder=t}else e.passed[t]=!0;let i=[0,1,2,3].filter(t=>!e.passed[t]);if(i.length===0&&(e.bid=r,e.bidder=e.dealer),i.length<=1&&e.bidder>=0)return e.phase=`trump`,e.turn=e.bidder,{[n.t]:n.n|0};do e.turn=(e.turn+1)%4;while(e.passed[e.turn]);return{[n.t]:n.n|0}}if(e.phase===`trump`&&n.t===`trump`)return e.hands[t].some(e=>e.c===n.c)?(e.trump=n.c,e.target=e.bid,e.hands.forEach((t,n)=>{t.push(...e.stock.slice(n*4,n*4+4)),fi(t,ao)}),e.stock=[],e.pairAt=e.hands.findIndex(t=>t.some(t=>t.c===e.trump&&t.v===`K`)&&t.some(t=>t.c===e.trump&&t.v===`Q`)),e.phase=`play`,e.turn=(e.dealer+1)%4,{trump:!0}):!1;if(e.phase!==`play`)return!1;if(n.t===`reveal`){let n=pa(e);return e.shown||!n||e.hands[t].some(e=>e.c===n)?!1:(e.shown=!0,e.must=t,e.pairAt>=0&&(e.pair=co(e.pairAt)===co(e.bidder)?-4:4,e.target=Math.max(r-2,Math.min(28,e.bid+e.pair))),{reveal:e.trump,pair:e.pair})}if(n.t!==`play`)return!1;let i=ha(e,t,n.id,{legal:uo,trump:lo,order:ao});if(!i)return!1;if(i.took!==void 0&&(e.must=-1,e.tpts[co(i.took)]+=i.trick.reduce((e,t)=>e+so(t.card),0)),e.tricks===8){let t=e.tpts[co(e.bidder)]>=e.target,n=t?1:-1;ua(e,[0,1,2,3].map(t=>co(t)===co(e.bidder)?n:0),{teams:!0,prize:30}),e.winners&&=t?[e.bidder%2,e.bidder%2+2]:[(e.bidder+1)%2,(e.bidder+1)%2+2]}return i},think(e,t,n){if(e.phase===`bid`){let i=fo(e.hands[t]).value*1.6+r-1+n()*2,a=Math.max(r,e.bid+1);return a<=Math.min(28,i)&&!(e.bidder>=0&&co(e.bidder)===co(t)&&e.bid>=r+2)?{t:`bid`,n:a}:{t:`pass`}}if(e.phase===`trump`)return{t:`trump`,c:fo(e.hands[t]).suit};let i=pa(e);return!e.shown&&i&&!e.hands[t].some(e=>e.c===i)&&e.trick.some(e=>co(e.p)!==co(t))&&e.trick.reduce((e,t)=>e+so(t.card),0)>=1&&n()<.8?{t:`reveal`}:{t:`play`,id:ga({...e,teams:!0},t,{legal:uo,trump:lo,order:ao,value:so})}},ui(e,t){let n=e.turn===t&&e.phase!==`over`,i=e.trick?.[0]?.card.c,a=Array.isArray(e.hands[t])?e.hands[t]:[],o=e.shown||e.bidder===t?e.trump?ci[e.trump]:``:e.bidder>=0?`?`:``,s=[];if(n&&e.phase===`bid`){s.push({label:`পাস`,a:{t:`pass`}});for(let t=Math.max(r,e.bid+1);t<=28;t++)s.push({label:W(t),a:{t:`bid`,n:t}})}if(n&&e.phase===`trump`)for(let e of[`s`,`h`,`c`,`d`])a.some(t=>t.c===e)&&s.push({label:`${ci[e]} ${si[e]}`,a:{t:`trump`,c:e},main:!0});return n&&e.phase===`play`&&!e.shown&&i&&!a.some(e=>e.c===i)&&s.push({label:`তুরুপ দেখাও`,a:{t:`reveal`},main:!0}),{title:`দান ${W(e.round)}/${W(e.mode)}${e.bidder>=0?` · ডাক ${W(e.bid)}${e.target&&e.target!==e.bid?`→${W(e.target)}`:``}`:``}${o?` · তুরুপ ${o}`:``}`,lines:e.phase===`play`||e.phase===`over`?[`দলের পয়েন্ট: তোমরা ${W(e.tpts[co(t)])} · ওরা ${W(e.tpts[1-co(t)])}`]:[],score:e.scores.map(e=>W(e)),seats:[0,1,2,3].map(n=>({badge:n===e.bidder?`ডাক ${W(e.bid)}`:e.phase===`bid`&&e.passed[n]?`পাস`:e.phase===`play`?`${W(e.won[n])} পিঠ`:``,made:co(n)===co(t)})),prompt:n?e.phase===`bid`?`ডাকো বা পাস দাও`:e.phase===`trump`?`গোপনে তুরুপ বাছো`:e.must===t?`তুরুপ খুলেছে, তুরুপ থাকলে সেটাই দাও`:`তাস দাও`:``,buttons:s,playable:n&&e.phase===`play`?uo(e,t).map(e=>e.id):[],why:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick||[]}),end:e=>({rows:[0,1,2,3].map(t=>({p:t,sub:`${co(t)===co(e.bidder)?`ডাকা দল`:`অন্য দল`} · ${W(e.won[t])} পিঠ`,value:`${e.got[t]>0?`+`:``}${W(e.got[t])} = ${W(e.scores[t])}`})),goal:`ডাকা দলের লক্ষ্য ${W(e.target)}, পেয়েছে ${W(e.tpts[co(e.bidder)])} পয়েন্ট। তুরুপ ছিল ${si[e.trump]||``}।`})}}var mo=e=>[`A`,`K`,`Q`,`J`,`10`].includes(e.v)?10:5;function ho({id:e,name:t,en:n,n:r,min:i,max:a,sizes:o,hazari:s}){let c=o.reduce((e,t)=>e+t,0),l=e=>e.length===4?ra(e):ea(e);return{id:e,name:t,en:n,min:i,max:a,def:r,modes:s?[500,1e3]:[3,5,7,10],mode:s?1e3:5,unit:s?`পয়েন্ট`:`দান`,cards:s?`৫২টি, চারজন, প্রত্যেকে ১৩টি।`:`প্রত্যেকে ৯টি তাস, ২ থেকে ${W(a)} জন।`,short:s?`১৩ তাসে ৪টা সেট, আগে ১০০০ পয়েন্ট`:`৯ তাসে ৩টা সেট সাজাও`,rules:[[`তাস`,s?`চারজন, প্রত্যেকে ১৩টি তাস। সাজাতে হয় ৩-৩-৩-৪ করে চারটা সেট।`:`প্রত্যেকে ৯টি তাস পায়, সাজাতে হয় ৩টা করে তিনটা সেট।`],[`সেটের মান`,`বড় থেকে ছোট: তিনটা একই (ট্রিও), একই রঙে পরপর (রঙের রান), পরপর (রান), একই রং, জোড়া, বড় তাস।`+(s?` ৪ তাসের সেটে সেরা তিনটা ধরা হয়।`:``)],[`সাজানো`,`নিজের পালায় ৩টা তাস বেছে "সেট বানাও" চাপো, শেষ সেট নিজে থেকেই হয়। "অটো সাজাও" চাপলে সেরা ভাবে সাজিয়ে দেয়।`],[`মেলানো`,`সবাই সাজানোর পর প্রথম সেটের সঙ্গে প্রথম সেট, দ্বিতীয়ের সঙ্গে দ্বিতীয়, এভাবে মেলানো হয়। যার সেট বড়, সে ওই সেটের সব তাস জেতে।`],[`পয়েন্ট`,s?`টেক্কা, সাহেব, বিবি, গোলাম, ১০ প্রতিটা ১০ পয়েন্ট, বাকিগুলো ৫ পয়েন্ট। এক দানে মোট ৩৬০।`:`প্রতিটা জেতা সেটে ১ পয়েন্ট।`],[`জয়`,s?`যে আগে ১০০০ (বা বাছা লক্ষ্য) পয়েন্টে পৌঁছায়।`:`সব দান শেষে যার পয়েন্ট বেশি।`]],start(e){let t=di(e.rnd);e.hands=Array.from({length:e.n},(e,n)=>fi(t.slice(n*c,n*c+c))),Object.assign(e,{secret:Array(e.n).fill(null),ready:Array(e.n).fill(!1),phase:`arrange`,turn:(e.dealer+1)%e.n,wins:null})},act(e,t,n){if(n.t!==`sets`||e.phase!==`arrange`||e.turn!==t)return!1;let r=e.hands[t],i=Array.isArray(n.groups)?n.groups:[],a=i.flat();return i.length!==o.length||i.some((e,t)=>!Array.isArray(e)||e.length!==o[t])||new Set(a).size!==c||!a.every(e=>r.some(t=>t.id===e))?!1:(e.secret[t]=i,e.ready[t]=!0,e.ready.every(Boolean)?this.show(e):(e.turn=(t+1)%e.n,{ready:t}))},show(e){let t=(t,n)=>e.hands[t].find(e=>e.id===n),n=Array(e.n).fill(0),r=[];return o.forEach((i,a)=>{let o=-1,c=null;for(let n=0;n<e.n;n++){let r=l(e.secret[n][a].map(e=>t(n,e)));(c?ta(r,c):1)>0&&(o=n,c=r)}let u=e.secret.flatMap((e,n)=>e[a].map(e=>t(n,e)));n[o]+=s?u.reduce((e,t)=>e+mo(t),0):1,r.push({p:o,kind:c[0]})}),e.wins=r,ua(e,n,{target:s?e.mode:0,prize:s?.1:10}),s&&(e.over=e.scores.some(t=>t>=e.mode)),e.over&&(e.winner=e.scores.indexOf(Math.max(...e.scores))),e.winners=[e.winner],e.turn=-1,{show:!0}},think(e,t){return{t:`sets`,groups:ia(e.hands[t],o)}},ui(e,t,n={}){let r=e.turn===t&&e.phase===`arrange`,i=Array.isArray(e.hands[t])?e.hands[t]:[],a=(n.draft||[]).filter(e=>e.every(e=>i.some(t=>t.id===e))),c=a.flat(),l=a.length,u=r?[{label:`অটো সাজাও`,a:{t:`sets`,groups:ia(i,o)},main:!l}]:[];r&&l&&u.push({label:`আবার সাজাও`,local:{draft:[]}});let d=i.filter(e=>!c.includes(e.id));return{title:s?`দান ${W(e.round)} · লক্ষ্য ${W(e.mode)}`:`দান ${W(e.round)}/${W(e.mode)}`,lines:a.map((e,t)=>`সেট ${W(t+1)}: ${e.map(e=>ui(i.find(t=>t.id===e))).join(` `)} · ${na[ea(e.map(e=>i.find(t=>t.id===e)))[0]]}`),score:e.scores.map(e=>W(e)),seats:e.ready.map(t=>({badge:e.phase===`arrange`?t?`সাজানো`:`…`:``,made:t})),prompt:r?`সেট ${W(l+1)}: ${W(o[l])}টা তাস বাছো`:``,buttons:u,playable:[],pick:r&&l<o.length-1?{min:o[l],max:o[l],ids:d.map(e=>e.id),buttons:[{label:`সেট ${W(l+1)} বানাও`,draft:!0}]}:null,order:[...c,...d.map(e=>e.id)],send:r&&l===o.length-1?{t:`sets`,groups:[...a,d.map(e=>e.id)]}:null}},table:()=>({trick:[]}),end(e){return{rows:e.scores.map((t,n)=>({p:n,sub:e.secret[n]?e.secret[n].map(t=>t.map(t=>ui(e.hands[n].find(e=>e.id===t))).join(``)).join(` | `):``,value:`+${W(e.got[n])} = ${W(t)}`})),goal:e.wins.map((e,t)=>`সেট ${W(t+1)}: ${na[e.kind]}`).join(` · `)}}}}var go=10,_o=640,es=e=>e.status.map((e,t)=>e===`packed`?-1:t).filter(e=>e>=0),ts=(e,t)=>(e.status[t]===`seen`?2:1)*e.stake;function ns(e,t){do t=(t+1)%e.n;while(e.status[t]===`packed`);return t}function rs(e,t,n){let r=e.paid.map((n,r)=>(r===t?e.pot:0)-n);return e.why=n,e.win=t,ua(e,r,{prize:.2}),e.turn=-1,{win:t,why:n}}var is={id:`teenpatti`,name:`তিন তাস`,en:`3 Cards`,min:2,max:6,def:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৫২টি, প্রত্যেকে ৩টি।`,short:`ব্লাইন্ড, দেখা, চাল, শো`,rules:[[`শুরু`,`প্রত্যেকে ${W(go)} চিপ পটে দেয় (বুট), তারপর ৩টা করে তাস। চিপগুলো টেবিলের চিপ, তোমার কয়েন না।`],[`ব্লাইন্ড আর দেখা`,`না দেখে খেললে (ব্লাইন্ড) চালে স্টেকের সমান দিতে হয়; তাস দেখলে দ্বিগুণ।`],[`চাল`,`"চাল" মানে স্টেক দিয়ে থাকা, "বাড়াও" মানে স্টেক দ্বিগুণ করে দেওয়া, "প্যাক" মানে ছেড়ে দেওয়া।`],[`শো`,`দুজন বাকি থাকলে দেখা খেলোয়াড় "শো" চাইতে পারে, তখন দুজনের তাস মেলানো হয়। পট ${W(_o)} হলে বাকি সবার শো হয়।`],[`তাসের মান`,`বড় থেকে ছোট: ট্রিও (তিনটা এক), রঙের রান, রান, এক রং, জোড়া, বড় তাস।`],[`জয়`,`শেষে যে টিকে থাকে বা শো-তে যার তাস বড়, পুরো পট তার। সব দান শেষে যার চিপ বেশি।`]],start(e){let t=di(e.rnd);e.hands=Array.from({length:e.n},(e,n)=>fi(t.slice(n*3,n*3+3))),Object.assign(e,{status:Array(e.n).fill(`blind`),paid:Array(e.n).fill(go),pot:go*e.n,stake:go,phase:`bet`,turn:(e.dealer+1)%e.n,moves:0,why:``,win:-1})},hide(e,t,n){!n&&e.status[t]===`blind`&&(e.hands[t]=e.hands[t].length)},act(e,t,n){if(e.phase!==`bet`||e.turn!==t)return!1;if(n.t===`see`)return e.status[t]===`blind`&&(e.status[t]=`seen`,{see:t});if(n.t===`pack`){e.status[t]=`packed`;let n=es(e);return n.length===1?rs(e,n[0],`বাকিরা প্যাক করেছে`):(e.turn=ns(e,t),{pack:t})}if(n.t===`chaal`||n.t===`raise`){n.t===`raise`&&(e.stake=Math.min(e.stake*2,160));let r=ts(e,t);if(e.paid[t]+=r,e.pot+=r,e.moves++,e.pot>=_o||e.moves>40){let t=es(e),n=t[0];for(let r of t)ta(ea(e.hands[r]),ea(e.hands[n]))>0&&(n=r);return rs(e,n,`পট ভরে গেছে, সবার শো`)}return e.turn=ns(e,t),{[n.t]:r}}if(n.t===`show`){let n=es(e);if(n.length!==2||e.status[t]!==`seen`)return!1;let r=ts(e,t);e.paid[t]+=r,e.pot+=r;let i=n.find(e=>e!==t);return rs(e,ta(ea(e.hands[t]),ea(e.hands[i]))>0?t:i,`শো`)}return!1},think(e,t,n){let r=e.status[t],i=es(e);if(r===`blind`)return e.moves>=e.n*(1+n()*2)||n()<.25?{t:`see`}:{t:`chaal`};let a=function(e){let t=ea(e);return t[0]*20+(t[1]||0)}(e.hands[t])+n()*14;return i.length===2&&a>62&&e.moves>3?{t:`show`}:a<36&&e.stake>go||a<28&&n()<.5?{t:`pack`}:a>70&&e.stake<40?{t:`raise`}:{t:`chaal`}},ui(e,t){let n=e.turn===t&&e.phase===`bet`,r=e.status[t],i=e.status.filter(e=>e!==`packed`).length,a=(r===`seen`?2:1)*e.stake,o=n?[...r===`blind`?[{label:`তাস দেখো`,a:{t:`see`}}]:[],{label:`চাল ${W(a)}`,a:{t:`chaal`},main:!0},{label:`বাড়াও ${W(a*2)}`,a:{t:`raise`}},...i===2&&r===`seen`?[{label:`শো`,a:{t:`show`}}]:[],{label:`প্যাক`,a:{t:`pack`}}]:[],s=Array.isArray(e.hands[t])&&e.hands[t].every(e=>e.c!==`x`)?e.hands[t]:null;return{title:`দান ${W(e.round)}/${W(e.mode)} · পট ${W(e.pot)} চিপ · স্টেক ${W(e.stake)}`,lines:s&&e.phase===`bet`?[`তোমার তাস: ${na[ea(s)[0]]}`]:[],score:e.scores.map(e=>W(e)),seats:e.status.map((t,n)=>({badge:{blind:`ব্লাইন্ড`,seen:`দেখা`,packed:`প্যাক`}[t]+` · ${W(e.paid[n])}`,made:t!==`packed`})),prompt:n?r===`blind`?`ব্লাইন্ড খেলো, নাকি তাস দেখবে?`:`চাল দাও, বাড়াও, নাকি প্যাক?`:``,buttons:o,playable:[]}},table:()=>({trick:[]}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:`${na[ea(e.hands[n])[0]]}${e.status[n]===`packed`?` · প্যাক`:``}`,value:`${e.got[n]>=0?`+`:``}${W(e.got[n])} = ${W(t)}`})),goal:`${e.why}। পট ছিল ${W(e.pot)} চিপ।`})},as=[`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`];function os({id:e,name:t,en:n,n:r,goals:i}){let a=30/r,o=(e,t)=>i[(t-e.dealer-1+r)%r];return{id:e,name:t,en:n,min:r,max:r,def:r,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৩০টি (৭ থেকে টেক্কা, ৭♣ ৭♦ বাদে), প্রত্যেকে ${W(a)}টি।`,short:`লক্ষ্য ${i.map(W).join(`-`)} পিঠ`,rules:[[`তাস`,`${W(r)} জন, ৩০টি তাস (৭ থেকে টেক্কা, চিড়িতন আর রুইতনের ৭ বাদ), প্রত্যেকে ${W(a)}টি।`],[`লক্ষ্য`,`বাটার পরের জন ${W(i[0])} পিঠ, ${i.slice(1).map((e,t)=>`তারপরের জন ${W(e)}`).join(`, `)} পিঠ তুলতে হবে। প্রতি দানে বাটার লোক বদলায়।`],[`তুরুপ`,`যার লক্ষ্য ${W(i[0])}, সে প্রথম ৫টা তাস দেখে তুরুপ বাছে, তারপর বাকি তাস আসে। সে-ই প্রথম চাল দেয়।`],[`খেলা`,`চলতি রং থাকলে সেটাই দিতে হবে, না থাকলে যেকোনো তাস। তুরুপ সবার ওপরে।`],[`পয়েন্ট`,`লক্ষ্যের চেয়ে যত পিঠ বেশি তত পয়েন্ট যোগ, কম হলে তত বিয়োগ।`],[`জয়`,`সব দান শেষে যার পয়েন্ট বেশি।`]],start(e){let t=di(e.rnd,{ranks:as,drop:[`c7`,`d7`]}),n=(e.dealer+1)%r;e.stock=t.slice(5*r),e.hands=Array.from({length:r},(e,n)=>fi(t.slice(n*5,n*5+5),as)),Object.assign(e,{goal:Array.from({length:r},(t,n)=>o(e,n)),won:Array(r).fill(0),trick:[],last:null,tricks:0,trump:null,phase:`trump`,turn:n})},hide(e){Array.isArray(e.stock)&&(e.stock=e.stock.length)},act(e,t,n){if(e.turn!==t)return!1;if(e.phase===`trump`)return n.t!==`trump`||![`s`,`h`,`c`,`d`].includes(n.c)?!1:(e.trump=n.c,e.hands.forEach((t,n)=>{t.push(...e.stock.slice(n*(a-5),(n+1)*(a-5))),fi(t,as)}),e.stock=[],e.phase=`play`,{trump:n.c});if(n.t!==`play`)return!1;let r=ha(e,t,n.id,{order:as});return r&&e.tricks===a&&ua(e,e.won.map((t,n)=>t-e.goal[n]),{prize:10}),r},think(e,t){if(e.phase===`trump`){let n=e.hands[t],r=e=>n.filter(t=>t.c===e).reduce((e,t)=>e+1+as.indexOf(t.v)/4,0);return{t:`trump`,c:[`s`,`h`,`c`,`d`].sort((e,t)=>r(t)-r(e))[0]}}return{t:`play`,id:ga(e,t,{order:as,wants:(e,t)=>e.won[t]<e.goal[t]+1})}},ui(e,t){let n=e.turn===t&&e.phase!==`over`;return{title:`দান ${W(e.round)}/${W(e.mode)}${e.trump?` · তুরুপ ${ci[e.trump]}`:``}`,lines:[`তোমার লক্ষ্য ${W(e.goal[t])} পিঠ`],score:e.scores.map(e=>W(e)),seats:e.goal.map((t,n)=>({badge:`${W(e.won[n])}/${W(t)}`,made:e.won[n]>=t})),prompt:n?e.phase===`trump`?`প্রথম ৫টা তাস দেখে তুরুপ বাছো`:`তাস দাও`:``,buttons:n&&e.phase===`trump`?[`s`,`h`,`c`,`d`].map(e=>({label:`${ci[e]} ${si[e]}`,a:{t:`trump`,c:e}})):[],playable:n&&e.phase===`play`?ma(e,t).map(e=>e.id):[],why:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick||[]}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:`লক্ষ্য ${W(e.goal[n])} · পিঠ ${W(e.won[n])}`,value:`${e.got[n]>=0?`+`:``}${W(e.got[n])} = ${W(t)}`}))})}}var ss=[`s`,`d`,`c`,`h`],cs=e=>Math.max(1,Math.min(Math.floor(52/e.n),e.mode-e.round+1)),ls={id:`judgement`,name:`জাজমেন্ট`,en:`Judgement`,min:3,max:6,def:4,modes:[3,5,7,10],mode:7,unit:`দান`,cards:`৫২টি; প্রথম দানে বাছা সংখ্যক তাস, প্রতি দানে একটা কম।`,short:`ঠিক যত পিঠ ডাকবে, ততই নিতে হবে`,rules:[[`তাস`,`৩ থেকে ৬ জন। প্রথম দানে যত দান বাছা হয়েছে তত তাস (সর্বোচ্চ যত দেওয়া যায়), প্রতি দানে একটা করে কম।`],[`তুরুপ`,`দান অনুযায়ী তুরুপ ঘোরে: ইস্কাপন, রুইতন, চিড়িতন, হরতন।`],[`ডাক`,`সবাই বলে ঠিক কতগুলো পিঠ নেবে (০ হতে পারে)। যে শেষে ডাকে সে এমন ডাক দিতে পারবে না যাতে সবার ডাক যোগ করলে হাতের তাসের সমান হয়।`],[`খেলা`,`চলতি রং থাকলে সেটাই দিতে হবে। তুরুপ সবার ওপরে।`],[`পয়েন্ট`,`ঠিক ডাকের সমান পিঠ নিলে ১০ + ডাক, না হলে ০।`],[`জয়`,`সব দান শেষে যার পয়েন্ট বেশি।`]],start(e){let t=cs(e),n=di(e.rnd);e.hands=Array.from({length:e.n},(e,r)=>fi(n.slice(r*t,r*t+t))),Object.assign(e,{k:t,trump:ss[(e.round-1)%4],bids:Array(e.n).fill(null),won:Array(e.n).fill(0),trick:[],last:null,tricks:0,phase:`bid`,turn:(e.dealer+1)%e.n})},banned(e){return e.bids.filter(e=>e===null).length===1?e.k-e.bids.reduce((e,t)=>e+(t||0),0):-1},act(e,t,n){if(e.turn!==t)return!1;if(e.phase===`bid`){let r=n.n|0;return n.t!==`bid`||r<0||r>e.k||r===this.banned(e)?!1:(e.bids[t]=r,e.turn=(t+1)%e.n,e.bids.every(e=>e!==null)&&(e.phase=`play`,e.turn=(e.dealer+1)%e.n),{bid:r})}if(n.t!==`play`)return!1;let r=ha(e,t,n.id);return r&&e.tricks===e.k&&ua(e,e.bids.map((t,n)=>e.won[n]===t?10+t:0),{prize:2}),r},think(e,t,n){if(e.phase===`bid`){let r=e.hands[t],i=0;for(let t of r)t.v===`A`?i+=.9:t.v===`K`?i+=.55:t.c===e.trump&&[`Q`,`J`,`10`].includes(t.v)?i+=.45:t.c===e.trump&&(i+=.2);let a=Math.max(0,Math.min(e.k,Math.round(i+(n()-.5)*.5)));return a===this.banned(e)&&(a=a>0&&n()<.5?a-1:Math.min(e.k,a+1)),a===this.banned(e)&&(a=Math.max(0,a-1)),{t:`bid`,n:a}}return{t:`play`,id:ga(e,t,{wants:(e,t)=>e.won[t]<e.bids[t]})}},ui(e,t){let n=e.turn===t&&e.phase!==`over`,r=e.phase===`bid`&&n?this.banned(e):-1;return{title:`দান ${W(e.round)}/${W(e.mode)} · ${W(e.k)}টা তাস · তুরুপ ${ci[e.trump]}`,lines:[`মোট ডাক ${W(e.bids.reduce((e,t)=>e+(t||0),0))}/${W(e.k)}`],score:e.scores.map(e=>W(e)),seats:e.bids.map((t,n)=>({badge:t===null?e.phase===`bid`?`…`:``:`${W(e.won[n])}/${W(t)}`,made:t!==null&&e.won[n]===t})),prompt:n?e.phase===`bid`?`ঠিক কতগুলো পিঠ নেবে?${r>=0?` (${W(r)} বলা যাবে না)`:``}`:`তাস দাও`:``,buttons:n&&e.phase===`bid`?Array.from({length:e.k+1},(e,t)=>t).filter(e=>e!==r).map(e=>({label:W(e),a:{t:`bid`,n:e}})):[],playable:n&&e.phase===`play`?ma(e,t).map(e=>e.id):[],why:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick||[]}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:`ডাক ${W(e.bids[n])} · পিঠ ${W(e.won[n])}`,value:`+${W(e.got[n])} = ${W(t)}`}))})},us=e=>e%2,ds={id:`mendikot`,name:`মেন্ডিকট`,en:`Mendikot`,min:4,max:4,def:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৫২টি, প্রত্যেকে ১৩টি।`,teams:!0,short:`দুই দল, ১০গুলো জেতো`,rules:[[`দল`,`চারজন দুই দলে, মুখোমুখি দুজন এক দল। ৫২টি তাস, প্রত্যেকে ১৩টি।`],[`তুরুপ`,`শুরুতে তুরুপ নেই। প্রথম যে চলতি রং দিতে পারে না, সে যে তাস দেয় তার রং-ই তুরুপ হয়ে যায়।`],[`খেলা`,`চলতি রং থাকলে সেটাই দিতে হবে। তুরুপ ঠিক হওয়ার পর তুরুপ সবার ওপরে।`],[`জয়`,`যে দল ৩টা বা ৪টা ১০ জেতে, তারা দান জেতে। দুই দলেরই ২টা করে হলে যারা ৭টা বা বেশি পিঠ নেয় তারা জেতে।`],[`পয়েন্ট`,`দান জিতলে ১, চারটা ১০-ই জিতলে (মেন্ডিকট) ২, সব ১৩ পিঠ জিতলে ৩।`]],start(e){let t=di(e.rnd);e.hands=[0,1,2,3].map(e=>fi(t.slice(e*13,e*13+13))),Object.assign(e,{trump:null,won:[0,0,0,0],tens:[0,0],trick:[],last:null,tricks:0,phase:`play`,turn:(e.dealer+1)%4,result:``})},act(e,t,n){if(n.t!==`play`||e.turn!==t||e.phase!==`play`)return!1;let r=pa(e),i=e.hands[t].find(e=>e.id===n.id);i&&r&&!e.trump&&i.c!==r&&!e.hands[t].some(e=>e.c===r)&&(e.trump=i.c);let a=ha(e,t,n.id);if(!a)return!1;if(a.took!==void 0&&(e.tens[us(a.took)]+=a.trick.filter(e=>e.card.v===`10`).length),e.tricks===13){let t=[e.won[0]+e.won[2],e.won[1]+e.won[3]],n=e.tens[0]>2?0:e.tens[1]>2?1:t[0]>=7?0:1,r=t[n]===13?3:e.tens[n]===4?2:1;e.result=r===3?`সব পিঠ!`:r===2?`মেন্ডিকট! চারটা ১০-ই`:`${W(e.tens[n])}টা ১০`,ua(e,[0,1,2,3].map(e=>us(e)===n?r:0),{teams:!0,prize:25}),e.winners=[n,n+2]}return a},think(e,t){return{t:`play`,id:ga({...e,teams:!0},t,{value:e=>e.v===`10`?5:0})}},ui(e,t){let n=e.turn===t&&e.phase===`play`;return{title:`দান ${W(e.round)}/${W(e.mode)} · তুরুপ ${e.trump?ci[e.trump]:`এখনো ঠিক হয়নি`}`,lines:[`১০: তোমরা ${W(e.tens[us(t)])} · ওরা ${W(e.tens[1-us(t)])}`],score:e.scores.map(e=>W(e)),seats:[0,1,2,3].map(n=>({badge:`${W(e.won[n])} পিঠ`,made:us(n)===us(t)})),prompt:n?`তাস দাও`:``,buttons:[],playable:n?ma(e,t).map(e=>e.id):[],why:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick||[]}),end:e=>({rows:[0,1,2,3].map(t=>({p:t,sub:`${W(e.won[t])} পিঠ`,value:`+${W(e.got[t])} = ${W(e.scores[t])}`})),goal:e.result})},fs=e=>oi.indexOf(e),ps=e=>e.hands.map((e,t)=>e.length?t:-1).filter(e=>e>=0);function ms(e,t){for(let n=1;n<=e.n;n++){let r=(t+n)%e.n;if(e.hands[r].length&&!e.trick.some(e=>e.p===r))return r}return-1}var hs={id:`donkey`,name:`গাধা`,en:`Donkey`,min:3,max:6,def:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৫২টি, সবার মধ্যে ভাগ।`,short:`তাস শেষ করো, শেষজন গাধা`,rules:[[`তাস`,`৩ থেকে ৬ জন, সব তাস ভাগ করে দেওয়া হয়। ইস্কাপনের টেক্কা যার, সে প্রথম চাল দেয়।`],[`খেলা`,`চলতি রং থাকলে সেটাই দিতে হবে। সবাই একই রং দিলে পিঠটা বাদ যায়, আর যার তাস সবচেয়ে বড় সে পরের চাল দেয়।`],[`কাটা`,`কারো কাছে চলতি রং না থাকলে সে যেকোনো তাস দিয়ে কাটে। তখনই পিঠ থামে, আর চলতি রঙের সবচেয়ে বড় তাস যে দিয়েছে, পুরো পিঠটা তার হাতে যায়। সে-ই পরের চাল দেয়।`],[`শেষ`,`যার তাস শেষ, সে বেঁচে গেল। সবার শেষে যার হাতে তাস থাকে, সে গাধা।`],[`পয়েন্ট`,`প্রতি দানে গাধা ১ পয়েন্ট পায়। সব দান শেষে যার পয়েন্ট সবচেয়ে কম, সে জেতে।`]],start(e){let t=di(e.rnd);e.hands=Array.from({length:e.n},()=>[]),t.forEach((t,n)=>e.hands[n%e.n].push(t)),e.hands.forEach(e=>fi(e));let n=e.hands.findIndex(e=>e.some(e=>e.c===`s`&&e.v===`A`));Object.assign(e,{trick:[],last:null,out:[],phase:`play`,turn:n,first:!0,donkey:-1})},legal(e,t){let n=e.hands[t];if(e.first)return n.filter(e=>e.c===`s`&&e.v===`A`);let r=pa(e);if(!r)return n.slice();let i=n.filter(e=>e.c===r);return i.length?i:n.slice()},act(e,t,n){if(n.t!==`play`||e.phase!==`play`||e.turn!==t||!this.legal(e,t).some(e=>e.id===n.id))return!1;e.first=!1;let r=pa(e),i=pi(e.hands[t],n.id);e.trick.push({p:t,card:i});let a=!!r&&i.c!==r,o=()=>e.trick.filter(t=>t.card.c===e.trick[0].card.c).sort((e,t)=>fs(t.card.v)-fs(e.card.v))[0].p,s=ms(e,t);if(!a&&s>=0)return e.turn=s,{card:i};let c=o(),l=e.trick;e.last={w:c,cards:l},e.trick=[],a&&(e.hands[c].push(...l.map(e=>e.card)),fi(e.hands[c])),e.hands.forEach((t,n)=>{!t.length&&!e.out.includes(n)&&e.out.push(n)});let u=ps(e);return u.length<=1?(e.donkey=u[0]??t,ua(e,e.hands.map((t,n)=>+(n===e.donkey)),{low:!0,prize:10}),{card:i,took:c,trick:l,cut:a,pick:a}):(e.turn=e.hands[c].length?c:ms({...e,trick:[]},c),{card:i,took:c,trick:l,cut:a,pick:a,gone:!a})},think(e,t){let n=this.legal(e,t),r=pa(e),i=e.hands[t];if(r&&!i.some(e=>e.c===r))return{t:`play`,id:n.slice().sort((e,t)=>fs(t.v)-fs(e.v))[0].id};if(r){let t=Math.max(...e.trick.filter(e=>e.card.c===r).map(e=>fs(e.card.v))),i=n.filter(e=>fs(e.v)<t);return{t:`play`,id:(i.length?i.sort((e,t)=>fs(t.v)-fs(e.v))[0]:n.sort((e,t)=>fs(e.v)-fs(t.v))[0]).id}}let a=e=>i.filter(t=>t.c===e).length;return{t:`play`,id:n.slice().sort((e,t)=>a(e.c)-a(t.c)||fs(e.v)-fs(t.v))[0].id}},ui(e,t){let n=e.turn===t&&e.phase===`play`,r=e.trick?.[0]?.card.c;return{title:`দান ${W(e.round)}/${W(e.mode)}${r?` · চলছে ${ci[r]}`:``}`,lines:e.out.length?[`বেঁচে গেছে: ${e.out.length}জন`]:[],score:e.scores.map(e=>W(e)),seats:e.hands.map((t,n)=>({badge:e.out.includes(n)?`বেঁচে গেছে`:`${W(Array.isArray(t)?t.length:t)} তাস`,made:e.out.includes(n)})),prompt:n?e.first?`ইস্কাপনের টেক্কা দিয়ে শুরু করো`:`তাস দাও`:``,buttons:[],playable:n?this.legal(e,t).map(e=>e.id):[],why:`হাতে চলতি রং থাকলে সেটাই দিতে হবে`}},table:e=>({trick:e.trick||[]}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:n===e.donkey?`গাধা!`:`${W(e.out.indexOf(n)+1)} নম্বরে বের`,value:`${W(e.got[n])} = ${W(t)}`})),goal:`যার গাধা-পয়েন্ট সবচেয়ে কম, সে এগিয়ে।`})},gs=e=>[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`].indexOf(e);function _s({id:e,name:t,en:n,marriage:r}){let i=r?21:13,a=r?100:80,o=r?{needPure:3,needRuns:3,sizes:[3]}:{needPure:1,needRuns:2,sizes:[3,4,5]},s={key:``},c=(e,t)=>{let n=la(e,t,o);return n.left===0&&n.melds.length>0?n:null},l=(e,t,n)=>oa(t,n)?9:e.reduce((e,r)=>e+(r===t?0:oa(r,n)?.6:r.v===t.v&&r.c!==t.c?1:r.c===t.c&&Math.abs(gs(r.v)-gs(t.v))===1?1.2:r.c===t.c&&Math.abs(gs(r.v)-gs(t.v))===2?.5:0),0);function u(e,t,n){let r=la(e,t,o);if(r.rest.length>2)return null;for(let i of r.rest.length?r.rest:e.map(e=>e.id))if(i!==n&&c(e.filter(e=>e.id!==i),t))return i;return null}return{id:e,name:t,en:n,min:2,max:r?5:6,def:r?3:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:r?`৩ প্যাকেট তাস (১৫৬টি), প্রত্যেকে ২১টি।`:`২ প্যাকেট তাস আর ৪টা জোকার, প্রত্যেকে ১৩টি।`,short:r?`২১ তাসে ৭টা মেল্ড, ৩টা খাঁটি রান`:`১৩ তাসে রান আর সেট সাজাও`,rules:[[`তাস`,r?`তিন প্যাকেট তাস, ২ থেকে ৫ জন, প্রত্যেকে ২১টি।`:`দুই প্যাকেট তাস আর ৪টা জোকার, ২ থেকে ৬ জন, প্রত্যেকে ১৩টি।`],[`জোকার`,`বাটার পর একটা তাস উল্টে রাখা হয়: ওই সংখ্যার সব তাস জোকার (ওয়াইল্ড), যেকোনো তাসের বদলে বসে।`+(r?``:` ছাপা জোকারও ওয়াইল্ড।`)],[`পালা`,`নিজের পালায় ডেক থেকে বা খোলা পাইল থেকে একটা তাস নাও, তারপর একটা তাস ফেলো। পাইল থেকে নেওয়া তাসটাই আবার ফেলা যায় না।`],[`মেল্ড`,`রান: একই রঙের পরপর ৩ বা বেশি তাস (A-2-3 বা Q-K-A চলে)। জোকার ছাড়া রান হলো খাঁটি রান। সেট: একই সংখ্যার ৩-৪টা আলাদা রঙের তাস।`],[`ডিক্লেয়ার`,r?`একটা তাস ফেলে বাকি ২১টা দিয়ে ৩ তাসের ৭টা মেল্ড হলে ডিক্লেয়ার করো; অন্তত ৩টা খাঁটি রান লাগবে। (আসল ম্যারেজের ছোট রূপ।)`:`একটা তাস ফেলে বাকি ১৩টা সব মেল্ডে বসলে ডিক্লেয়ার করো। অন্তত ২টা রান লাগবে, তার একটা খাঁটি।`],[`ড্রপ`,`তাস টানার আগে ড্রপ করা যায়: প্রথম পালায় ২০, পরে ৪০ পয়েন্ট।`],[`পয়েন্ট`,`যে ডিক্লেয়ার করে সে ০ পায়, বাকিরা মেল্ডে না বসা তাসের পয়েন্ট (ছবি আর টেক্কা ১০, জোকার ০), সর্বোচ্চ ${W(a)}। সব দান শেষে যার পয়েন্ট সবচেয়ে কম, সে জেতে।`]],start(e){let t=di(e.rnd,r?{decks:3}:{decks:2,jokers:2});e.hands=Array.from({length:e.n},(e,n)=>fi(t.slice(n*i,n*i+i)));let n=t.slice(e.n*i),a=n.shift();for(;a.c===`j`;)n.push(a),a=n.shift();Object.assign(e,{deck:n,pile:[n.shift()],cut:a,wild:a.v,phase:`draw`,turn:(e.dealer+1)%e.n,dropped:Array(e.n).fill(0),moves:Array(e.n).fill(0),picked:null,melds:null,declarer:-1,shuffles:0})},act(e,t,n){if(e.turn!==t||e.phase!==`draw`&&e.phase!==`discard`)return!1;let r=e.hands[t];if(e.phase===`draw`){if(n.t===`drop`)return e.dropped[t]=e.moves[t]?40:20,this.pass(e,t),{drop:t};if(n.t!==`draw`)return!1;let i;if(n.from===`pile`){if(!e.pile.length)return!1;i=e.pile.pop(),e.picked=i.id}else{if(!e.deck.length){if(++e.shuffles>2)return this.finish(e,-1,null),{draw:`deck`,stuck:!0};let t=e.pile.pop();e.deck=e.pile,e.pile=[t];for(let t=e.deck.length-1;t>0;t--){let n=Math.floor(e.rnd()*(t+1));[e.deck[t],e.deck[n]]=[e.deck[n],e.deck[t]]}}if(!e.deck.length)return!1;i=e.deck.shift(),e.picked=null}return r.push(i),e.phase=`discard`,{draw:n.from===`pile`?`pile`:`deck`,card:n.from===`pile`?i:void 0}}if(n.t!==`discard`&&n.t!==`declare`||n.id===e.picked||!r.some(e=>e.id===n.id))return!1;if(n.t===`declare`){let i=r.filter(e=>e.id!==n.id),a=c(i,e.wild);return a?(e.pile.push(pi(r,n.id)),this.finish(e,t,a)):!1}let i=pi(r,n.id);return e.pile.push(i),e.moves[t]++,this.pass(e,t),{discard:i}},pass(e,t){let n=[...Array(e.n).keys()].filter(t=>!e.dropped[t]);if(n.length===1)return this.finish(e,n[0],{melds:[],left:0});let r=t;do r=(r+1)%e.n;while(e.dropped[r]);e.turn=r,e.phase=`draw`,e.picked=null},finish(e,t,n){return e.declarer=t,e.melds=e.hands.map((r,i)=>i===t?n.melds:la(r,e.wild,o).melds),ua(e,e.hands.map((n,r)=>r===t?0:e.dropped[r]?e.dropped[r]:Math.min(a,la(n,e.wild,o).left)),{low:!0,prize:1}),e.turn=-1,{declare:t}},think(e,t,n){let r=e.hands[t],a=e.pile.at(-1);if(e.phase===`draw`){if(!e.moves[t]&&n()<.04&&r.filter(t=>l(r,t,e.wild)<.5).length>i*.6)return{t:`drop`};if(!a)return{t:`draw`,from:`deck`};if(oa(a,e.wild))return{t:`draw`,from:`pile`};let s=la(r,e.wild,o),c=la([...r,a],e.wild,o);return{t:`draw`,from:c.rest.length<=s.rest.length&&c.left<s.left+ca(a)-2?`pile`:`deck`}}let s=u(r,e.wild,e.picked);if(s!==null)return{t:`declare`,id:s};let c=la(r,e.wild,o),d=r.filter(t=>c.rest.includes(t.id)&&t.id!==e.picked&&!oa(t,e.wild)),f=d.length?d:r.filter(t=>t.id!==e.picked&&!oa(t,e.wild));return{t:`discard`,id:(f.length?f:r.filter(t=>t.id!==e.picked)).map(t=>[t,l(r,t,e.wild)*10-ca(t)*.4+n()*.5]).sort((e,t)=>e[1]-t[1])[0][0].id}},ui(e,t,n={}){let r=e.turn===t,i=Array.isArray(e.hands[t])?e.hands[t]:[],a=e.pile?.at(-1),c=i.map(e=>e.id).join()+e.wild+e.picked+e.phase+r;s.key!==c&&(s.key=c,s.b=i.length?la(i,e.wild,o):{melds:[],rest:[]},s.fin=r&&e.phase===`discard`?u(i,e.wild,e.picked):null);let l=s.b,d=n.declare===!1?null:s.fin,f={pure:`খাঁটি রান`,run:`রান`,set:`সেট`,trial:`সেট`},p=[];return r&&e.phase===`draw`&&(p.push({label:`ডেক থেকে নাও`,a:{t:`draw`,from:`deck`},main:!0}),a&&p.push({label:`পাইল থেকে ${ui(a)}`,a:{t:`draw`,from:`pile`}}),p.push({label:`ড্রপ (${W(e.moves[t]?40:20)})`,a:{t:`drop`}})),d!==null&&p.push({label:`ডিক্লেয়ার (${ui(i.find(e=>e.id===d))} ফেলে)`,a:{t:`declare`,id:d},main:!0}),{title:`দান ${W(e.round)}/${W(e.mode)} · জোকার: ${e.wild===`A`?`টেক্কা`:e.wild} (${ui(e.cut)}) · পাইল ${a?ui(a):`—`}`,lines:[...l.melds.map(e=>`${f[e.t]}: ${e.ids.map(e=>ui(i.find(t=>t.id===e))).join(` `)}`),l.rest.length?`বাকি: ${l.rest.map(e=>ui(i.find(t=>t.id===e))).join(` `)} (${W(l.left)} পয়েন্ট)`:``].filter(Boolean),score:e.scores.map(e=>W(e)),seats:e.hands.map((t,n)=>({badge:e.dropped[n]?`ড্রপ`:`${W(Array.isArray(t)?t.length:t)} তাস`,made:n===e.declarer})),prompt:r?e.phase===`draw`?`একটা তাস নাও: ডেক না পাইল?`:`একটা তাস ফেলো`:``,buttons:p,playable:r&&e.phase===`discard`?i.filter(t=>t.id!==e.picked).map(e=>e.id):[],why:`পাইল থেকে নেওয়া তাসটাই এখনই ফেলা যায় না`,tap:`discard`,order:[...l.melds.flatMap(e=>e.ids),...l.rest]}},table:e=>({trick:[],pile:e.pile?.length?[e.pile.at(-1)]:[],deck:typeof e.deck==`number`?e.deck:e.deck?.length,cut:e.cut}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:n===e.declarer?`ডিক্লেয়ার!`:e.dropped[n]?`ড্রপ`:`${W(e.melds?.[n]?.length||0)}টা মেল্ড`,value:`+${W(e.got[n])} = ${W(t)}`})),goal:`যার পয়েন্ট সবচেয়ে কম, সে এগিয়ে।`})}}var ec=e=>li[e]||W(e),tc=[io({id:`bridge`,name:`কল ব্রিজ`,en:`Call Bridge`}),io({id:`callbreak`,name:`কল ব্রেক`,en:`Call Break`,hard:!0}),po({id:`29`,name:`টুয়েন্টি নাইন`,en:`29`,minBid:16}),po({id:`28`,name:`টুয়েন্টি এইট`,en:`28`,minBid:14}),ho({id:`hazari`,name:`হাজারি`,en:`1000`,n:4,min:4,max:4,sizes:[3,3,3,4],hazari:!0}),ho({id:`ninecards`,name:`নাইন কার্ড`,en:`9 Cards`,n:4,min:2,max:5,sizes:[3,3,3]}),is,os({id:`325`,name:`৩-২-৫`,en:`3-2-5`,n:3,goals:[5,3,2]}),os({id:`78`,name:`৭-৮`,en:`7-8`,n:2,goals:[8,7]}),_s({id:`rummy`,name:`রামি`,en:`Rummy`}),{id:`bluff`,name:`ব্লাফ`,en:`Bluff`,min:3,max:6,def:4,modes:[3,5,7,10],mode:5,unit:`দান`,cards:`৫২টি, সবার মধ্যে ভাগ।`,short:`উল্টো তাস ফেলো, মিথ্যা ধরো`,rules:[[`তাস`,`৩ থেকে ৬ জন, সব তাস ভাগ করে দেওয়া হয়।`],[`চাল`,`যে শুরু করে, সে একটা সংখ্যা বলে (যেমন "তিনটা সাত") আর ১ থেকে ৪টা তাস উল্টো করে পাইলে রাখে। সত্যি না মিথ্যা, কেউ দেখে না।`],[`পরের জন`,`পরের জন একই সংখ্যা বলে আরও তাস রাখতে পারে, পাস করতে পারে, অথবা আগের জনকে "মিথ্যা!" বলে ধরতে পারে।`],[`ধরা`,`ধরলে আগের জনের তাসগুলো খোলা হয়। মিথ্যা হলে সে পুরো পাইল তুলে নেয়, আর যে ধরেছে সে নতুন চাল দেয়। সত্যি হলে যে ধরেছে সে-ই পুরো পাইল নেয়, আর সত্যিবাদী নতুন চাল দেয়।`],[`পাস`,`সবাই পাস করে শেষ চাল যার, তার কাছে ফিরে এলে পাইল বাদ যায় আর সে নতুন সংখ্যা দিয়ে চাল দেয়।`],[`জয়`,`সব তাস শেষ করে পরের জনের ধরা থেকে বেঁচে গেলে দান জেতা। বাকিদের হাতে যত তাস, তত পয়েন্ট; সব দান শেষে কম পয়েন্ট যার, সে জেতে।`]],start(e){let t=di(e.rnd);e.hands=Array.from({length:e.n},()=>[]),t.forEach((t,n)=>e.hands[n%e.n].push(t)),e.hands.forEach(e=>fi(e)),Object.assign(e,{pile:[],claim:null,rank:null,passes:0,phase:`play`,turn:(e.dealer+1)%e.n,reveal:null,done:-1})},hide(e){return e.phase!==`over`&&(e.pile=e.pile.length),e},next(e,t){return(t+1)%e.n},act(e,t,n){if(e.phase!==`play`||e.turn!==t)return!1;let r=e.hands[t];if(n.t===`call`){if(!e.claim||e.claim.p===t)return!1;let n=e.pile.slice(-e.claim.n),r=n.some(t=>t.v!==e.rank),i=r?e.claim.p:t;return e.reveal={cards:n,liar:e.claim.p,caller:t,lie:r,rank:e.rank},e.hands[i].push(...e.pile),fi(e.hands[i]),e.pile=[],!r&&e.done===e.claim.p?this.win(e,e.claim.p):(e.done=-1,e.claim=null,e.rank=null,e.passes=0,e.turn=r?t:e.reveal.liar,e.hands[e.turn].length||(e.turn=this.next(e,e.turn)),{call:t,lie:r,took:i})}if(e.done>=0&&e.done!==t)return this.win(e,e.done);if(n.t===`pass`)return e.claim?(e.passes++,e.turn=this.next(e,t),e.turn===e.claim.p?(e.pile=[],e.claim=null,e.rank=null,e.passes=0,e.reveal=null,{pass:t,cleared:!0}):{pass:t}):!1;if(n.t!==`claim`)return!1;let i=Array.isArray(n.ids)?[...new Set(n.ids)]:[];if(i.length<1||i.length>4||!i.every(e=>r.some(t=>t.id===e)))return!1;if(!e.rank){if(!oi.includes(n.rank))return!1;e.rank=n.rank}for(let t of i)e.pile.push(pi(r,t));return e.claim={p:t,n:i.length},e.passes=0,e.reveal=null,r.length||(e.done=t),e.turn=this.next(e,t),{claim:t,n:i.length,rank:e.rank}},win(e,t){return e.done=t,ua(e,e.hands.map((e,n)=>n===t?0:e.length),{low:!0,prize:2}),e.turn=-1,{win:t}},think(e,t,n){let r=e.hands[t],i=e=>r.filter(t=>t.v===e);if(e.claim){let t=i(e.rank).length;return t+e.claim.n>4||e.done===e.claim.p||e.claim.n>=3&&n()<.35||n()<.12?{t:`call`}:t?{t:`claim`,ids:i(e.rank).slice(0,4).map(e=>e.id)}:n()<.45&&r.length>1?{t:`claim`,ids:[r.slice().sort((e,t)=>i(e.v).length-i(t.v).length)[0].id]}:{t:`pass`}}let a=oi.map(e=>i(e)).filter(e=>e.length).sort((e,t)=>t.length-e.length)[0],o=r.length>a.length&&n()<.3?r.find(e=>e.v!==a[0].v):null;return{t:`claim`,rank:a[0].v,ids:[...a.slice(0,o?3:4),...o?[o]:[]].map(e=>e.id)}},ui(e,t,n={}){let r=e.turn===t&&e.phase===`play`,i=Array.isArray(e.hands[t])?e.hands[t]:[],a=typeof e.pile==`number`?e.pile:e.pile.length,o=e.rank||n.rank,s=[];if(r&&e.claim&&e.claim.p!==t&&s.push({label:`মিথ্যা!`,a:{t:`call`},main:!0}),r&&e.claim&&s.push({label:`পাস`,a:{t:`pass`}}),r&&!e.rank)for(let e of oi)s.push({label:ec(e),local:{rank:e},on:n.rank===e});let c=e.reveal;return{title:`দান ${W(e.round)}/${W(e.mode)} · পাইলে ${W(a)}টা তাস${e.rank?` · চলছে: ${ec(e.rank)}`:``}`,lines:[e.claim?`শেষ চাল: ${W(e.claim.n)}টা ${ec(e.rank)}`:``,c?`${c.lie?`মিথ্যা ধরা পড়েছে!`:`সত্যি ছিল!`} (${c.cards.map(e=>e.v).join(` `)})`:``].filter(Boolean),score:e.scores.map(e=>W(e)),seats:e.hands.map((t,n)=>({badge:`${W(Array.isArray(t)?t.length:t)} তাস`,made:e.claim?.p===n})),prompt:r?e.rank?`${ec(e.rank)} বলে তাস রাখো, পাস করো, না ধরবে?`:o?`১-৪টা তাস বাছো, বলবে "${ec(o)}"`:`কোন সংখ্যা বলবে? বাছো`:``,buttons:s,playable:[],pick:r&&o?{min:1,max:4,ids:i.map(e=>e.id),buttons:[{label:`"${ec(o)}" বলে রাখো`,t:`claim`,extra:e.rank?{}:{rank:o}}]}:null}},table:e=>({trick:[],pile:Array.from({length:Math.min(6,typeof e.pile==`number`?e.pile:e.pile.length)},(e,t)=>({id:9e3+t,c:`x`,v:`x`}))}),end:e=>({rows:e.scores.map((t,n)=>({p:n,sub:n===e.done?`সব তাস শেষ!`:`${W(e.got[n])}টা তাস বাকি`,value:`+${W(e.got[n])} = ${W(t)}`})),goal:`যার পয়েন্ট সবচেয়ে কম, সে এগিয়ে।`})},_s({id:`marriage`,name:`ম্যারেজ`,en:`Marriage`,marriage:!0}),ls,ds,hs],nc=Object.fromEntries(tc.map(e=>[e.id,e])),rc=e=>nc[e]||tc[0],ic=tc.map(e=>e.id);[...new Set(tc.flatMap(e=>e.modes))].sort((e,t)=>e-t);function ac(e,t,n){let r=rc(e);return{min:r.min,max:r.max,size:Math.min(r.max,Math.max(r.min,t|0||r.def)),mode:r.modes.includes(+n)?+n:r.mode,modes:r.modes,def:r.def}}function oc({n:e,rnd:t=Math.random,rules:n,mode:r}){let i=rc(n),a=ac(i.id,e,r),o={kind:i.id,n:a.size,mode:a.mode,round:0,dealer:-1,scores:Array(a.size).fill(0),history:[],over:!1,winner:-1,winners:[],rnd:t};return sc(o),o}function sc(e){let t=rc(e.kind);e.round++,e.dealer=(e.dealer+1)%e.n,e.got=null,e.winners=[],e.winner=-1;for(let t of[`trick`,`last`,`pile`,`deck`,`stock`,`secret`,`reveal`])delete e[t];return t.start(e),{deal:e.round}}function cc(e,t,n){return!n||typeof n.t!=`string`?!1:n.t===`deal`?e.phase===`over`&&!e.over&&sc(e):e.phase===`over`||t<0||t>=e.n?!1:rc(e.kind).act(e,t,n)||!1}function lc(e,t=Math.random){return e.phase===`over`||e.turn<0?null:rc(e.kind).think(e,e.turn,t)}function uc(e,t=Math.random){return Object.assign(gi(mi(e)),{rnd:t})}var dc=e=>{let{rnd:t,...n}=e;return mi(n)};function fc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},mc=class extends le{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new O(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new p(5,5,5),i=new ae({name:`CubemapFromEquirect`,uniforms:y(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ur(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pn),new g(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new g(1,10,null),this._boxMesh=new ur(new p(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=el(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gc(e,n,r){return new mc(e,{minFilter:rr,generateMipmaps:n,type:t,colorSpace:rt,depthBuffer:r})}function _c(e,t,n){return new ae({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function el(e){return _c(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tl(e){return _c(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nl=256,rl=256,il=512,al=class{constructor(e){this._cubeMapGenerator=new hc(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ge(6/i),16),nl),o=Math.min(2*a,rl),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gc(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ol());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ge(n),rl),il);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ol(){return _c(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new j(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new ii(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new j(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new j(0xffffff)},opacity:{value:1},center:{value:new ii(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},sl={basic:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:n([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:n([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new j(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:n([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:n([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:n([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:n([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:n([K.common,K.displacementmap,{referencePosition:{value:new s},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:n([K.lights,K.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};sl.physical={uniforms:n([sl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new ii(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new L},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new ii},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new ii},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var cl={r:0,b:0,g:0},ll=new un,ul=new L;ul.set(-1,0,0,0,1,0,0,0,1);function dl(e,t,n,r,i,a){let o=new j(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,m=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?_(e):t.get(n)}return n}function _(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new al(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,r){t.getRGB(cl,_e(e)),n.buffers.color.setClear(cl.r,cl.g,cl.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=g(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(l===void 0&&(l=new ur(new p(1,1,1),new ae({name:`BackgroundCubeMaterial`,uniforms:y(sl.backgroundCube.uniforms),vertexShader:sl.backgroundCube.vertexShader,fragmentShader:sl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ll.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ul),l.material.toneMapped=N.getTransfer(i.colorSpace)!==at,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ur(new _r(2,2),new ae({name:`BackgroundMaterial`,uniforms:y(sl.background.uniforms),vertexShader:sl.background.vertexShader,fragmentShader:sl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=N.getTransfer(i.colorSpace)!==at,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function fl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function pl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ml(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(sr(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&sr(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&sr(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ot,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gl=256,_l=3,eu=20,tu=256,nu=16,ru=3,iu=new s,au=new j,ou=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=iu}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(au));let h=new g(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gl,ge(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gc(e,!1,!1),n=Math.log2(e)-_l;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gc(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=su(),this._integrationMaterial=cu());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ru)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lu());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function su(){return _c(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cu(){return _c(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lu(){return _c(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eu}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uu(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ou(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ou(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function du(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&V(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fu(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?R:M)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function pu(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mu(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:T(`WebGLInfo: Unknown draw mode:`,r)}}}}function hu(e,t,n){let r=new WeakMap,i=new de;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ri(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new ii(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gu(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _u={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ed(e,n,r,i,a,o){let s=new le(n,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new te;d.setAttribute(`position`,new er([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new er([0,2,0,0,2,0],2));let f=new ln({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new ur(d,f),m=new fr(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let n=s.width,r=s.height;x.length>0&&c===null&&(c=new le(n,r,{type:t,depthBuffer:!1,stencilBuffer:!1}),l=new le(n,r,{type:t,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&u===null&&(u=new ce(n,r),o===!0&&(u.format=b,u.type=ee)),s.dispose(),s.depthTexture=i?u:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let t=x[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},N.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=_u[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var td=new m,nd=new ce(1,1),rd=new S(1),id=new ri,ad=new re,od=new O,sd=[],cd=[],ld=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function fd(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sd[i];if(a===void 0&&(a=new Float32Array(i),sd[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pd(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function md(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hd(e,t){let n=cd[t];n===void 0&&(n=new Int32Array(t),cd[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _d(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pd(n,t))return;e.uniform2fv(this.addr,t),md(n,t)}}function ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pd(n,t))return;e.uniform3fv(this.addr,t),md(n,t)}}function tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pd(n,t))return;e.uniform4fv(this.addr,t),md(n,t)}}function nf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pd(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),md(n,t)}else{if(pd(n,r))return;dd.set(r),e.uniformMatrix2fv(this.addr,!1,dd),md(n,r)}}function rf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pd(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),md(n,t)}else{if(pd(n,r))return;ud.set(r),e.uniformMatrix3fv(this.addr,!1,ud),md(n,r)}}function af(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pd(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),md(n,t)}else{if(pd(n,r))return;ld.set(r),e.uniformMatrix4fv(this.addr,!1,ld),md(n,r)}}function of(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pd(n,t))return;e.uniform2iv(this.addr,t),md(n,t)}}function cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pd(n,t))return;e.uniform3iv(this.addr,t),md(n,t)}}function lf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pd(n,t))return;e.uniform4iv(this.addr,t),md(n,t)}}function uf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pd(n,t))return;e.uniform2uiv(this.addr,t),md(n,t)}}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pd(n,t))return;e.uniform3uiv(this.addr,t),md(n,t)}}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pd(n,t))return;e.uniform4uiv(this.addr,t),md(n,t)}}function mf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mf(nd):td,n.setTexture2D(t||a,i)}function gf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ad,i)}function _f(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mf(rd):od,n.setTextureCube(t||a,i)}function ep(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||id,i)}function tp(e){switch(e){case 5126:return gd;case 35664:return _d;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return rf;case 35676:return af;case 5124:case 35670:return of;case 35667:case 35671:return sf;case 35668:case 35672:return cf;case 35669:case 35673:return lf;case 5125:return uf;case 36294:return df;case 36295:return ff;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return gf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return ep}}function np(e,t){e.uniform1fv(this.addr,t)}function rp(e,t){let n=fd(t,this.size,2);e.uniform2fv(this.addr,n)}function ip(e,t){let n=fd(t,this.size,3);e.uniform3fv(this.addr,n)}function ap(e,t){let n=fd(t,this.size,4);e.uniform4fv(this.addr,n)}function op(e,t){let n=fd(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sp(e,t){let n=fd(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cp(e,t){let n=fd(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lp(e,t){e.uniform1iv(this.addr,t)}function up(e,t){e.uniform2iv(this.addr,t)}function dp(e,t){e.uniform3iv(this.addr,t)}function fp(e,t){e.uniform4iv(this.addr,t)}function pp(e,t){e.uniform1uiv(this.addr,t)}function mp(e,t){e.uniform2uiv(this.addr,t)}function hp(e,t){e.uniform3uiv(this.addr,t)}function gp(e,t){e.uniform4uiv(this.addr,t)}function _p(e,t,n){let r=this.cache,i=t.length,a=hd(n,i),o;pd(r,a)||(e.uniform1iv(this.addr,a),md(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mf(nd):td;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function em(e,t,n){let r=this.cache,i=t.length,a=hd(n,i);pd(r,a)||(e.uniform1iv(this.addr,a),md(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ad,a[e])}function tm(e,t,n){let r=this.cache,i=t.length,a=hd(n,i),o;pd(r,a)||(e.uniform1iv(this.addr,a),md(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mf(rd):od;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nm(e,t,n){let r=this.cache,i=t.length,a=hd(n,i);pd(r,a)||(e.uniform1iv(this.addr,a),md(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||id,a[e])}function rm(e){switch(e){case 5126:return np;case 35664:return rp;case 35665:return ip;case 35666:return ap;case 35674:return op;case 35675:return sp;case 35676:return cp;case 5124:case 35670:return lp;case 35667:case 35671:return up;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return hp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return nm}}var im=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tp(t.type)}},am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rm(t.type)}},om=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sm=/(\w+)(\])?(\[|\.)?/g;function cm(e,t){e.seq.push(t),e.map[t.id]=t}function lm(e,t,n){let r=e.name,i=r.length;for(sm.lastIndex=0;;){let a=sm.exec(r),o=sm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cm(n,l===void 0?new im(s,e,t):new am(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new om(s),cm(n,e)),n=e}}}var um=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fm=37297,pm=0;function mm(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hm=new L;function gm(e){N._getMatrix(hm,N.workingColorSpace,e);let t=`mat3( ${hm.elements.map(e=>e.toFixed(4))} )`;switch(N.getTransfer(e)){case mn:return[t,`LinearTransferOETF`];case at:return[t,`sRGBTransferOETF`];default:return sr(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _m(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mm(e.getShaderSource(t),r)}return i}var eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},th=new s;function nh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function rh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ih(e){return e!==``}function ah(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(e){return e.replace(sh,lh)}function lh(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ch(n)}var uh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(e){return e.replace(uh,fh)}function fh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ph(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var mh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hh={302:`ENVMAP_MODE_REFRACTION`},gh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _h(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ih).join(`
`),p=nh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ih).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ih).join(`
`)).length>0&&(g+=`
`)):(h=[ph(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ih).join(`
`),g=[ph(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=eh[t];return n===void 0?(sr(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=gm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(N.getLuminanceCoefficients(th),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${th.x.toFixed(4)}, ${th.y.toFixed(4)}, ${th.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ih).join(`
`)),o=ch(o),o=ah(o,n),o=oh(o,n),s=ch(s),s=ah(s,n),s=oh(s,n),o=dh(o),s=dh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dm(i,i.VERTEX_SHADER,v),x=dm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_m(i,b,`vertex`),n=_m(i,x,`fragment`);T(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):sr(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new um(i,m),w=rh(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,fm)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var eg=0,tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ng(e),t.set(e,n)),n}},ng=class{constructor(e){this.id=eg++,this.code=e,this.usedTimes=0}};function rg(e,t,n,r,a,o){let s=new cr,c=new tg,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}return{getParameters:function(i,a,s,u,d,h){var g;let _=u.fog,v=d.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&sr(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sl[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=d.isInstancedMesh===!0,M=d.isBatchedMesh===!0,P=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,F=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,I=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=I&&!!i.anisotropyMap,nt=fe&&!!i.clearcoatMap,rt=fe&&!!i.clearcoatNormalMap,it=fe&&!!i.clearcoatRoughnessMap,at=pe&&!!i.diffuseRoughnessMap,ot=ge&&!!i.iridescenceMap,st=ge&&!!i.iridescenceThicknessMap,ct=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=et&&!!i.transmissionMap,pt=et&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,en=!!i.extensions,tn=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(tn=e.toneMapping);let nn=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,rn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&d._colorsTexture!==null,instancing:te,instancingColor:te&&d.instanceColor!==null,instancingMorph:te&&d.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:N.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?nn.length-1:null,envMapSize:ie?nn[0].width:null,aoMap:F,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:I,anisotropyMap:tt,clearcoat:fe,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:_e,sheenColorMap:ct,sheenRoughnessMap:L,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:et,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:F&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:tt&&m(i.anisotropyMap.channel),clearcoatMapUv:nt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&m(i.sheenRoughnessMap.channel),specularMapUv:lt&&m(i.specularMap.channel),specularColorMapUv:ut&&m(i.specularColorMap.channel),specularIntensityMapUv:dt&&m(i.specularIntensityMap.channel),transmissionMapUv:ft&&m(i.transmissionMap.channel),thicknessMapUv:pt&&m(i.thicknessMap.channel),alphaMapUv:ht&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(P||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&N.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&N.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=sl[t];n=i.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new _h(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function ig(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ag(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function og(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ag),r.length>1&&r.sort(t||og),i.length>1&&i.sort(t||og)}}}function cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sg,e.set(t,[i])):n>=r.length?(i=new sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new s,color:new j};break;case`SpotLight`:n={position:new s,direction:new s,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new s,color:new j,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new s,skyColor:new j,groundColor:new j};break;case`RectAreaLight`:n={color:new j,position:new s,halfWidth:new s,halfHeight:new s}}return e[t.id]=n,n}}}function ug(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ii};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ii,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var dg=0;function fg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pg(e){let t=new lg,n=ug(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new s,a=new un,o=new un;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=dg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mg(e){let t=new pg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mg(e),t.set(n,[a])):r>=i.length?(a=new mg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e_=[new s(1,0,0),new s(-1,0,0),new s(0,1,0),new s(0,-1,0),new s(0,0,1),new s(0,0,-1)],t_=[new s(0,-1,0),new s(0,-1,0),new s(0,0,1),new s(0,0,-1),new s(0,-1,0),new s(0,-1,0)],n_=new un,r_=new s,i_=new s;function a_(e,n,r){let i=new he,a=new ii,o=new ii,s=new de,c=new ht,l=new _n,u={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ii},radius:{value:4}},vertexShader:gg,fragmentShader:_g}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute(`position`,new d(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ur(g,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(n,r,c){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||n.length===0)return;this.type===2&&(sr(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=n.length;l<u;l++){let u=n[l],d=u.shadow;if(d===void 0){sr(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let h=d.getFrameExtents();a.multiply(h),o.copy(d.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/h.x),a.x=o.x*h.x,d.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/h.y),a.y=o.y*h.y,d.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){sr(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new le(a.x,a.y,{format:ir,type:t,minFilter:pn,magFilter:pn,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new ce(a.x,a.y,w),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=ue,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tn,d.map.depthTexture.magFilter=tn}else u.isPointLight?(d.map=new mc(a.x),d.map.depthTexture=new S(a.x,_)):(d.map=new le(a.x,a.y),d.map.depthTexture=new ce(a.x,a.y,_)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=ue,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=pn,d.map.depthTexture.magFilter=pn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tn,d.map.depthTexture.magFilter=tn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,c);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:c.layers;for(let t=0;t<v;t++){let n=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r_.setFromMatrixPosition(u.matrixWorld),e.position.copy(r_),i_.copy(e.position),i_.add(e_[t]),e.up.copy(t_[t]),e.lookAt(i_),e.updateMatrixWorld(),n.makeTranslation(-r_.x,-r_.y,-r_.z),n_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(n_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}i=d.getFrustum(t),T(r,c,n,u,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&x(d,c),d.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,d)};function x(r,i){let o=n.update(v);m.defines.VSM_SAMPLES!==r.blurSamples&&(m.defines.VSM_SAMPLES=r.blurSamples,h.defines.VSM_SAMPLES=r.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),r.mapPass===null?r.mapPass=new le(a.x,a.y,{format:ir,type:t}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),m.uniforms.shadow_pass.value=r.map.depthTexture,m.uniforms.resolution.value.set(r.map.width,r.map.height),m.uniforms.radius.value=r.radius,e.setRenderTarget(r.mapPass),e.clear(),e.renderBufferDirect(i,null,o,m,v,null),h.uniforms.shadow_pass.value=r.mapPass.texture,h.uniforms.resolution.value.set(r.map.width,r.map.height),h.uniforms.radius.value=r.radius,e.setRenderTarget(r.map),e.clear(),e.renderBufferDirect(i,null,o,h,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(t,r,a,o,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(i))){t.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);let i=n.update(t),s=t.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=C(t,d,o,c);t.onBeforeShadow(e,t,r,a,i,n,u),e.renderBufferDirect(a,null,i,n,t,u),t.onAfterShadow(e,t,r,a,i,n,u)}}}else if(s.visible){let n=C(t,s,o,c);t.onBeforeShadow(e,t,r,a,i,n,null),e.renderBufferDirect(a,null,i,n,t,null),t.onAfterShadow(e,t,r,a,i,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o_(e,t){let n=new function(){let t=!1,n=new de,r=null,i=new de(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new j(0,0,0),S=0,C=!1,w=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(M)[1]),ee=te>=1);let N=null,P={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new de().fromArray(ne),F=new de().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),I(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function I(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:T(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:T(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:T(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:T(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:I,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?I(0):I(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==D&&(ee&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new j(0,0,0),S=0,C=!1,w=null,E=null,D=null,O=null,k=null,ie.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ii,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tr(`canvas`)}function v(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),sr(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&sr(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];sr(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||sr(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mn:N.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,sr(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function k(e){ee(e.target)}function j(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,k),O(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function te(e){e.removeEventListener(`dispose`,j),O(e),ne(e)}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)sr(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)sr(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[mt]:e.REPEAT,[A]:e.CLAMP_TO_EDGE,[fn]:e.MIRRORED_REPEAT},se={[tn]:e.NEAREST,[tt]:e.NEAREST_MIPMAP_NEAREST,[_t]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[rn]:e.LINEAR_MIPMAP_NEAREST,[rr]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?tt:tn),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=N.getPrimaries(N.workingColorSpace),r=o.colorSpace===``?null:N.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=at(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=C(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let g,_=o.mipmaps,S=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,D=u.dataReady,O=E(o,r);if(o.isDepthTexture)h=w(o.format===b,o.type),T&&(S?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){S&&T&&n.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],S?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else S?(T&&n.texStorage2D(e.TEXTURE_2D,O,h,r.width,r.height),D&&I(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){S&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(S){if(D){if(o.layerUpdates.size>0){let r=me(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else sr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else S?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{S&&T&&n.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?sr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(S){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,r.width,r.height,r.depth),D){if(o.layerUpdates.size>0){let t=me(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)S?(T&&n.texStorage3D(e.TEXTURE_3D,O,h,r.width,r.height,r.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(S)n.texStorage2D(e.TEXTURE_2D,O,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<O;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(S&&T){let t=ot(_[0]);n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],S?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(S){if(T){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&x(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=N.getPrimaries(N.workingColorSpace),r=o.colorSpace===``?null:N.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),S=C(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,D=u.__version===void 0||c===!0,O=l.dataReady,k=E(o,h),A;if(le(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(S=w(o.format===b,o.type),D){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,S,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h.width,h.height,0,g,_,null)}}else if(f){T&&D&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?T?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,g,_,i.data):g===null?sr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,T&&D){A.length>0&&k++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;T?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,g,_,i.data)}}else{T?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];T?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,rt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=rt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(i.maxSamples,e.samples)}function it(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(N.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&sr(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):T(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&sr(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&it(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=he,this.useMultisampledRTT=it,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}m.clear(),d.clear()}}function c_(e,t){return{convert:function(n,r=``){let i,a=N.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,d_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new v(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ae({vertexShader:l_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ur(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f_=class extends I{constructor(e,t){super();let n=this,r=null,i=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,y=new d_,x={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],D=new ii,O=null,k=null,A=new ni;A.viewport=new de;let j=new ni;j.viewport=new de;let te=[A,j],M=new se,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new fe,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new fe,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new fe,T[e]=t),t.getHandSpace()};function ne(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}N=null,P=null,y.reset();for(let e in x)delete x[e];if(e.setRenderTarget(C),p=null,f=null,d=null,r=null,w=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&sr(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&sr(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;S.depth&&(s=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?b:ue,o=S.stencil?ee:_);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new le(f.textureWidth,f.textureHeight,{format:a,type:on,depthTexture:new ce(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new le(p.framebufferWidth,p.framebufferHeight,{format:a,type:on,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;F(M,i);for(let e=0;e<a.length;e++)F(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,M,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=h*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)},this.getCameraTexture=function(e){return x[e]};let oe=null,I=new fc;I.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||o),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=te[n];o===void 0&&(o=new ni,o.layers.enable(n),o.viewport=new de,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new v,x[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},p_=new un,m_=new L;m_.set(-1,0,0,0,1,0,0,0,1);function h_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_e(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function g_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?sr(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):sr(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e1=null;function t1(){return e1===null&&(e1=new o(__,16,16,ir,t),e1.name=`DFG_LUT`,e1.minFilter=pn,e1.magFilter=pn,e1.wrapS=A,e1.wrapT=A,e1.generateMipmaps=!1,e1.needsUpdate=!0),e1}var n1=class{constructor(e={}){let{canvas:n=D(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=on}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,v=new Set([sn,ct,ut]),y=new Set([on,_,ie,ee,C,k]),b=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,O=null,A=[],te=[],M=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,re=!1,F=null,ae=null,oe=null,se=null;this._outputColorSpace=ti;let ce=0,ue=0,I=null,fe=-1,me=null,ge=new de,_e=new de,et=null,tt=new j(0),nt=0,rt=n.width,it=n.height,at=1,ot=null,st=null,L=new de(0,0,rt,it),lt=new de(0,0,rt,it),dt=!1,pt=new he,mt=new pe,ht=!1,gt=!1,_t=new un,en=new s,tn=new de,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return I===null?at:1}let R=r;function cn(e,t){return n.getContext(e,t)}let ln,dn,z,fn,B,V,pn,H,mn,hn,gn,_n,er,tr,nr,U,ir,ar,or,cr,lr,ur,dr;try{let e={alpha:!0,depth:i,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r188`),n.addEventListener(`webglcontextlost`,mr,!1),n.addEventListener(`webglcontextrestored`,hr,!1),n.addEventListener(`webglcontextcreationerror`,gr,!1),R===null){let t=`webgl2`;if((R=cn(t,e))===null)throw cn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fr()}catch(e){throw n.removeEventListener(`webglcontextlost`,mr,!1),n.removeEventListener(`webglcontextrestored`,hr,!1),n.removeEventListener(`webglcontextcreationerror`,gr,!1),T(`WebGLRenderer: `+e.message),e}function fr(){ln=new du(R),ln.init(),lr=new c_(R,ln),dn=new ml(R,ln,e,lr),z=new o_(R,ln),dn.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),ae=R.createFramebuffer(),oe=R.createFramebuffer(),se=R.createFramebuffer(),fn=new mu(R),B=new ig,V=new s_(R,ln,z,B,dn,lr,fn),pn=new uu(P),H=new pc(R),ur=new fl(R,H),mn=new fu(R,H,fn,ur),hn=new gu(R,mn,H,ur,fn),ar=new hu(R,dn,V),nr=new hl(B),gn=new rg(P,pn,ln,dn,ur,nr),_n=new h_(P,B),er=new cg,tr=new hg(ln),ir=new dl(P,pn,z,hn,h,l),U=new a_(P,hn,dn),dr=new g_(R,fn,dn,z),or=new pl(R,ln,fn),cr=new pu(R,ln,fn),fn.programs=gn.programs,P.capabilities=dn,P.extensions=ln,P.properties=B,P.renderLists=er,P.shadowMap=U,P.state=z,P.info=fn}g!==1009&&(M=new ed(g,n.width,n.height,c,i,a));let pr=new f_(P,R);this.xr=pr,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ln.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ln.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(e){e!==void 0&&e!==at&&(at=e,this.setSize(rt,it,!1))},this.getSize=function(e){return e.set(rt,it)},this.setSize=function(e,t,r=!0){pr.isPresenting?sr(`WebGLRenderer: Can't change size while VR device is presenting.`):(rt=e,it=t,n.width=Math.floor(e*at),n.height=Math.floor(t*at),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),M!==null&&M.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(rt*at,it*at).floor()},this.setDrawingBufferSize=function(e,t,r){rt=e,it=t,at=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),M!==null&&M.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(g===1009)T(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){sr(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(L)},this.setViewport=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),z.viewport(ge.copy(L).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(lt)},this.setScissor=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),z.scissor(_e.copy(lt).multiplyScalar(an()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(e){z.setScissorTest(dt=e)},this.setOpaqueSort=function(e){ot=e},this.setTransparentSort=function(e){st=e},this.getClearColor=function(e){return e.copy(ir.getClearColor())},this.setClearColor=function(){ir.setClearColor(...arguments)},this.getClearAlpha=function(){return ir.getClearAlpha()},this.setClearAlpha=function(){ir.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=v.has(t)}if(e){let e=I.texture.type,t=y.has(e),n=ir.getClearColor(),r=ir.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,R.clearBufferuiv(R.COLOR,0,b)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferiv(R.COLOR,0,S))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,mr,!1),n.removeEventListener(`webglcontextrestored`,hr,!1),n.removeEventListener(`webglcontextcreationerror`,gr,!1),M!==null&&M.dispose(),ir.dispose(),er.dispose(),tr.dispose(),V.dispose(),B.dispose(),pn.dispose(),hn.dispose(),mn.dispose(),ur.dispose(),dr.dispose(),gn.dispose(),pr.dispose(),pr.removeEventListener(`sessionstart`,ri),pr.removeEventListener(`sessionend`,ii),ai.stop()};function mr(e){e.preventDefault(),ne(`WebGLRenderer: Context Lost.`),re=!0}function hr(){ne(`WebGLRenderer: Context Restored.`),re=!1;let e=fn.autoReset,t=U.enabled,n=U.autoUpdate,r=U.needsUpdate,i=U.type;fr(),fn.autoReset=e,U.enabled=t,U.autoUpdate=n,U.needsUpdate=r,U.type=i}function gr(e){T(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _r(e){let t=e.target;t.removeEventListener(`dispose`,_r),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){gn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gn.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=hi(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ur.setup(i,r,s,n,c);let h,g=or;if(c!==null&&(h=H.get(c),(g=cr).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*an()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*an()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ln.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?H.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ei(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),ht===!0&&nr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,di(e,t,r),e.side=0,e.needsUpdate=!0,di(e,t,r),e.side=2):di(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),O=tr.get(n),O.init(t),te.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),F!==null&&F.updateLights(O.state.lightsArray),gt=this.localClippingEnabled,(ht=nr.init(this.clippingPlanes,gt))===!0&&nr.setGlobalState(this.clippingPlanes,t),F!==null&&U.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ei(o,n,t,e),r.add(o)}else ei(i,n,t,e),r.add(i)}}),O=te.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ln.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ni=null;function ri(){ai.stop()}function ii(){ai.start()}let ai=new fc;ai.setAnimationLoop(function(e){ni&&ni(e)}),typeof self<`u`&&ai.setContext(self),this.setAnimationLoop=function(e){ni=e,pr.setAnimationLoop(e),e===null?ai.stop():ai.start()},pr.addEventListener(`sessionstart`,ri),pr.addEventListener(`sessionend`,ii),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){T(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;F!==null&&F.renderStart(e,t);let n=pr.enabled===!0&&pr.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pr.enabled===!0&&pr.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(pr.cameraAutoUpdate===!0&&pr.updateCamera(t),t=pr.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),O=tr.get(e,te.length),O.init(t),O.state.textureUnits=V.getTextureUnits(),te.push(O),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?mt.setFromArrayCamera(t):pt.setFromProjectionMatrix(_t,x,t.reversedDepth),gt=this.localClippingEnabled,ht=nr.init(this.clippingPlanes,gt),E=er.get(e,A.length),E.init(),A.push(E),this.info.render.frame++,pr.enabled===!0&&pr.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&oi(e,t,-1/0,P.sortObjects)}oi(e,t,0,P.sortObjects),E.finish(),F!==null&&F.updateLights(O.state.lightsArray),P.sortObjects===!0&&E.sort(ot,st),(rn=pr.enabled===!1||pr.isPresenting===!1||pr.hasDepthSensing()===!1)&&ir.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),ht===!0&&nr.beginShadows();let i=O.state.shadowsArray;if(U.render(i,e,t),ht===!0&&nr.endShadows(),(r&&M.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ci(n,r,e,i[t]);rn&&ir.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];si(E,e,n,n.viewport)}}else r.length>0&&ci(n,r,e,t),rn&&ir.render(e),si(E,e,t)}I!==null&&ue===0&&(V.updateMultisampleRenderTarget(I),V.updateRenderTargetMipmap(I)),r&&M.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ur.resetDefaultState(),fe=-1,me=null,te.pop(),te.length>0?(O=te[te.length-1],V.setTextureUnits(O.state.textureUnits),ht===!0&&nr.setGlobalState(P.clippingPlanes,O.state.camera)):O=null,A.pop(),E=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function oi(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?mt:pt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=hn.update(e),a=e.material;a.visible&&E.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?mt:pt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=hn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,tn.z,s,t)}}else a.visible&&E.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)oi(i[e],t,n,r)}function si(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),ht===!0&&nr.setGlobalState(P.clippingPlanes,n),r&&z.viewport(ge.copy(r)),i.length>0&&li(i,t,n),a.length>0&&li(a,t,n),o.length>0&&li(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function ci(e,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[i.id]===void 0){let e=ln.has(`EXT_color_buffer_half_float`)||ln.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[i.id]=new le(1,1,{generateMipmaps:!0,type:e?t:on,minFilter:rr,samples:Math.max(4,dn.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:N.workingColorSpace})}let o=O.state.transmissionRenderTarget[i.id],s=i.viewport||ge;o.setSize(s.z*P.transmissionResolutionScale,s.w*P.transmissionResolutionScale);let c=P.getRenderTarget(),l=P.getActiveCubeFace(),u=P.getActiveMipmapLevel();P.setRenderTarget(o),P.getClearColor(tt),(nt=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),rn&&ir.render(r);let d=P.toneMapping;P.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),O.setupLightsView(i),ht===!0&&nr.setGlobalState(P.clippingPlanes,i),li(e,r,i),V.updateMultisampleRenderTarget(o),V.updateRenderTargetMipmap(o),ln.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,W(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(o),V.updateRenderTargetMipmap(o))}P.setRenderTarget(c,l,u),P.setClearColor(tt,nt),f!==void 0&&(i.viewport=f),P.toneMapping=d}function li(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&W(o,t,n,s,l,c)}}function W(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function ui(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function di(e,t,n){t.isScene!==!0&&(t=nn);let r=B.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=gn.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=gn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_r),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return mi(e,s),d}else s.uniforms=gn.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=gn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nr.uniform),mi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ui(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fi(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=di(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function pi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=um.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function mi(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function hi(e,t,n,r,i){t.isScene!==!0&&(t=nn),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:N.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=O.state.lights;if(ht===!0&&(gt===!0||e!==me)){let t=e===me&&r.id===fe;nr.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nr.numPlanes||v.numIntersection!==nr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ui(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?fi(r,t,i,s,h):di(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,T=!1,E=!1,D=S.getUniforms(),k=v.uniforms;if(z.useProgram(S.program)&&(E=T=C=!0),r.id!==fe&&(fe=r.id,T=!0),C||me!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,en.setFromMatrixPosition(e.matrixWorld)),dn.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&D.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&D.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&D.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,V),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,V),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&ar.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=t1()),T){if(D.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&gi(k,E),a&&r.fog===!0&&_n.refreshFogUniforms(k,a),_n.refreshMaterialUniforms(k,r,at,it,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}um.upload(R,pi(v),k,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(um.upload(R,pi(v),k,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dr.update(n,S),dr.bind(n,S)}}return S}function gi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ce=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest,z.viewport(ge),z.scissor(_e),z.setScissorTest(et),fe=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest}else ge.copy(L).multiplyScalar(at).round(),_e.copy(lt).multiplyScalar(at).round(),et=dt;if(n!==0&&(r=ae),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ge),z.scissor(_e),z.setScissorTest(et),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function _i(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dn.textureFormatReadable(e.format),t.__typeReadable=dn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=_i(o);if(u.__formatReadable===!1){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,lr.convert(c),lr.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=_i(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,lr.convert(u),lr.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ft(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lr.convert(t.format),_=lr.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,oe),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ce=0,ue=0,I=null,z.reset(),ur.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return x}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=N._getDrawingBufferColorSpace(e),t.unpackColorSpace=N._getUnpackColorSpace()}},r1=Math.PI,i1=e=>e*r1/180;function a1(e,t,n){let r=F(3),i=(t,...n)=>{e.fillStyle=t,e.beginPath(),n.forEach(([t,n])=>e.lineTo(t,n)),e.fill()};e.scale(t/2880,n/1620),e.translate(480,270),e.fillStyle=`#170a0c`,e.fillRect(-480,-270,2880,1620);let a=e.createLinearGradient(590,0,1700,0);a.addColorStop(0,`#43050b`),a.addColorStop(.35,`#380409`),a.addColorStop(1,`#25060a`),i(a,[440,-270],[2400,-270],[2400,400],[830,400]),i(`#1d0709`,[590,0],[660,0],[790,190],[702,190]),i(`#4b0810`,[1240,-270],[1290,-270],[1480,260],[1400,260]),i(`#190709`,[1450,-270],[1660,-270],[1610,300],[1500,300]),i(`#3b070c`,[1660,-270],[2400,-270],[2400,330],[1610,330]),i(`#22070a`,[1900,-270],[2400,-270],[2400,300],[1800,300]),i(`#22090c`,[-480,-270],[240,-270],[60,300],[-480,300]),e.fillStyle=`#00000048`;for(let t=-60;t<330;t+=17)for(let n=0;n<40;n++){let r=1500+n*17+(t/17&1)*8,i=-200+n*17;e.beginPath(),e.ellipse(r,t+n*2,4.6,5.6,0,0,7),n<18&&e.ellipse(i,t,4.6,5.6,0,0,7),e.fill()}e.fillStyle=`#fff`;for(let t=0;t<150;t++)e.globalAlpha=.1+r()*.3,e.fillRect(r()*2400-240,r()*330-60,1+r()*2,1+r()*4)}function o1(e,t,n){let r=F(21);e.scale(t/n,t/n),e.translate(n/2,9);let i=e.createRadialGradient(-1,.4,0,-.6,.3,11);i.addColorStop(0,`#d10003`),i.addColorStop(.3,`#c80002`),i.addColorStop(.52,`#a90006`),i.addColorStop(.75,`#7d000c`),i.addColorStop(1,`#4a0009`),e.fillStyle=i,e.fillRect(-12,-9,24,24),e.lineCap=`round`;for(let t=0;t<34;t++){let t=.7+r()*1.05,n=r()*7,i=.8+r()*2.2;e.strokeStyle=`rgba(140,0,3,${.07+r()*.2})`,e.lineWidth=.03+r()*r()*.22,e.beginPath();for(let r=0;r<=1;r+=.05)e.lineTo(Math.cos(n+r*i)*(t+r*.16),Math.sin(n+r*i)*(t+r*.16));e.stroke()}e.fillStyle=`#1b0205`;for(let t=0;t<37;t++)for(let n=-63;n<63;n++){let r=n*.19+t%2*.095,i=2+t*.19,a=Math.abs(r)>1.2?(i-3.35)*.45+(Math.abs(r+.3)-3)*.16:0;a>.1&&(e.beginPath(),e.arc(r,i,Math.min(.052,.012+a*.05),0,7),e.fill())}let a=e.createLinearGradient(0,-5.2,0,-1.9);a.addColorStop(0,`rgba(70,0,6,.8)`),a.addColorStop(.45,`rgba(110,0,4,.34)`),a.addColorStop(1,`rgba(120,0,4,0)`),e.fillStyle=a,e.fillRect(-12,-9,24,9);let o=e.createLinearGradient(0,2.6,0,5.4);o.addColorStop(0,`rgba(90,0,10,0)`),o.addColorStop(1,`rgba(84,0,12,.62)`),e.fillStyle=o,e.fillRect(-12,2,24,13),e.fillStyle=`#120507`;for(let[t,n,r]of[[-14,3,.5],[-20,3.6,.34],[-27,2.95,.42],[-33,3.5,.2],[-39,3.1,.3],[-48,3.6,.3],[-60,3.1,.22],[-72,3.6,.26],[-84,3.3,.3],[-97,3.05,.24],[-108,3.7,.3],[-121,3.5,.5],[-133,4.1,.55],[-150,4.6,.4],[-163,4.4,.3],[176,4.4,.35],[168,4,.12],[6,4.4,.22],[14,3.9,.12],[21,4,.3],[27,3.1,.13],[36,3.4,.2],[153,4.3,.2]])c(e,0,0,i1(t),13,n,r);for(let t=0;t<92;t++){let n=t/92*r1*2+(r()-.5)*.12,i=Math.sin(n)<-.25,a=r()<.3;c(e,0,0,n,13,(i?3.6:4.2)+r()*2.4,a?.16+r()*.3:.025+r()*.07)}e.fillStyle=`#2a0106`;for(let t=0;t<60;t++)c(e,0,0,r()*7,12,6+r()*3,.015+r()*.03);for(let t=0;t<900;t++){let t=r()*7,n=1.2+r()*8;e.fillStyle=r()<.7?`rgba(255,190,190,${.2+r()*.6})`:`#30000599`,e.beginPath(),e.ellipse(Math.cos(t)*n,Math.sin(t)*n,.006+r()*.014,.005+r()*.01,r()*3,0,7),e.fill()}e.lineWidth=.009;for(let t=0;t<90;t++){let t=r()*7,n=1.5+r()*6,i=Math.cos(t)*n,a=Math.sin(t)*n;e.strokeStyle=`rgba(255,200,200,${.15+r()*.5})`,e.beginPath(),e.moveTo(i,a),e.lineTo(i+.04+r()*.16,a+.02+r()*.07),e.stroke()}e.strokeStyle=`#120507`,e.lineWidth=.5,e.beginPath(),e.arc(0,9.86,15,0,7),e.stroke()}var s1={classic:{bg:`#1a0608`,ember:`#ff5a3c`,glow:[1,.42,.08],core:[1,.8,.45]},space:{bg:`#05080f`,ember:`#5ad8ff`,glow:[.05,.6,1],core:[.6,.95,1]},arena:{bg:`#07060c`,ember:`#ffd24a`,glow:[1,.7,.1],core:[1,.95,.7]}};function c1(e,t,n,r){for(let[i,a]of[[9,.05],[5,.09],[2.6,.2],[1.3,.55],[.55,1]])e.globalAlpha=a,e.strokeStyle=i<1?`#fff`:n,e.lineWidth=r*i,t(),e.stroke();e.globalAlpha=1}function l1(e,t,n,r){let i=F(t===`space`?31:47);if(e.scale(n/2880,r/1620),e.translate(480,270),t===`space`){let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0b1424`),t.addColorStop(1,`#03060c`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620),e.fillStyle=`#02040a`,e.beginPath(),e.roundRect(640,-150,640,300,40),e.fill(),e.save(),e.clip();let n=e.createRadialGradient(1050,0,10,1e3,0,420);n.addColorStop(0,`#3a5bb0aa`),n.addColorStop(.5,`#4b1f7a55`),n.addColorStop(1,`#0000`),e.fillStyle=n,e.fillRect(640,-150,640,300),e.fillStyle=`#fff`;for(let t=0;t<260;t++)e.globalAlpha=.2+i()*.8,e.fillRect(640+i()*640,-150+i()*300,i()<.1?3:1.5,i()<.1?3:1.5);e.restore(),e.globalAlpha=1,c1(e,()=>{e.beginPath(),e.roundRect(640,-150,640,300,40)},`#3ad6ff`,3);for(let t of[-1,1]){let n=t<0?600:1320,r=t<0?-480:2400;e.fillStyle=`#0e1726`,e.beginPath(),e.moveTo(n,-270),e.lineTo(r,-270),e.lineTo(r,420),e.lineTo(n,330),e.fill();for(let t=0;t<7;t++){let i=t/7,a=n+(r-n)*i;e.strokeStyle=`#1d2c44`,e.lineWidth=6,e.beginPath(),e.moveTo(a,-270),e.lineTo(a,330+90*i),e.stroke()}c1(e,()=>{e.beginPath(),e.moveTo(n,40),e.lineTo(r,120)},`#3ad6ff`,4),c1(e,()=>{e.beginPath(),e.moveTo(n,250),e.lineTo(r,360)},`#ff8a2a`,3);for(let t=0;t<10;t++){let i=(t+.5)/10,a=n+(r-n)*i;c1(e,()=>{e.beginPath(),e.arc(a,-150+40*i,6,0,7)},t%3?`#3ad6ff`:`#ff8a2a`,3)}}c1(e,()=>{e.beginPath(),e.moveTo(-480,-200),e.lineTo(2400,-200)},`#3ad6ff`,3)}else{let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0d0a18`),t.addColorStop(1,`#040308`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620);for(let[t,n]of[[200,`#ff3b4f`],[700,`#2f8bff`],[1250,`#31d36b`],[1750,`#ffd21f`]]){let r=e.createLinearGradient(t,-270,t,420);r.addColorStop(0,n+`88`),r.addColorStop(1,n+`00`),e.fillStyle=r,e.beginPath(),e.moveTo(t-30,-270),e.lineTo(t+30,-270),e.lineTo(t+360,420),e.lineTo(t-360,420),e.fill(),c1(e,()=>{e.beginPath(),e.arc(t,-250,14,0,7)},n,4)}for(let t=0;t<4;t++)for(let n=0;n<70;n++){let r=-480+n*42+t%2*21+i()*10,a=210+t*52+i()*8,o=1+t*.15;e.fillStyle=`hsl(250 25% ${4+t*2+i()*4}%)`,e.beginPath(),e.arc(r,a,13*o,0,7),e.fill(),e.beginPath(),e.ellipse(r,a+34*o,22*o,22*o,0,r1,0),e.fill(),i()<.06&&(e.fillStyle=[`#ff3b4f`,`#2f8bff`,`#31d36b`,`#ffd21f`][n%4],e.globalAlpha=.8,e.fillRect(r-3,a-40,6,22),e.globalAlpha=1)}c1(e,()=>{e.beginPath(),e.moveTo(-480,180),e.lineTo(2400,180)},`#b06bff`,3)}}function u1(e,t,n,r){let i=F(r===`space`?23:29);e.scale(t/n,t/n),e.translate(n/2,9);let a=t=>()=>{e.beginPath(),e.arc(0,0,t,0,7)};if(r===`space`){let t=e.createRadialGradient(0,0,0,0,0,13);t.addColorStop(0,`#2b3a4c`),t.addColorStop(.35,`#1a2433`),t.addColorStop(1,`#070a10`),e.fillStyle=t,e.fillRect(-12,-9,24,24),e.strokeStyle=`rgba(140,190,230,.09)`,e.lineWidth=.02;for(let t=-12;t<20;t++)for(let n=-10;n<10;n++){let r=n*1.56+(t&1)*.78,i=t*.9;e.beginPath();for(let t=0;t<6;t++)e.lineTo(r+Math.cos(t*r1/3)*.52,i+Math.sin(t*r1/3)*.52);e.closePath(),e.stroke()}for(let t=0;t<400;t++){let t=i()*24-12,n=i()*24-9;e.strokeStyle=`rgba(200,220,255,${i()*.08})`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+i()*.5,n+i()*.1),e.stroke()}for(let t=0;t<24;t++){let n=t/24*r1*2;c1(e,()=>{e.beginPath(),e.moveTo(Math.cos(n)*2.3,Math.sin(n)*2.3),e.lineTo(Math.cos(n)*14,Math.sin(n)*14)},`#1e7bb0`,.012)}c1(e,a(2.1),`#3ad6ff`,.035),c1(e,a(6.1),`#3ad6ff`,.03),c1(e,a(9.2),`#2aa4e0`,.02),e.setLineDash([.9,.35]),c1(e,a(3.4),`#ff8a2a`,.03),e.setLineDash([]);for(let t=0;t<36;t++){let n=t/36*r1*2;c1(e,()=>{e.beginPath(),e.arc(Math.cos(n)*7.6,Math.sin(n)*7.6,.05,0,7)},t%2?`#3ad6ff`:`#ff8a2a`,.02)}let n=e.createRadialGradient(0,0,4,0,0,14);n.addColorStop(0,`#0000`),n.addColorStop(1,`#000a`),e.fillStyle=n,e.fillRect(-12,-9,24,24),c1(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#3ad6ff`,.06)}else{e.fillStyle=`#0a0910`,e.fillRect(-12,-9,24,24);let t=[`#e8172e`,`#1f6dff`,`#18b84f`,`#ffc400`];t.forEach((t,n)=>{let r=n*r1/2,i=e=>r+e*.22;e.beginPath();for(let t=0;t<=16;t+=.25)e.lineTo(Math.cos(i(t))*t,Math.sin(i(t))*t);for(let t=16;t>=0;t-=.25)e.lineTo(Math.cos(i(t)+r1/2)*t,Math.sin(i(t)+r1/2)*t);let a=e.createRadialGradient(0,0,0,0,0,13);a.addColorStop(0,t),a.addColorStop(.45,t+`cc`),a.addColorStop(1,t+`22`),e.fillStyle=a,e.fill()}),e.lineWidth=.06,e.strokeStyle=`#0a0910`;for(let t=0;t<4;t++){e.beginPath();for(let n=0;n<=16;n+=.25){let r=t*r1/2+n*.22;e.lineTo(Math.cos(r)*n,Math.sin(r)*n)}e.stroke()}e.lineWidth=.03;for(let t=0;t<40;t++){let t=i()*7,n=3+i()*8,r=Math.cos(t)*n,a=Math.sin(t)*n;e.save(),e.translate(r,a),e.rotate(i()*7),e.strokeStyle=`rgba(255,255,255,${.05+i()*.08})`,e.beginPath(),e.roundRect(-.35,-.55,.7,1.1,.08),e.stroke(),e.beginPath(),e.ellipse(0,0,.22,.38,.5,0,7),e.stroke(),e.restore()}let n=e.createRadialGradient(0,0,0,0,0,3);n.addColorStop(0,`#ffffff55`),n.addColorStop(1,`#fff0`),e.fillStyle=n,e.fillRect(-4,-4,8,8);let r=e.createRadialGradient(0,0,5,0,0,14);r.addColorStop(0,`#0000`),r.addColorStop(1,`#000c`),e.fillStyle=r,e.fillRect(-12,-9,24,24),c1(e,a(2.4),`#ffffff`,.02),t.forEach((t,n)=>c1(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,-r1/2+(n-.5)*r1/8-r1/16,-r1/2+(n-.5)*r1/8+r1/16)},t,.07)),c1(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#b06bff`,.025)}}function d1(e,t,n,r,i,a){a&&(e.translate(0,i),e.scale(1,-1)),t===`room`?n===`classic`?a1(e,r,i):l1(e,n,r,i):n===`classic`?o1(e,r,24):u1(e,r,24,n)}var f1=Math.PI,p1=ar.degToRad;matchMedia(`(pointer: coarse)`).matches;var m1=2048,h1=m1*9/16,g1=540/Math.tan(p1(17.5)),_1=13.4,e0=p1(43),t0=(e,t,n)=>new s(e,t,n),n0=()=>new mr,r0=t0(0,_1*Math.sin(e0),_1*Math.cos(e0)),i0=new ni(35,16/9,.1,120);i0.position.copy(r0),i0.lookAt(0,0,0),i0.updateMatrixWorld();var q={W:1920,H:1080,cx:960,cy:540,k:1,tall:!1,small:!1};function a0(){let e=innerWidth,t=innerHeight;q.tall=e/t<.9,q.k=q.tall?Math.min(e/1080,t/1620):Math.min(e/1920,t/1080),q.W=e/q.k,q.H=t/q.k,q.small=q.k<.5,q.cx=q.W/2,q.cy=q.tall?q.H/2+Math.min(70,(q.H-1620)*.12):q.H/2}a0();var o0=(e,t,n)=>t0((e-q.cx)/g1*n,-(t-q.cy)/g1*n,-n).applyMatrix4(i0.matrixWorld),s0=(e,t)=>{let n=o0(0,0,0),r=o0(e,t,1).sub(n);return n.addScaledVector(r,-n.y/r.y)},c0=e=>{let t=e.clone().applyMatrix4(i0.matrixWorldInverse);return[q.cx-t.x/t.z*g1,q.cy+t.y/t.z*g1]},l0=i0.quaternion.clone(),u0=n0().setFromAxisAngle(t0(0,1,0),f1),d0=n0().setFromAxisAngle(t0(1,0,0),-f1/2),f0=e=>n0().setFromAxisAngle(t0(0,0,1),e);function p0(e,t){let n=t0(...e).normalize(),r=t0(...t);r.addScaledVector(n,-n.dot(r)).normalize();let i=new un().makeBasis(n,r,n.clone().cross(r));return l0.clone().multiply(n0().setFromRotationMatrix(i)).multiply(u0)}var m0={left:p0([.846,.31,-.433],[.039,.774,.632]),top:p0([1,.001,.017],[-.012,.771,.637]),right:p0([.883,-.291,.369],[-.008,.775,.632])},h0=[],g0=0;function _0(e){let t=e-1,n=q.cx-960,r=q.cy-540,i=(q.W-1920)/2*.5,a=[],o=(e,t,n,r,i)=>({x:e,y:t,h:n,w:i||n*1.25,d:13.6,face:r,plate:[e,t+30],count:[e+Math.min(n*.5,118),t-26],fan:{x:e,y:t-4,dx:-n*.098,dy:-.6,w:n*.245,d:13,dd:.02,fan:.03,q:m0.top}});if(q.tall){let e=q.cx,n=e=>c0(t0(15*Math.sin(e),0,9.86-15*Math.cos(e))),r=e=>{let t=-1.5,r=1.5;for(let i=0;i<26;i++){let i=(t+r)/2;n(i)[0]<e?t=i:r=i}return n(t)[1]},i=Math.min(q.W/2-150,470),s=(t,n,a)=>{let s=e+t*i,c=Math.min(r(s)+n*(a?.55:.16),q.cy-40);return o(s,c,n,t<0?1:-1,Math.max(250,n*1.05))},c=e=>[s(-1,e,1),s(1,e,1)],l=(e,t)=>e.map(e=>s(e,t));a.push(...[()=>l([.02],380),()=>l([-.5,.5],330),()=>[c(300)[0],...l([.02],300),c(300)[1]],()=>[c(270)[0],...l([-.42,.42],270),c(270)[1]],()=>[c(250)[0],...l([-.55,.02,.55],240),c(250)[1]],()=>[c(230)[0],...l([-.66,-.22,.22,.66],210),c(230)[1]]][t-1]?.()||[])}else{let e={x:208+n-i,y:554+r,h:332,w:372,d:13.6,face:1,plate:[208+n-i,200+r],count:[417+n-i,318+r],fan:{x:352+n-i,y:519+r,dx:33.5,dy:-18.2,w:110,d:11.6,dd:.1,fan:0,q:m0.left}},s={x:1690+n+i,y:573+r,h:330,w:405,d:13.6,face:-1,plate:[1700+n+i,222+r],count:[1506+n+i,271+r],fan:{x:1567+n+i,y:531+r,dx:-35.5,dy:-20,w:106,d:11.6,dd:.1,fan:0,q:m0.right}},c={x:1271+n,y:284+r,h:284,w:300,d:15.5,face:-1,plate:[1446+n,116+r],count:[1427+n,174+r],fan:{x:949+n,y:175+r,dx:-47,dy:-1.8,w:82,d:14,dd:.02,fan:.016,q:m0.top}},l=268+r,u=e=>e.map(e=>o(e+n,l,246,e<960?1:-1,300));a.push(...[[c],[e,s],[e,c,s],[e,...u([690,1230]),s],[e,...u([590,960,1330]),s],[e,...u([520,813,1107,1400]),s]][t-1]||[])}return(h0=[q.tall?{x:q.cx-q.W/2+135,y:q.H-500-g0,h:235,w:240,d:13,face:1,plate:[q.cx-q.W/2+135,q.H-528-g0],count:[q.cx-q.W/2+262,q.H-620-g0]}:{x:Math.max(180,190+n-i),y:q.H+14,h:300,w:330,d:12,face:1,plate:[Math.max(180,190+n-i),q.H-32],count:[Math.max(395,405+n-i),q.H-113]},...a]).forEach((e,t)=>{e.angle=t?Math.atan2((e.y-q.cy)*1.5,e.x-q.cx):1.2}),h0}var ev=()=>q.tall?{y:q.H-205,w:196,step:134,max:q.W-262}:q.small?{y:q.H-172,w:178,step:116,max:Math.min(1010,q.W-900)}:{y:q.H-160,w:137,step:86,max:770};function tv(e){let t=new l,n=-106,r=(e,t)=>[Math.cos(p1(t))*e,-Math.sin(p1(t))*e],i=e=>2.34-.16*e,a=t=>.012+.115*t**.75+e,o=(t,r)=>n+130*t-(r?e*26:0);t.moveTo(...r(i(0),n-e*30));for(let e=0;e<=60;e++)t.lineTo(...r(i(e/60)+a(e/60),o(e/60,e===60)));t.lineTo(...r(2.55+e*2.2,25-e*28)),t.lineTo(...r(2.14-e*.5,46+e*62)),t.lineTo(...r(1.84-e*2.2,28-e*28));for(let e=60;e>=0;e--)t.lineTo(...r(i(e/60)-a(e/60),o(e/60,e===60)));return new pr(t)}function nv(e,t,n){let r=new l,i=e/2-n,a=t/2-n;return r.moveTo(-i,-t/2),r.lineTo(i,-t/2),r.absarc(i,-a,n,-f1/2,0),r.lineTo(e/2,a),r.absarc(i,a,n,0,f1/2),r.lineTo(-i,t/2),r.absarc(-i,a,n,f1/2,f1),r.lineTo(-e/2,-a),r.absarc(-i,-a,n,f1,f1*1.5),r}function rv(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=256,a.height=360;let o=a.getContext(`2d`,{willReadFrequently:!0});return o.filter=`blur(${n}px)`,o.beginPath(),o.roundRect((256-e)/2,(360-t)/2,e,t,16),r?(o.fillStyle=r,o.fill()):(o.strokeStyle=i[0],o.lineWidth=17,o.stroke(),o.filter=`blur(2px)`,o.strokeStyle=i[1],o.lineWidth=9,o.stroke()),hr(a)}var iv=null,av=0,ov=new Map;function sv(e,t,n,r){let i=()=>function(e,t,n,r,i){let a=i(n,r).getContext(`2d`,{willReadFrequently:!0});return d1(a,e,t,n,r,!0),a.getImageData(0,0,n,r).data}(e,t,n,r,(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t}));if(iv===null)try{(iv=typeof OffscreenCanvas==`function`&&new Worker(new URL(`/runo-cards/assets/paint.worker-a5-pxrBF.js`,``+import.meta.url),{type:`module`}))&&(iv.onmessage=e=>{ov.get(e.data.id)?.(e.data),ov.delete(e.data.id)},iv.onerror=()=>{iv=!1;for(let e of ov.values())e({});ov.clear()})}catch{iv=!1}return iv?new Promise(i=>{let a=++av;ov.set(a,i),iv.postMessage({id:a,kind:e,theme:t,w:n,h:r})}).then(e=>e.px?new Uint8Array(e.px.buffer||e.px):i()):new Promise(e=>setTimeout(e,0)).then(i)}var cv=()=>new Promise(e=>requestAnimationFrame(e)),lv=e=>document.getElementById(e),uv=(e,t,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),r.innerHTML=n,r},dv={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}};function fv(e,t,{show:n,onCar:r}){document.body.classList.add(`vibe`,`v-`+t.name),n&&document.body.classList.add(`v-film`);for(let[e,n]of Object.entries(t.vars||{}))document.body.style.setProperty(`--v-`+e,n);let i=uv(`div`,`v-shade`);e.prepend(i);let a=uv(`section`,`v-main chrome`),o=uv(`div`,`v-go`),s=uv(`p`,`v-line`),c=uv(`div`,`v-kick`),l=lv(`play`),u=lv(`rules-switch`),d=e.querySelector(`.content`),f=e.querySelector(`.room-bar`),p=lv(`modes`),m=lv(`mode-facts`);l.innerHTML=`<svg viewBox="0 0 24 24"><path d="M6 3.6v16.8a1 1 0 0 0 1.500.86l14-8.400a1 1 0 0 0 0-1.720l-14-8.400A1 1 0 0 0 6 3.600z"/></svg><b>${t.start||`এখনই খেলো`}</b>`,u.classList.remove(`chrome`),f.classList.remove(`chrome`),p.classList.remove(`chrome`),lv(`title`).classList.add(`v-title`),c.append(lv(`chip`)),a.append(c,lv(`title`),s,o),o.append(l,f,u),d.remove(),e.append(a);let h=uv(`section`,`v-foot chrome`),g=uv(`div`,`v-row`),_=uv(`div`,`v-side`),v=uv(`div`,`v-keys`,(t.keys||[[`Enter`,`শুরু`],[`← →`,`বদলাও`]]).map(([e,t])=>`<span><kbd>${e}</kbd>${t}</span>`).join(``));g.append(p,_),h.append(g,v),_.append(m),e.append(h);let y=null,b=null;if(t.garage){let{key:e,list:i,bars:a,title:o}=t.garage,s=Object.keys(i);b=s.includes(dv.get(e))?dv.get(e):s[0],(y=uv(`div`,`v-garage`)).setAttribute(`role`,`radiogroup`),y.setAttribute(`aria-label`,o);let c=uv(`div`,`v-info`,`<div><b></b><i></i><small></small></div><dl>${a.map(e=>`<dt>${e}</dt><dd><i></i></dd>`).join(``)}</dl>`),l=uv(`div`,`v-bay`);s.forEach((e,t)=>{let r=uv(`button`,`v-car`,`<img alt="" src="${n?.pics[t]||``}"><span>${i[e].name}</span>`);r.type=`button`,r.dataset.car=e,r.setAttribute(`role`,`radio`),r.onclick=()=>d(e),l.append(r)}),y.append(c,l),_.append(y);let u=()=>{let e=i[b];c.querySelector(`b`).textContent=e.name,c.querySelector(`i`).textContent=e.word,c.querySelector(`small`).textContent=e.line,c.querySelectorAll(`dd i`).forEach((t,n)=>t.style.setProperty(`--v`,(e.stats[n]-60)/40));for(let e of l.children){let t=e.dataset.car===b;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)}},d=t=>{t!==b&&(b=t,dv.set(e,t),u(),c.classList.remove(`new`),c.offsetWidth,c.classList.add(`new`),r?.(t))};u(),y.step=e=>d(s[(s.indexOf(b)+e+s.length)%s.length])}let x=n||matchMedia(`(prefers-reduced-motion:reduce)`).matches?null:t.motif?.(),S=lv(`title`),C=()=>{S.style.removeProperty(`font-size`);let e=S.scrollWidth,t=innerWidth<innerHeight?S.clientWidth:innerWidth*.56;e>t&&t>60&&S.style.setProperty(`font-size`,Math.floor(parseFloat(getComputedStyle(S).fontSize)*t/e*.985*10)/10+`px`,`important`)};addEventListener(`resize`,C),document.fonts?.addEventListener?.(`loadingdone`,C),document.fonts?.ready.then(C);let w=0,T=-1;return{render(e){document.body.style.setProperty(`--v-a`,e.look.light[0]),document.body.style.setProperty(`--v-b`,e.look.light[1]),s.textContent=e.look.line||(n?e.look.chip:``)||t.line||``,n&&(lv(`chip`).textContent=e.news||`${e.look.en||e.label} · ${n.info(e.n).name}`),y&&(y.hidden=t.garage.only&&!t.garage.only.includes(+e.n)),_.classList.toggle(`alone`,!y||y.hidden);let r=lv(`title`).textContent;lv(`title`).style.setProperty(`--n`,Math.max(4,r.length)),lv(`title`).dataset.t=r,C();for(let e of p.children){let t=uv(`b`);t.textContent=e.firstChild.data,e.firstChild.replaceWith(t)}requestAnimationFrame(()=>{let e=p.querySelector(`.active`);e&&p.scrollWidth>p.clientWidth+4&&p.scrollTo({left:e.offsetLeft-p.clientWidth/2+e.offsetWidth/2,behavior:`smooth`})})},draw(e,t,r,a,o){if(o.veil!==T&&i.style.setProperty(`--veil`,(T=o.veil).toFixed(3)),n?.move(o.x*.7,-o.y*.5,1.05+o.expansion*.12),!x||(w+=a)<24)return;let s=Math.min(60,w)/1e3;w=0,e.clearRect(0,0,t,r),o.expansion<1&&(e.globalAlpha=(1-o.expansion)*.5,x(e,t,r,s,o),e.globalAlpha=1)},key(e){return y&&!y.hidden&&(e.key===`ArrowUp`||e.key===`ArrowDown`)?(y.step(e.key===`ArrowDown`?1:-1),!0):!1},load(t){e.style.setProperty(`--p`,t)}}}var pv=e=>document.getElementById(e),mv=Math.PI,hv=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,gv=e=>new Promise(t=>setTimeout(t,e)),_v=matchMedia(`(prefers-reduced-motion:reduce)`).matches,ey=(e,t)=>new Promise(n=>{_v&&(t=1);let r=performance.now(),i=a=>{let o=Math.min(1,Math.max(0,(a-r)/t));e(hv(o)),o<1?requestAnimationFrame(i):n()};requestAnimationFrame(i)}),ty=(e,t)=>{e.classList.remove(t),e.offsetWidth,e.classList.add(t)},ny={willReadFrequently:!0},ry={bridge:[`BRIDGE`,`#c4142f`,`#5b17cf`,`bridge`],callbreak:[`BREAK`,`#1559c9`,`#d11f2a`,`break`],29:[`TWENTY9`,`#13964f`,`#b98a0c`,`29`],28:[`TWENTY8`,`#0c8f8a`,`#e3a808`,`28`],hazari:[`HAZARI`,`#e0561a`,`#b0123f`,`1000`],ninecards:[`NINE`,`#0f86b8`,`#c21f6e`,`9 cards`],teenpatti:[`PATTI`,`#b0123f`,`#e3a808`,`teen patti`],325:[`3·2·5`,`#1a8f3c`,`#1559c9`,`3-2-5`],78:[`7·8`,`#d11f2a`,`#1a8f3c`,`7-8`],rummy:[`RUMMY`,`#5b17cf`,`#13964f`,`rummy`],bluff:[`BLUFF`,`#e0561a`,`#1559c9`,`bluff`],marriage:[`MARRIAGE`,`#c21f6e`,`#0c8f8a`,`marriage`],judgement:[`JUDGE`,`#b98a0c`,`#5b17cf`,`judgement`],mendikot:[`MENDIKOT`,`#13964f`,`#c4142f`,`mendikot`],donkey:[`DONKEY`,`#0f86b8`,`#e0561a`,`donkey`]},iy={},ay={normal:{}},oy={};for(let e of tc){let[t,n,r,i]=ry[e.id]||[e.en.toUpperCase(),`#c4142f`,`#5b17cf`,e.en.toLowerCase()];iy[e.id]={label:e.name,sub:e.short,seats:Array.from({length:Math.min(6,e.def)-1},(e,t)=>t+1)},ay.normal[e.id]={title:t,chip:e.short,light:[n,r],extra:e.rules[1]||e.rules[0]},oy[e.id]={name:e.name,cards:e.cards,last:e.rules.at(-1),word:i}}var sy=[`normal`],cy=tc.map(e=>e.id),ly=cy[0],uy;function dy(){let e=document.createElement(`canvas`);e.width=e.height=160;let t=e.getContext(`2d`,ny),n=F(4),r=t.createImageData(160,160);for(let e=0;e<r.data.length;e+=4){let t=n()-.5;r.data[e]=r.data[e+1]=r.data[e+2]=t>0?255:0,r.data[e+3]=Math.abs(t)*(t>0?17:60)}return t.putImageData(r,0,0),e}function fy([e,t]){let n=document.createElement(`canvas`);n.width=1200,n.height=675;let r=n.getContext(`2d`,ny);r.fillStyle=`#070607`,r.fillRect(0,0,1200,675);let i=(e,t,n,i,a,o,s)=>{r.save(),r.translate(e,t),r.rotate(a),r.scale(n,i);let c=r.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,o),c.addColorStop(.45,o+`66`),c.addColorStop(1,o+`00`),r.globalAlpha=s,r.fillStyle=c,r.fillRect(-1,-1,2,2),r.restore()};return i(60,90,640,330,.5,e,.8),i(1160,520,640,330,.5,t,.75),i(600,300,430,330,0,e,.3),i(120,60,330,150,.5,`#ffffff`,.1),i(1130,560,330,150,.5,`#ffffff`,.09),r.fillStyle=r.createPattern(uy??=dy(),`repeat`),r.fillRect(0,0,1200,675),n}var py={name:`cards`,start:`তাস বাঁটো`,line:``,vars:{hot:`#f2c14b`,ink:`#1a1000`,track:`0`},keys:[[`Enter`,`শুরু`],[`← →`,`খেলা`],[`Esc`,`মেনু`]]},my=()=>cn(()=>import(`./firebase-Dk1Q7jf3.js`),[]),hy=async e=>(await my()).fbLogin(e),gy=async e=>(await my()).fbSignup(e),_y=async e=>(await my()).fbSaveProfile(e),e2=async()=>(await my()).fbLogout(),t2=e=>document.getElementById(e),n2=Math.PI,r2=e=>new Promise(t=>setTimeout(t,e)),i2=matchMedia(`(prefers-reduced-motion:reduce)`).matches,a2=e=>[...new Intl.Segmenter(`bn`,{granularity:`grapheme`}).segment(e)].map(e=>e.segment);function o2(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=F(12);t.lineCap=`round`,t.strokeStyle=`#fff`,t.fillStyle=`#fff`,t.beginPath(),t.arc(256,256,196,0,7),t.fill();for(let e=0;e<150;e++){let e=186+n()*48,r=n()*7,i=.25+n()*1.1;t.globalAlpha=e>206?.35+n()*.5:1,t.lineWidth=.8+n()*5,t.beginPath(),t.arc(256+n()*6,256+n()*6,e,r,r+i),t.stroke()}return e}function s2(e){let t=document.createElement(`canvas`);t.width=1024,t.height=200;let n=t.getContext(`2d`),r=F(e);n.strokeStyle=`#fff`,n.lineCap=`round`;for(let e=0;e<170;e++){let e=26+r()*148,t=r()*170,i=1024-r()*260;n.globalAlpha=.35+r()*.65,n.lineWidth=1+r()*9,n.beginPath(),n.moveTo(t,e),n.bezierCurveTo(340,e-14,680,e+14,i,e+r()*8),n.stroke()}return t}function c2(e){let t=document.createElement(`canvas`);t.width=768,t.height=300;let n=t.getContext(`2d`),r=F(e);for(let e=0;e<34;e++){let e=r(),t=90+e*588,i=34+r()*52,a=236-Math.sin(e*n2)*120*r()-20,o=n.createRadialGradient(t-i*.3,a-i*.4,i*.1,t,a,i);o.addColorStop(0,`#ffffff`),o.addColorStop(.72,`#ffffff`),o.addColorStop(1,`#fff3e6`),n.fillStyle=o,n.beginPath(),n.arc(t,a,i,0,7),n.fill()}n.globalCompositeOperation=`destination-in`;let i=n.createLinearGradient(0,120,0,285);return i.addColorStop(0,`#000`),i.addColorStop(.35,`#000`),i.addColorStop(1,`#0000`),n.fillStyle=i,n.fillRect(0,0,768,300),t}function l2(e){let t=new gr,n=new ni(32,1,.1,60);n.position.z=12;let i=e=>new j().setStyle(e,rt),a={a:{value:i(`#ff9a2e`)},b:{value:i(`#ee5a10`)},c:{value:i(`#ffe3bd`)}},o={a:i(`#ff9a2e`),b:i(`#ee5a10`),c:i(`#ffe3bd`)},c={value:0},l=new ur(new _r(2,2),new ae({depthTest:!1,depthWrite:!1,uniforms:{...a,t:c,o:{value:new ii},asp:{value:1}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 v; uniform vec3 a,b,c; uniform float t,asp; uniform vec2 o;
      void main(){ vec2 p=(v-o)*vec2(asp,1.); float r=length(p), g=atan(p.y,p.x);
        float ray=smoothstep(-.12,.12,sin(g*14.+t*.22)); vec3 k=mix(c,vec3(1.),.35*(1.-smoothstep(0.,2.2,r)));
        k=mix(k,mix(c,a,.42),ray*smoothstep(.35,1.3,r)*.55); k=mix(k,a,smoothstep(1.1,3.2,r+v.y*-.35)*.55);
        vec2 h=fract(gl_FragCoord.xy/14.)-.5; k=mix(k,b,(1.-smoothstep(.1,.16,length(h)*(1.6-min(1.,r*.45))))*.16*smoothstep(.9,2.4,r)); gl_FragColor=vec4(k,1.); }`}));l.frustumCulled=!1,l.renderOrder=-50,t.add(l);let u=(e,n,i,a,o,s,c=1)=>{let l=new r(e),u=new ur(new _r(i,a),new ae({transparent:!0,depthWrite:!1,uniforms:{map:{value:l},k:n,al:{value:c}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D map; uniform vec3 k; uniform float al; void main(){ vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*k,c.a*al); }`}));return u.position.z=o,u.renderOrder=s,t.add(u),u},d={value:new s(1,1,1)},f=u(o2(),a.a,6.1,6.1,-2.4,-30),p=u(s2(5),a.b,11,1.7,-3,-31,.85),m=u(s2(9),a.a,13,2.2,-3.4,-32,.8),h=[[3,-1.6,5.6,2.2,-26],[7,-.4,4.4,1.7,-24],[11,1.5,5.4,2.1,30]].map(([e,t,n,r,i],a)=>{let o=u(c2(e),d,n,r,t,i,a===2?.92:.8);return o.drift=[.1,-.07,.05][a],o}),g={},_=null,v=0,y=e=>{if(_?.id===e)return;let n=_;_=g[e]??=(()=>{let n=dn(e,8,lr[e].face<0?e+`-m`:e);return t.add(n.m),n})();for(let e of Object.values(g))e.m.visible=e===_;_.calm(),_.born=0,n&&_.act(`joy`,.8);let r=lr[e].theme;o.a.setStyle(r[0],rt),o.b.setStyle(r[1],rt),o.c.setStyle(r[2],rt)},b=gt.map(([n,r])=>{let i=e.card(n,r);return t.add(i),i}),x=[],S={x:0,y:0,mx:0,my:0},C=0,w=0,T=!1,E=0,D=0,O=1;addEventListener(`pointermove`,e=>{S.mx=e.clientX/innerWidth*2-1,S.my=e.clientY/innerHeight*2-1});let k=et;return{scene:t,camera:n,update:function(e,r){let i=innerWidth,s=innerHeight;n.aspect=i/s;let u=Math.tan(n2*16/180)*12,d=u*n.aspect;T=i/s<.95,n.updateProjectionMatrix(),E=T?0:-d*.46,D=T?u*.63:-u*.04,O=T?Math.min(d*1.02,u*.6)/3.05:Math.min(u*1.75,d*.98)/6.1,S.x+=(S.mx-S.x)*e*3,S.y+=(S.my-S.y)*e*3,i2&&(S.x=S.y=0),n.position.x=S.x*.55,n.position.y=-S.y*.3,n.lookAt(0,0,0),c.value=i2?0:r,l.material.uniforms.asp.value=n.aspect,l.material.uniforms.o.value.set(E/d,D/u);let g=1-Math.exp(-e*4);for(let e in o)a[e].value.lerp(o[e],g);if(f.position.x=E,f.position.y=D+.25*O,f.scale.setScalar(O*(1+Math.sin(r*.8)*.012+v*.1)),f.rotation.z=r*.05,p.position.set(E+2.4*O,D-2.2*O,-3),p.rotation.z=.34,m.position.set(d*.72,u*.72,-3.4),m.rotation.z=.62+Math.sin(r*.3)*.02,h.forEach((e,t)=>{let n=d+4;e.position.x=(r*e.drift+[.2,.9,.55][t]*n*2)%(n*2)-n,e.position.y=[-u*.62,-u*.8,-u*.98][t]-(T?-u*1.02:0)+Math.sin(r*.5+t)*.05,e.visible=!(T&&t===2)}),_){_.born=Math.min(1,_.born+e*1.7);let[t,n,i,a]=_.C.box,[o,s]=_.C.size,c=Math.min(5.1/(a-n),5.6/(i-t))*O,l=1-(1-_.born)**3,u=_.C.face===1?1:-1;_.amp=.012*O/c*.8,_.scale(c*(.86+.14*l),1),_.u.fade.value=l,_.m.position.set(E-u*((t+i)/2-o/2)*c,D-2.75*O+(a-s/2)*c-(1-l)*1.4*O-(T?0:.1),0),_.update(e,r)}v=Math.max(0,v-e),w=Math.max(0,w-e*1.4),C+=e*(i2?0:.34+w*3.4),b.forEach((e,t)=>{let n=C+t/b.length*n2*2,i=3.05*O,a=Math.sin(n)*2.3*O;e.position.set(E+Math.cos(n)*i,D+.1*O+Math.sin(n)*-.85*O+Math.sin(r*1.2+t*2)*.08,a),e.scale.setScalar(.62*O),e.rotation.set(.12+Math.sin(r*.9+t)*.16,-n+n2/2+Math.sin(r*.7+t*1.7)*.4,.16*Math.sin(t*2.4)),e.traverse(e=>{e.renderOrder=a>0?10+a:-10+a})});for(let n of[...x]){n.t+=e/.9;let r=n.t;r>=1?(t.remove(n.g),x.splice(x.indexOf(n),1)):(n.g.position.set(n.x0+(E-n.x0)*r,n.y0+(D+.4-n.y0)*r+Math.sin(r*n2)*1.5,1.6-r*1.2),n.g.rotation.set(r*5,r*8,n.r+r*3),n.g.scale.setScalar(.4*O*(1-r*.55)))}},show:y,get cat(){return _},rush(e){w=Math.max(w,e)},cheer(){v=1.2,w=1.6,_.act(`joy`,2.4)},toss(){if(i2||x.length>7)return;let n=Math.tan(n2*16/180)*12,r=n*innerWidth/innerHeight,i=e.card(...k[Math.floor(Math.random()*k.length)]);i.traverse(e=>{e.renderOrder=40}),t.add(i),x.push({g:i,t:0,r:Math.random()*6,x0:T?(Math.random()-.5)*r:r*(.08+Math.random()*.25),y0:T?-n*.1:(Math.random()-.6)*n*.9})}}}var u2=[`kkkkkkk krrrrrk krwwwrk krwrwrk krwwwrk krrrrrk kkkkkkk`,`...kk.. ..kyk.. .kyyk.. kyyyykk .kkyyyk ..kyyk. ..kkk..`,`.kkkkk. kbbbbbk kbwbbbk kbbwbbk kbbbwbk kbbbbbk .kkkkk.`,`...k... ..kyk.. kkkykkk kyyyyyk .kyyyk. kyykyyk kkk.kkk`,`kkkkkkk kggkggk kgggggk kkgwgkk kgggggk kggkggk kkkkkkk`],d2={k:`#1d1512`,r:`#d3202f`,y:`#f2c512`,b:`#1683c8`,g:`#23a04a`,w:`#ffffff`},f2=e=>`<svg viewBox="0 0 7 7" shape-rendering="crispEdges">${e.split(` `).map((e,t)=>[...e].map((e,n)=>d2[e]?`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${d2[e]}"/>`:``).join(``)).join(``)}</svg>`,p2=0;async function m2(e,t){let n=++p2,r=a2(t);if(e.setAttribute(`aria-label`,t),i2){e.textContent=t;return}let i=u2.map((e,t)=>{let n=document.createElement(`i`);return n.innerHTML=f2(e),n.style.animationDelay=t*60+`ms`,n});e.replaceChildren(...i),await r2(560);for(let t=0;t<r.length;t++){if(n!==p2)return;let a=Object.assign(document.createElement(`span`),{textContent:r[t]});r[t]===` `&&(a.innerHTML=`&nbsp;`);let o=i.filter(e=>e.isConnected&&!e.classList.contains(`eaten`));e.insertBefore(a,o[0]||null),o.length>Math.ceil(u2.length*(r.length-1-t)/r.length)&&(o[0].classList.add(`eaten`),setTimeout(()=>o[0].remove(),260)),await r2(Math.max(45,95-r.length*2))}}var h2=new WeakMap;function g2(e,t){if(clearTimeout(h2.get(e)),i2){e.placeholder=t[0];return}let n=0,r=0,i=!1,a=()=>{let o=a2(t[n]);r+=i?-1:1,e.placeholder=o.slice(0,r).join(``)+(r<o.length?`|`:``);let s=i?34:85;r===o.length&&(i=!0,s=1700),r<=0&&(i=!1,n=(n+1)%t.length,s=350),h2.set(e,setTimeout(a,s))};a()}var _2=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(_2||{}),e4=[0,1],t4=[1,0],n4=[2,3],r4=[3,2],i4={L:e4,M:t4,Q:n4,H:r4},a4=/^\d*$/,o4=/^[A-Z0-9 $%*+./:-]*$/,s4=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,c4=1,l4=40,u4=3,d4=3,f4=40,p4=10,m4=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],h4=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],g4=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<c4||e>l4)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,_2.Timing),this.setFunctionModule(e,6,e%2==0,_2.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,e3(r,e));this.setFunctionModule(8,7,e3(r,6)),this.setFunctionModule(8,8,e3(r,7)),this.setFunctionModule(7,8,e3(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,e3(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,e3(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,e3(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=e3(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,_2.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,_2.Alignment)}setFunctionModule(e,t,n,r=_2.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==m3(t,n))throw RangeError(`Invalid argument`);let r=h4[n[0]][t],i=m4[n[0]][t],a=Math.floor(p3(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=h3(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=g3(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(p3(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=e3(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=u4:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*f4),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*f4}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=u4:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*f4),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*f4}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=d4)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*p4}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function _4(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function e3(e,t){return!!(e>>>t&1)}var t3=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},n3=[1,10,12,14],r3=[2,9,11,13],i3=[4,8,16,16];function a3(e,t){return e[Math.floor((t+7)/17)+1]}function o3(e){let t=[];for(let n of e)_4(n,8,t);return new t3(i3,e.length,t)}function s3(e){if(!l3(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);_4(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new t3(n3,e.length,t)}function c3(e){if(!u3(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=s4.indexOf(e.charAt(n))*45;r+=s4.indexOf(e.charAt(n+1)),_4(r,11,t)}return n<e.length&&_4(s4.indexOf(e.charAt(n)),6,t),new t3(r3,e.length,t)}function l3(e){return a4.test(e)}function u3(e){return o4.test(e)}function d3(e,t){let n=0;for(let r of e){let e=a3(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function f3(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function p3(e){if(e<c4||e>l4)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function m3(e,t){return Math.floor(p3(e)/8)-m4[t[0]][e]*h4[t[0]][e]}function h3(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=_3(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=_3(n,2)}return t}function g3(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=_3(t,e))}return n}function _3(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function e6(e,t,n=1,r=40,i=-1,a=!0){if(!(c4<=n&&n<=r&&r<=l4)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=m3(o,t)*8,i=d3(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[t4,n4,r4])a&&s<=m3(o,e)*8&&(t=e);let c=[];for(let t of e){_4(t.mode[0],4,c),_4(t.numChars,a3(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=m3(o,t)*8;_4(0,Math.min(4,l-c.length),c),_4(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)_4(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new g4(o,t,u,i)}function t6(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:l3(e)?[s3(e)]:u3(e)?[c3(e)]:[o3(f3(e))]:Array.isArray(e)?[o3(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=e6(c,i4[n],i,a,o,r),u=n6({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function n6(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=_2.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function r6(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function i6(e,t={}){let n=t6(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${r6(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${r6(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}var a6=e=>document.getElementById(e),o6=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),J=(e,t,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n.filter(e=>e!=null)),r},s6=(e,t,n)=>{let r=J(`button`,e,t);return r.type=`button`,r.onclick=n,r},c6=e=>{let t=J(`i`,`face`);return t.style.backgroundImage=`url(${hn(e)})`,t.dataset.c=e,t},l6=e({boom:()=>db,card:()=>ib,cry:()=>r8,gameOpen:()=>t8,hit:()=>lb,laugh:()=>n8,loadDone:()=>gb,loadTick:()=>hb,lose:()=>mb,mute:()=>g6,no:()=>sb,play:()=>ab,portalOpen:()=>_b,shuffle:()=>ob,special:()=>cb,tick:()=>rb,uiReveal:()=>e8,unlock:()=>h6,uno:()=>fb,volume:()=>_6,whoosh:()=>ub,win:()=>pb}),u6,d6,f6,p6=!1,m6=.5;function h6(){if(!u6){u6=new AudioContext,d6=u6.createGain(),d6.gain.value=p6?0:m6,d6.connect(u6.destination),f6=u6.createBuffer(1,u6.sampleRate,u6.sampleRate);let e=f6.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}u6.state===`suspended`&&u6.resume()}function g6(e){p6=e,d6&&(d6.gain.value=e?0:m6)}function _6(e){m6=Math.max(0,Math.min(1,e))*.8,d6&&(d6.gain.value=p6?0:m6)}function eb(e,t,n){let r=u6.createGain(),i=u6.currentTime+t;return r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(.001,i+n),r.connect(d6),[r,i]}function tb(e,t,n,r=0,i=.8){if(!u6)return;let[a,o]=eb(e,r,t),s=u6.createBufferSource(),c=u6.createBiquadFilter();s.buffer=f6,c.type=`bandpass`,c.frequency.value=n,c.Q.value=i,s.connect(c).connect(a),s.start(o,Math.random()*.5,t)}function nb(e,t,n,r,i=0,a=`triangle`){if(!u6)return;let[o,s]=eb(n,i,r),c=u6.createOscillator();c.type=a,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+r),c.connect(o),c.start(s),c.stop(s+r)}var rb=()=>tb(.12,.03,3800),ib=()=>tb(.28,.08,2200+Math.random()*900),ab=()=>{tb(.5,.1,1500),nb(190,80,.4,.1,.02,`sine`)},ob=()=>{for(let e=0;e<9;e++)tb(.2,.05,2600,e*.035)},sb=()=>{nb(170,140,.2,.12,0,`square`)},cb=()=>{nb(330,660,.25,.16),nb(500,990,.2,.2,.08)},lb=e=>{nb(260,45,.7,.4,0,`sine`),tb(.4,.25,500),nb(200+e*12,90,.14,.3,0,`sawtooth`)},ub=()=>{for(let e=0;e<12;e++)tb(.05+e*.035,.16,400+e*260,e*.075,.6);nb(60,240,.3,1,0,`sine`)},db=()=>{nb(130,28,1,.9,0,`sine`),tb(.7,.6,260)},fb=()=>{[523,659,988].forEach((e,t)=>nb(e,e,.3,.2,t*.08))},pb=()=>{[523,659,784,1047,1319].forEach((e,t)=>nb(e,e,.3,.35,t*.11))},mb=()=>{[392,330,262].forEach((e,t)=>nb(e,e*.97,.25,.35,t*.16))},hb=e=>{if(!u6||u6.state!==`running`)return;let t=290+e*600;nb(t,t*1.09,.14+e*.12,.065,0,`triangle`),nb(t*2,t*2.08,.05+e*.05,.04,.005,`sine`),tb(.09+e*.06,.025,2400+e*2200,0,1.3)},gb=()=>{u6&&u6.state===`running`&&([523,659,784,988,1175].forEach((e,t)=>nb(e,e*1.015,.24,.42,t*.05,`triangle`)),nb(131,262,.22,.45,0,`sine`),tb(.28,.45,1400,.02,.65))},_b=()=>{if(u6&&u6.state===`running`){nb(150,420,.24,.55,0,`sine`),nb(330,660,.14,.45,.08,`triangle`);for(let e=0;e<6;e++)tb(.06+e*.035,.14,650+e*320,e*.06,.75)}},e8=()=>{u6&&u6.state===`running`&&([587,784,988,1175].forEach((e,t)=>nb(e,e*1.02,.11,.2,t*.065,`sine`)),tb(.09,.12,3400,.04,1.1))},t8=()=>{u6&&u6.state===`running`&&(db(),[262,392,523,659,784].forEach((e,t)=>nb(e,e*1.01,.2,.42,.06+t*.045,`triangle`)))},n8=(e=1)=>{for(let t=0;t<6;t++){let n=(430-t*22+t%2*30)*e;tb(.13,.05,1900,t*.13),nb(n*1.25,n*.8,.16,.1,t*.13+.02,`sawtooth`)}},r8=(e=1)=>{for(let t=0;t<3;t++){let n=t*.42;nb(520*e,330*e,.16,.34,n),nb(790*e,500*e,.06,.3,n+.02,`sine`),tb(.06,.12,3200,n+.3)}},i8=[{urls:[`stun:stun.cloudflare.com:3478`,`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`]}],a8=`runo-voice`,o8={mic:`<path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/>`,micOff:`<path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M18 11a6 6 0 0 1-.6 2.6M12 17v3.5M4 4l16 16"/>`,spk:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`,spkOff:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 10 4.5 4.5M20.5 10 16 14.5"/>`,minus:`<path d="M6 12h12"/>`,plus:`<path d="M6 12h12M12 6v12"/>`,more:`<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>`},s8=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,c8=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),l8=e=>c8(Math.round(e).toLocaleString(`en-US`)),u8=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,d8=u8(`<path d="M14.5 5 7.5 12l7 7"/>`),f8=u8(`<path d="m9.5 5 7 7-7 7"/>`);or(),document.body.classList.add(`booted`,`menu-on`);var Y=e=>document.getElementById(e),p8=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),m8=`runo-cards`,X={game:`bridge`,len:{},speed:1,sound:!0,theme:`arena`,name:`তুমি`,char:`shark`,bots:{},pic:null};try{Object.assign(X,JSON.parse(localStorage.getItem(m8))||{})}catch{}lr[X.char]||(X.char=`shark`),ic.includes(X.game)||(X.game=ic[0]),X.len&&typeof X.len==`object`||(X.len={});var h8=e=>{let t=rc(e),n=+X.len[e];return t.modes.includes(n)?n:t.mode},g8=new Set([`callbreak`,`28`,`ninecards`,`78`,`bluff`,`marriage`,`mendikot`]),_8=e=>g8.has(e)?`strict`:`normal`,ex=new Set([`donkey`,`rummy`,`marriage`,`bluff`]),tx=null;function nx(e=tx||X.game){tx=e;let t=rc(e);Y(`r-title`).textContent=`${t.name}-এর নিয়ম`,Y(`r-games`).querySelectorAll(`button`).forEach(t=>{let n=t.dataset.r===e;t.classList.toggle(`on`,n),t.setAttribute(`aria-selected`,n),n&&Y(`d-rules`).open&&t.scrollIntoView({block:`nearest`,inline:`center`})});let n=(e,t)=>{let n=document.createElement(`li`);return n.append(Object.assign(document.createElement(`b`),{textContent:e+`: `}),t),n};Y(`r-list`).replaceChildren(...t.rules.map(([e,t])=>n(e,t)),n(`সময়`,`নিজের পালায় সময় শেষ হলে অটো চাল পড়ে যাবে। অনলাইন রুমে খালি আসনে বট খেলে।`),n(`কন্ট্রোল`,`তাস চাপো বা টেনে ওপরে তোলো। কয়েকটা তাস বাছার খেলায় চাপলে তাস ওঠে, আবার চাপলে নামে, তারপর নিচের বোতাম।`))}Y(`r-games`).replaceChildren(...tc.map(e=>{let t=Object.assign(document.createElement(`button`),{type:`button`,textContent:e.name,onclick:()=>nx(e.id)});return t.dataset.r=e.id,t.setAttribute(`role`,`tab`),t}));var rx=()=>{try{localStorage.setItem(m8,JSON.stringify(X))}catch{ax(`ব্রাউজারে জায়গা কম, সেটিংস সেভ হয়নি`)}},ix,ax=(e,t=3200)=>{let n=Y(`note`);n.textContent=e,n.classList.add(`on`),clearTimeout(ix),ix=setTimeout(()=>n.classList.remove(`on`),t)},Z,ox=rc(X.game),sx=4,Q,cx=0,lx=-1,ux=0,dx=null,fx=!0,px,mx=null,hx=null,gx={},_x=new Set,e5=[],$=null,t5=e=>(e-cx+sx)%sx,n5=e=>Y(`seats`).children[t5(e)],r5=e=>e===cx?$?e5[e].name:X.name:e5[e]?.name||``,i5=e=>new Promise(t=>setTimeout(t,e/($?$.queue.length>1?2.5:1:X.speed))),a5=e=>X.bots[e]||lr[e].name,o5=e=>[{name:X.name,char:X.char},...lt.filter(e=>e!==X.char).slice(0,e-1).map(e=>({name:a5(e),char:e,bot:!0}))],s5=()=>$?Z:uc(function(e,t){let n=rc(e.kind),{rnd:r,...i}=e;return hi(i,t,n.hide?(e,t,r)=>n.hide(e,t,r):void 0)}(Z,cx));function c5(e){let t=Array.isArray(e.hands[cx])?e.hands[cx].slice():[],n=hx?.ui?.order;if(n?.length){let e=new Map(n.map((e,t)=>[e,t]));t.sort((t,n)=>(e.get(t.id)??99)-(e.get(n.id)??99))}return t}function l5(){let e=hx.v,t=[],n=ox.table(e);for(let n=0;n<sx;n++)t[t5(n)]=n===cx?hx.hand:$?e.hands[n]:Z.hands[n];return{hands:t,trick:(n.trick||[]).map(e=>({s:t5(e.p),card:e.card})),pile:n.pile||[],open:n.cut||null,sweep:mx}}function u5(e,t=2e3){Y(`toast`).innerHTML=``,Y(`toast`).append(Object.assign(document.createElement(`span`),{textContent:e})),Y(`toast`).classList.add(`on`),clearTimeout(px),px=setTimeout(()=>Y(`toast`).classList.remove(`on`),t)}function d5(e,t=`#fff`){let n=Y(`burst`);n.textContent=e,n.style.color=t,n.style.fontSize=e.length>9?q.tall?`104px`:`120px`:``,n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`)}function f5(e,t=!1){let n=[...e].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!==`fe0f`).join(`-`),r=Object.assign(document.createElement(`img`),{className:`emo-img`,alt:e,draggable:!1,decoding:`async`,src:t?`https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/${n}.png`:`https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${n}.png`});return r.onerror=()=>r.replaceWith(document.createTextNode(e)),r}function p5(e,t,n=``){let r=n5(e);if(!r)return;let i=r.querySelector(`.say`);n===`emo`?i.replaceChildren(f5(t,!0)):i.textContent=t,i.className=`say `+n,i.offsetWidth,i.classList.add(`go`)}Y(`seats`).append(...Array.from({length:7},(e,t)=>{let n=document.createElement(`div`);return n.className=`seat`,n.innerHTML=`${t?``:`<img alt="" hidden><video muted playsinline autoplay hidden></video>`}<div class="plate"><b></b><small>চাল দিচ্ছে</small><u></u></div><i class="count wide"></i><div class="say"></div>`,n}));function m5(){let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,q[t]);e.setProperty(`--raise`,Q.raised+`px`),document.body.classList.toggle(`tall`,q.tall),document.body.classList.toggle(`small`,q.small),[...Y(`seats`).children].forEach((e,t)=>{let n=Q.slots[t];if(e.hidden=!n||!Z||t>=sx,!n)return;let r=Math.min(n.w,n.h*1.05),i=n.x-r/2,a=n.y-n.h,o=(t,n,r)=>{let o=e.querySelector(t);o.style.left=n-i+`px`,o.style.top=r-a+`px`};e.style.cssText=`left:${i}px;top:${a}px;width:${r}px;height:${n.h}px`,o(`.plate`,...n.plate),o(`.count`,...n.count);let s=e.querySelector(`.say`);t===0?(s.style.top=`-22px`,s.style.left=r*.08+`px`,s.style.right=`auto`):(s.style.top=Math.max(6-a,n.h*.1)+`px`,s.style.left=n.x<q.W*.62?r*.72+`px`:`auto`,s.style.right=n.x<q.W*.62?`auto`:r*.8+`px`)})}function h5(e,t){e5=e,cx=t,sx=e.length,Q.arrange(sx);let n=[];e.forEach((e,t)=>{n[t5(t)]=e.char}),Q.chars.seat(n,Q.slots),Q.chars.calm(),m5(),gS()}var g5=()=>{let e=[];e5.forEach((t,n)=>{e[t5(n)]=t.char}),Q.chars.seat(e,Q.slots)};function _5(){if(rS(),!Z)return;e7(),Q.raise(hx.hand.length),g5(),m5(),gS();let e=l5();oC.open&&(e.hands[0]=[]),Q.sync(e,{sel:lx,lift:n7(),stagger:0})}function e7(){let e=s5();return hx={v:e},hx.ui=ox.ui(e,cx,gx),hx.hand=c5(e),hx}var t7=()=>!fx&&Z.phase!==`over`&&Z.turn===cx,n7=()=>new Set(hx.hand.map((e,t)=>_x.has(e.id)?t:-1).filter(e=>e>=0));function r7(){e7();let e=hx.ui;Q.raise(hx.hand.length)&&(g5(),m5());for(let t=0;t<sx;t++){let n=n5(t),r=n.querySelector(`.count`),i=Z.turn===t&&Z.phase!==`over`,a=e.seats?.[t]||{};n.hidden=!1,r.textContent=a.badge??``,r.classList.toggle(`made`,!!a.made),n.querySelector(`.plate b`).textContent=r5(t),n.querySelector(`.plate small`).textContent=t===cx?`তোমার পালা`:`ভাবছে`,n.classList.toggle(`on`,i)}let t=Y(`score`);t.hidden=!1,t.replaceChildren();let n=(e,n)=>t.append(Object.assign(document.createElement(`div`),{textContent:e,className:n||``}));n(e.title,`sc-title`);for(let t of e.lines||[])n(t,`sc-line`);let r=document.createElement(`div`);r.className=`sc-scores`,(e.score||[]).forEach((e,t)=>{t&&r.append(` · `),r.append(r5(t)+`: `),r.append(Object.assign(document.createElement(`b`),{textContent:e}))}),t.append(r),Q.turn(Z.phase===`over`||Z.turn<0?-1:t5(Z.turn),1),l7(),i7()}function i7(){let e=hx.ui,t=t7()&&!!dx,n=Y(`play-bar`),r=[],i=t?e.pick:null,a=_x.size;if(t)for(let t of e.buttons||[])r.push(a7(t.label,t.main,()=>t.local?(Object.assign(gx,t.local),_x.clear(),m7()):o7(t.a),t.on));if(i)for(let e of i.buttons){let t=a7(`${e.label} (${p8(a)})`,!0,()=>{if(a<i.min||a>i.max)return u5(i.min===i.max?`${p8(i.min)}টা তাস বাছো`:`${p8(i.min)} থেকে ${p8(i.max)}টা তাস বাছো`);let t=hx.hand.filter(e=>_x.has(e.id)).map(e=>e.id);_x.clear(),e.draft?(gx.draft=[...gx.draft||[],t],m7()):o7({t:e.t,ids:t,...e.extra||{}})});t.disabled=a<i.min||a>i.max,r.push(t)}t&&e.send&&r.push(a7(`সাজানো পাঠাও`,!0,()=>o7(e.send))),Y(`pb-prompt`).textContent=t&&e.prompt||``,Y(`pb-buttons`).replaceChildren(...r),n.hidden=!t||!r.length&&!e.prompt,n.classList.toggle(`many`,r.length>6)}function a7(e,t,n,r){let i=document.createElement(`button`);return i.type=`button`,i.textContent=e,t&&(i.className=`main`),r&&i.classList.add(`on`),i.onclick=e=>{e.stopPropagation(),rb(),n()},i}function o7(e){if(!e||!dx||!t7())return;let t=dx;dx=null,_x.clear(),t(e)}var s7=null,c7=3e4;function l7(){let e=$||s7;if(document.querySelectorAll(`.plate u`).forEach(e=>{e.className=``}),!e?.due||Z.phase===`over`||Z.turn<0||e.queue.length)return;let t=e.due-performance.now(),n=n5(Z.turn).querySelector(`u`);t<=0||e5[Z.turn]?.bot||(n.offsetWidth,n.style.animationDuration=e.turnMs+`ms`,n.style.animationDelay=Math.min(0,t-e.turnMs)+`ms`,n.className=`run`)}var u7=e=>!!e&&t7()&&(hx.ui.playable||[]).includes(e.id),d7=e=>!!e&&t7()&&!!hx.ui.pick?.ids?.includes(e.id);function f7(e){lx=e;let t=hx.hand[e];Q.select(hx.hand,e,u7(t)||d7(t),n7())}var p7=()=>hx.hand.findIndex(u7);async function m7(e){r7(),lx>=hx.hand.length&&(lx=-1),await Q.sync(l5(),{sel:lx,lift:n7(),...e})}async function h7(e){lx=-1,fx=!0,mx=null,gx={},_x.clear(),Q.clear(),Q.chars.calm(),r7(),ob();let t=hx.hand.length*sx,n=m7({stagger:Math.min(.03,1.1/Math.max(1,t))});for(let n=0;n<Math.min(52,t);n++)setTimeout(()=>e()&&n%2==0&&ib(),200+n*22);await n}var g7=`runo-cards-saved`;function _7(){if(!($||!Z||oC.open))try{localStorage.setItem(g7,JSON.stringify({g:dc(Z),table:e5,me:cx,at:Date.now()}))}catch{}}function e9(){try{localStorage.removeItem(g7)}catch{}}function t9(){try{let e=JSON.parse(localStorage.getItem(g7));return!e?.g?.hands||!e.g.kind||!Array.isArray(e.table)?null:Date.now()-(e.at||0)>864e5?(e9(),null):e}catch{return null}}async function n9(e=!0){let t=++ux,n=()=>t===ux;if(e?await h7(n):(lx=-1,fx=!0,Q.clear(),Q.chars.calm(),await m7({stagger:.01})),n()){for(_7();n()&&Z.phase!==`over`;){let e=Z.turn,t=e===cx?await r9(n):await i9(e,n);if(!n())return;if(t){if(await l9(e,t,n),!n())return;_7()}}n()&&(_7(),await i5(500),n()&&m9())}}async function r9(e){fx=!1;let t=0;Z.turn,Z.phase,$||(s7={due:performance.now()+c7,turnMs:c7,queue:[]},t=setTimeout(()=>{if(!e()||!dx)return;ax(`সময় শেষ, তোমার হয়ে চাল দেওয়া হলো`);let t=dx;dx=null,_x.clear(),t(lc(Z))},c7));try{let e=await new Promise(e=>{dx=e,r7(),f7(lx>=0&&u7(hx.hand[lx])?lx:p7())});return dx=null,fx=!0,e}finally{clearTimeout(t),s7=null}}async function i9(e,t){for(f7(-1),r7(),await i5(Z.phase===`bid`?750:600+Math.random()*450);t()&&document.querySelector(`dialog[open]`);)await new Promise(e=>setTimeout(e,200));return lc(Z)}var a9={s:`♠`,h:`♥`,c:`♣`,d:`♦`},o9={J:`গোলাম`,Q:`বিবি`,K:`সাহেব`,A:`টেক্কা`},s9=e=>o9[e]||p8(e);function c9(e,t){switch(e.t){case`bid`:return[`${p8(e.n)} ডাক`,e.n>=5?`joy`:``];case`pass`:return[t?.cleared?`পাস · পাইল বাদ`:`পাস`];case`trump`:return[t?.trump&&typeof t.trump==`string`?`তুরুপ ${a9[t.trump]}`:`তুরুপ ঠিক`];case`see`:return[`দেখলাম`];case`pack`:return[`প্যাক`];case`chaal`:return[`চাল ${p8(t?.chaal??``)}`];case`raise`:return[`বাড়ালাম ${p8(t?.raise??``)}`,`joy`];case`show`:return[`শো!`,`joy`];case`sets`:return[`সাজানো শেষ`];case`draw`:return[t?.draw===`pile`?`পাইল থেকে নিলাম`:`ডেক থেকে`];case`drop`:return[`ড্রপ`];case`claim`:return[`${p8(t?.n??e.ids?.length??``)}টা ${s9(t?.rank||e.rank||``)}`];case`call`:return[`মিথ্যা!`,`joy`];default:return null}}async function l9(e,t,n,r){let i;if(r)i=r.x,Z=uc(r.s);else if(!(i=cc(Z,e,t)))return;if(!i&&r){await m7();return}gx=e===cx?{}:gx,e===cx&&_x.clear(),t.t===`reveal`&&(d5(`তুরুপ!`,`#ffe51a`),cb(),u5(`তুরুপ ${a9[i?.reveal]||``}${i?.pair?` · জোড়া!`:``}`)),t.t===`declare`&&(d5(`ডিক্লেয়ার!`,`#ffe51a`),cb(),Q.shake(.2)),t.t===`call`&&(await m7(),d5(i?.lie?`মিথ্যা!`:`সত্যি!`,i?.lie?`#ff6a4a`:`#7dff9a`),cb(),u5(`${r5(i?.took)} পুরো পাইল তুলে নিল`),Q.chars.act(t5(i?.took??e),`cry`,1.6),await i5(900));let a=c9(t,i);a&&t.t!==`call`&&(p5(e,a[0],a[1]||``),a[1]===`joy`&&Q.chars.act(t5(e),`joy`,.8),rb()),(t.t===`show`||i?.show)&&(d5(`শো!`,`#fff`),cb());let o=i?.card;if(o&&(t.t===`play`||t.t===`discard`)&&(Q.chars.act(t5(e),`toss`),lx=-1,ab(),i?.cut&&i?.pick&&(d5(`কাটা!`,`#ffe51a`),cb(),Q.shake(.12))),i?.took===void 0||!Z.last){await m7(),await i5(o?220:380);return}if(r7(),await Q.sync({...l5(),trick:Z.last.cards.map(e=>({s:t5(e.p),card:e.card}))},{sel:-1}),!n()||(await i5(850),!n()))return;let s=i.took;i.pick?(p5(s,`তুলে নিলাম!`,`cry`),Q.chars.act(t5(s),`cry`,1.2)):i.gone||(p5(s,s===cx?`আমার পিঠ!`:`পিঠ!`,`joy`),Q.chars.act(t5(s),`joy`,1)),mx=i.pick||i.gone?null:t5(s),await m7(),mx=null,ib(),await i5(250)}async function u9(e){let t=++ux,n=()=>t===ux&&!!$,r=()=>new Promise(e=>{$.wake=e});for(e?await h7(n):(fx=!0,await m7({stagger:.01}));n();){if(!$.queue.length){if(Z.phase===`over`){r7(),Y(`d-end`).open||(await i5(600),n()&&!$.queue.length&&m9()),n()&&!$.queue.length&&await r();continue}if(Z.turn!==cx){fx=!0,f7(-1),r7(),$.queue.length||await r();continue}let e=await r9(n);if(!n())return;if(!e)continue;fx=!0,r7(),U({t:`act`,a:e})||u5(`সংযোগ নেই, আবার যুক্ত হচ্ছে…`,4e3),$.queue.length||await r();continue}let e=$.queue.shift(),{p:t,a:i}=e;i.t===`again`?sb():i.t===`deal`?(Y(`d-end`).open&&Y(`d-end`).close(),Z=uc(e.s),await h7(n)):await l9(t,i,n,e)}}function d9(e){if(!$)return;$.queue.push(e);let t=$.wake;if($.wake=null,t?.(),dx){let e=dx;dx=null,e(null)}}var f9=e=>performance.now()+e;H(`start`,async e=>{ux++,dx=null,$={queue:[],wake:null,due:f9(e.left),turnMs:e.turnMs};let t=$;if(await iC,sC.open)for(sC.close();sC.open||oC.busy;)await new Promise(e=>setTimeout(e,100));for(;oC.open&&oC.busy;)await new Promise(e=>setTimeout(e,60));if($!==t)return;document.querySelectorAll(`dialog[open]`).forEach(e=>e.close());let n=()=>{e9(),Z=uc(e.s),ox=rc(Z.kind),Q.setDeckStyle(_8(ox.id)),Q.clear(),h5(e.seats,e.me),u9(e.fresh)};oC.open?(nC=n,await oC.play(e.rules)||n()):n()}),H(`act`,e=>{$&&e.s&&($.due=f9(e.left),d9({p:e.p,a:e.a,s:e.s,x:e.x}))}),H(`no`,()=>d9({p:cx,a:{t:`again`}})),H(`seat`,e=>{$&&e5[e.p]&&(ax(`${e5[e.p].name} চলে গেছে, তার জায়গায় বট খেলছে`),e5[e.p].bot=!0)}),H(`room`,e=>{$&&e5.forEach((t,n)=>{let r=e.players.find(e=>e.uid&&e.uid===t.uid);n5(n)?.classList.toggle(`away`,!!r&&!r.on)})}),H(`down`,()=>{$&&u5(`সংযোগ গেছে, আবার যুক্ত হচ্ছে…`,6e4)}),H(`me`,()=>{$&&setTimeout(()=>{$&&!cC.room?(ax(`খেলাটা আর চলছে না`),ew()):Y(`toast`).classList.remove(`on`)},1500),rw()}),H(`elsewhere`,()=>{ax(`অন্য ট্যাবে বা ফোনে এই অ্যাকাউন্ট খোলা হয়েছে`),$&&ew()});function p9(){let e=hx.hand[lx];if(e&&t7()&&dx){if(d7(e)){if(_x.has(e.id))_x.delete(e.id);else if(_x.size<hx.ui.pick.max)_x.add(e.id);else return sb(),u5(`সর্বোচ্চ ${p8(hx.ui.pick.max)}টা`);return rb(),i7(),f7(lx)}if(u7(e))return o7({t:hx.ui.tap||`play`,id:e.id});sb(),hx.ui.playable?.length?u5(hx.ui.why||`এই তাসটা এখন দেওয়া যাবে না`,1600):hx.ui.prompt&&u5(hx.ui.prompt,1600)}}function m9(){let e=s5(),t=Z.winners?.length?Z.winners:[Z.winner],n=t[0],r=t.includes(cx),i=!$||cC.host,a=ox.end(e);!$&&Z.over&&U({t:`solo`,won:r}),(r?pb:mb)(),t.forEach(e=>Q.chars.act(t5(e),`joy`,5));for(let e=0;e<sx;e++)!t.includes(e)&&(Z.got?.[e]??0)<=0&&Q.chars.act(t5(e),`cry`,2.5);p5(n,Z.over?`চ্যাম্পিয়ন!`:`সেরা দান!`,`joy`);let o=t.length>1,s=o?r?`তোমাদের দল`:`${r5(t[0])} আর ${r5(t[1])}`:r?`তুমি`:r5(n);Y(`d-end`).querySelector(`h2`).textContent=Z.over?`${s} ${o?`জিতেছে`:`চ্যাম্পিয়ন`}!`:`${ox.unit===`পয়েন্ট`?`দান`:ox.unit} ${p8(Z.round)} শেষ`;let c=ex.has(ox.id),l=a.rows.slice().sort((e,t)=>(c?1:-1)*(Z.scores[e.p]-Z.scores[t.p]));Y(`rows`).replaceChildren(...l.map(e=>{let n=document.createElement(`div`),r=document.createElement(`i`);n.className=`row`+(t.includes(e.p)?` win`:``),r.className=`face`,r.style.backgroundImage=`url(${hn(e5[e.p]?.char||`shark`)})`;let i=Object.assign(document.createElement(`span`),{textContent:r5(e.p)});return e.sub&&i.append(Object.assign(document.createElement(`small`),{className:`sub`,textContent:`  `+e.sub})),n.append(r,i,Object.assign(document.createElement(`span`),{textContent:e.value})),n}));let u=ox.unit===`পয়েন্ট`?`লক্ষ্য ${p8(Z.mode)} পয়েন্ট।`:Z.over?`${p8(Z.mode)} ${ox.unit}ের খেলা শেষ।`:`${p8(Z.mode)} ${ox.unit}ের মধ্যে ${p8(Z.round)}টা শেষ।`;Y(`goal`).textContent=[a.goal,u].filter(Boolean).join(` `),Y(`next`).disabled=!i,Y(`next`).textContent=i?Z.over?`আবার খেলি`:`পরের দান`:`হোস্ট পরের দান শুরু করবে`,Y(`d-end`).showModal()}Y(`d-end`).oncancel=e=>e.preventDefault(),Y(`next`).onclick=()=>{if($)return U({t:`next`});Y(`d-end`).close(),Z.over?h9(ox.id):(cc(Z,-1,{t:`deal`}),n9())},Y(`end-menu`).onclick=()=>{$&&cC.leave(),e9(),ew()};function h9(e=X.game){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),dx=null,e9(),ox=rc(e),X.game=ox.id,rx(),Q.setDeckStyle(_8(ox.id)),Z=oc({n:ox.def,rnd:Math.random,rules:ox.id,mode:h8(ox.id)}),h5(o5(Z.n),0),n9()}function g9(e){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),dx=null,Z={...e.g,rnd:Math.random},ox=rc(Z.kind),X.game=ox.id,rx(),Q.setDeckStyle(_8(ox.id)),h5(e.table,e.me||0),n9(!1)}var _9=e=>[e.clientX/q.k,e.clientY/q.k],eS=Y(`gl`),tS=()=>Z&&!oC.open&&!sC.open,nS=null,rS=()=>{let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,q[t])},iS=e=>hx?Q.pick(..._9(e),hx.hand.length,lx):-1;eS.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`&&Q?.look(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),!Z||fx||e.pointerType===`touch`&&!nS)return;let t=iS(e);t>=0&&t!==lx&&(f7(t),rb())}),eS.addEventListener(`pointerdown`,e=>{if(!Z||fx)return;let t=iS(e);if(!(t<0)){if(e.pointerType!==`touch`)return f7(t),p9();nS={sel:lx,y:e.clientY},t!==lx&&(f7(t),rb())}}),addEventListener(`pointerup`,e=>{if(!nS)return;let t=nS;if(nS=null,!Z||fx||e.pointerType!==`touch`)return;let n=t.y-e.clientY>34,r=iS(e);(n||r===lx&&(t.sel===lx||d7(hx.hand[r])))&&p9()}),addEventListener(`pointercancel`,()=>{nS=null}),addEventListener(`pointerdown`,h6),addEventListener(`keydown`,h6),addEventListener(`keydown`,e=>{if(!tS()||document.querySelector(`dialog[open]`)||e.target.closest?.(`input,textarea`)||e.target.closest?.(`button,.target`)&&(e.key===`Enter`||e.key===` `))return;let t=hx?.hand.length||0,n=e.key.toLowerCase();n===`arrowright`||n===`arrowleft`?!fx&&t&&(f7((Math.max(lx,0)+(n===`arrowright`?1:t-1))%t),rb()):n===`enter`||n===` `?(e.preventDefault(),p9()):n===`escape`&&tw()});var aS=[`😂`,`😀`,`😍`,`🥶`,`🥴`,`🥺`,`💩`,`😈`,`🤡`,`💀`,`👺`,`😡`,`😱`,`😭`,`👻`],oS=Y(`chat-bar`),sS=Y(`chat-toggle`),cS=Y(`emo-tray`),lS=Y(`chat-emo`),uS=Y(`chat-in`);lS.replaceChildren(f5(`😀`));var dS=null;function fS(e){clearTimeout(dS),oS.classList.toggle(`up`,!e),sS.setAttribute(`aria-expanded`,String(e)),e||(cS.hidden=!0,lS.setAttribute(`aria-expanded`,`false`))}sS.onclick=e=>{e.stopPropagation(),fS(!0)};function pS(e,{emoji:t,text:n}){!Z||e<0||e>=sx||(p5(e,t||n,t?`emo`:``),rb(),t?Q.chars.act(t5(e),[`😭`,`💀`,`😱`,`🥶`,`🥺`,`😡`].includes(t)?`cry`:`joy`,1.4):Q.chars.act(t5(e),`toss`))}function mS(e){$?U({t:`chat`,...e}):pS(cx,e),clearTimeout(dS),dS=setTimeout(()=>{document.activeElement!==uS&&cS.hidden&&fS(!1)},650)}cS.replaceChildren(...aS.map(e=>{let t=Object.assign(document.createElement(`button`),{type:`button`,title:e,ariaLabel:e,onclick:()=>{cS.hidden=!0,lS.setAttribute(`aria-expanded`,`false`),mS({emoji:e})}});return t.append(f5(e)),t})),lS.onclick=e=>{e.stopPropagation(),clearTimeout(dS),fS(!0),cS.hidden=!cS.hidden,lS.setAttribute(`aria-expanded`,String(!cS.hidden))},document.addEventListener(`pointerdown`,e=>{e.target.closest?.(`#chat-bar`)||(cS.hidden||(cS.hidden=!0,lS.setAttribute(`aria-expanded`,`false`)),oS.classList.contains(`up`)||fS(!1))}),Y(`chat-form`).onsubmit=e=>{e.preventDefault();let t=uS.value.trim();t&&(uS.value=``,uS.blur(),mS({text:t}))},H(`chat`,e=>{let t=e.p>=0?e.p:e5.findIndex(t=>t.uid&&t.uid===e.uid);t>=0&&pS(t,e)});var hS=null;function gS(){let[e,t]=Y(`seats`).children[0].querySelectorAll(`img, video`);X.pic&&(e.src=X.pic),e.hidden=!X.pic||!!hS,t.hidden=!hS,Q.chars.hide(0,!!X.pic||!!hS)}function _S(){let e=document.createElement(`div`);e.className=`person`;let t=(e,t)=>Object.assign(document.createElement(`button`),{textContent:e,onclick:t});e.append(Object.assign(document.createElement(`img`),{src:X.pic||hn(X.char),alt:``}),Object.assign(document.createElement(`b`),{textContent:X.name}),t(`ছবি দাও`,()=>Y(`file`).click())),X.pic&&e.append(t(`সরাও`,()=>{X.pic=null,rx(),gS(),_S(),rw()})),Y(`people`).replaceChildren(e,...lt.filter(e=>e!==X.char).map(e=>{let t=document.createElement(`div`);t.className=`person`;let n=Object.assign(document.createElement(`input`),{value:a5(e),maxLength:14,ariaLabel:`বটের নাম`});return n.onchange=()=>{X.bots[e]=n.value.trim()||lr[e].name,n.value=X.bots[e],rx()},t.append(Object.assign(document.createElement(`img`),{src:hn(e),alt:``}),n),t}))}Y(`file`).onchange=async e=>{let t=e.target.files[0];if(e.target.value=``,t)try{let e=await createImageBitmap(t),n=Math.min(1,480/Math.min(e.width,e.height)),r=Object.assign(document.createElement(`canvas`),{width:e.width*n,height:e.height*n});r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),X.pic=r.toDataURL(`image/jpeg`,.85),rx(),gS(),_S(),rw()}catch{ax(`ছবিটি খোলা গেল না`)}};function eC(){document.querySelectorAll(`#themes button`).forEach(e=>{let t=e.dataset.theme===(Q?.theme||X.theme);e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)})}function tC(){eC(),Y(`s-vol`).value=Math.round((localStorage.getItem(`runo-vol`)??1)*100),Y(`s-vol-v`).textContent=Y(`s-vol`).value+`%`,Y(`s-speed`).value=X.speed,Y(`s-sound`).checked=X.sound,Y(`s-cam`).checked=!!hS,Y(`d-set`).classList.toggle(`net`,!!$),_S(),Y(`d-set`).showModal()}Y(`gear`).onclick=tC,Y(`s-close`).onclick=Y(`s-back`).onclick=()=>Y(`d-set`).close(),document.querySelectorAll(`#themes button`).forEach(e=>{e.onclick=()=>{X.theme=e.dataset.theme,rx(),Q.setTheme(X.theme),eC(),rb?.()}}),Y(`s-vol`).oninput=e=>{Y(`s-vol-v`).textContent=e.target.value+`%`;try{localStorage.setItem(`runo-vol`,e.target.value/100)}catch{}_6(e.target.value/100),lC.setVolume(e.target.value/100),uC.paint()},Y(`s-new`).onclick=()=>h9(X.game),Y(`s-speed`).onchange=e=>{X.speed=+e.target.value,$||Q.setSpeed(X.speed),rx()},Y(`s-sound`).onchange=e=>{X.sound=e.target.checked,g6(!X.sound),rx()},Y(`s-cam`).onchange=async e=>{let t=Y(`seats`).querySelector(`video`);if(!e.target.checked)return hS?.getTracks().forEach(e=>e.stop()),hS=null,gS();try{hS=await navigator.mediaDevices.getUserMedia({video:{width:640,height:640}}),t.srcObject=hS,gS()}catch{e.target.checked=!1,ax(`ওয়েবক্যাম চালু করা গেল না`)}},B(()=>({name:X.name===`তুমি`?``:X.name,char:X.char})),Y(`cog`).setAttribute(`d`,Array.from({length:32},(e,t)=>{let n=(t+.5)/32*Math.PI*2,r=t%4<2?45:34;return`${t?`L`:`M`}${(50+Math.cos(n)*r).toFixed(1)} ${(50+Math.sin(n)*r).toFixed(1)}`}).join(``)+`Z`),await Promise.all([`700 80px Arimo`,`400 80px "Lilita One"`,`700 40px Rajdhani`,`300 80px "General Sans"`].map(e=>document.fonts.load(e)));{let e=Y(`logo`).getContext(`2d`);e.translate(330,205),e.scale(1.72,1.72),ei(e)}g6(!X.sound),(Q=function(e){let t=new n1({canvas:e,antialias:!(matchMedia(`(pointer: coarse)`).matches&&devicePixelRatio>2),powerPreference:`high-performance`});it(Math.min(4,t.capabilities.getMaxAnisotropy()));let n=new gr;n.background=new j(`#07060c`);let r=i0.clone(),i=e=>new dt(e),a=(e,t,r=0)=>{let i=new ur(e,t);return i.renderOrder=r,n.add(i),i},c=`arena`,l=Math.min(2048,t.capabilities.maxTextureSize),p=Math.min(4,t.capabilities.getMaxAnisotropy());function m(e,t){let n=new o(null,e,t);return n.source.dataReady=!1,n.colorSpace=ti,n.flipY=!1,n.minFilter=rr,n.magFilter=pn,n.generateMipmaps=!0,n.anisotropy=p,n.needsUpdate=!0,n}async function h(e,n,r,i){let a=t.getContext();t.initTexture(e);let o=t.properties.get(e).__webglTexture,s=Math.max(16,Math.floor(3e5/r));v.total+=Math.ceil(i/s);for(let e=0;e<i;e+=s){if(a.isContextLost())return!1;t.state.bindTexture(a.TEXTURE_2D,o);let c=t.state.pixelStorei;c(a.UNPACK_FLIP_Y_WEBGL,!1),c(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c(a.UNPACK_ALIGNMENT,4),c(a.UNPACK_ROW_LENGTH,0),c(a.UNPACK_SKIP_PIXELS,0),c(a.UNPACK_SKIP_ROWS,0),a.texSubImage2D(a.TEXTURE_2D,0,0,e,r,Math.min(s,i-e),a.RGBA,a.UNSIGNED_BYTE,n,e*r*4),v.done++,await cv()}return t.state.bindTexture(a.TEXTURE_2D,o),a.generateMipmap(a.TEXTURE_2D),await cv(),!0}let g=Promise.resolve(),_=0,v={done:0,total:0};function y(e){let t=++_,n=l;return g=g.then(async()=>{if(t!==_)return;let[r,i]=await Promise.all([sv(`room`,e,m1,h1),sv(`table`,e,n,n)]),a=m(m1,h1),o=m(n,n);if(!await h(a,r,m1,h1)||!await h(o,i,n,n)||t!==_)a.dispose(),o.dispose();else for(let[e,t]of[[b,a],[x,o]]){let n=e.material.map;e.material.map=t,e.material.color.set(`#fff`),e.material.needsUpdate=!0,n?.dispose()}}).catch(e=>console.warn(`backdrop`,e))}let b=a(new _r(2880/g1*60,1620/g1*60),i({color:`#0c0b14`,depthWrite:!1}),-20);b.position.copy(o0(q.cx,q.cy,60)),b.quaternion.copy(l0);{let e=new an(15,160),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,(t.getX(e)+12)/24,1-(9.86-t.getY(e)+9)/24);var x=a(e,i({color:`#141322`,depthWrite:!1}),-10);x.rotation.x=-f1/2,x.position.set(0,-.012,9.86)}let S=y(`arena`);e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>{for(let e of[b,x])e.material.map=null,e.material.color.set(e===b?`#0c0b14`:`#141322`),e.material.needsUpdate=!0;S=y(c)});let C={head:{value:1.2},dir:{value:1},t:{value:0},gc:{value:new s(1,.7,.1)},cc:{value:new s(1,.95,.7)}};{let e=a(new z(4.2,5.2,200,1),new ae({uniforms:C,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float head,dir,t; uniform vec3 gc,cc;
        void main(){
          float a=atan(-p.y,p.x), d=mod((head-a)*dir+.25,6.28318)-.25;
          float tail=d<0.?smoothstep(-.25,0.,d):pow(max(0.,1.-d/1.25),1.7);
          float r=abs(length(p)-4.7), w=mix(.012,.04,tail), core=smoothstep(w,0.,r), glow=exp(-r*r*70.)*.6;
          tail*=.88+.12*sin(t*5.+a*9.);
          gl_FragColor=vec4((gc*glow+cc*core)*tail,1.);
        }`}),-6);e.rotation.x=-f1/2,e.position.set(.9,.02,-.95)}let w=new P,T=new P;n.add(w,T),w.visible=T.visible=!1;{let e=tv(.026),t=tv(0),n=t.attributes.position,r=[],a=new j(`#f58657`),o=new j(`#f9c157`);for(let e=0;e<n.count;e++){let t=Math.atan2(-n.getY(e),n.getX(e))*180/f1,i=a.clone().lerp(o,ar.smoothstep(t,-45,5));r.push(i.r,i.g,i.b)}t.setAttribute(`color`,new er(r,3));let s=i({color:`#15120f`,side:2}),c=i({vertexColors:!0,side:2});for(let n of[0,f1])for(let[r,i,a,o]of[[w,e,s,.4],[w,t,c,.41],[T,e,s,.004]]){let e=new P,t=new ur(i,a);t.rotation.x=-f1/2,t.position.y=o,e.rotation.y=n,e.add(t),r.add(e)}}let D=nv(1,1.55,.075),O=new pr(D,8);{let e=O.attributes.position,t=O.attributes.uv;for(let n=0;n<e.count;n++)t.setXY(n,e.getX(n)+.5,.5-e.getY(n)/1.55)}let k=O.clone().rotateY(f1);O.translate(0,0,.002),k.translate(0,0,-.002);let A=new _r(256/190,360/190),ee=i({map:rv(186,290,9,`rgba(30,0,4,.75)`),transparent:!0,depthWrite:!1}),M=i({map:rv(194,298,9,null,[`#ffe51a`,`#fffb9a`]),transparent:!0,depthWrite:!1}),N=`normal`,ne=dr(`x`,`back`,N),re=t0(-3.23,0,-3.36),ie=re.clone(),se=d0.clone().multiply(f0(.93)),ce=new P;ce.position.copy(re),ce.quaternion.copy(se),ce.scale.set(.97,.97,1),n.add(ce),ce.visible=!1;let le=new ur(new E(D,{depth:1,bevelEnabled:!1,curveSegments:8}),new ae({uniforms:{layers:{value:34}},vertexShader:`varying vec3 n; varying float z; void main(){ n=mat3(modelMatrix)*normal; z=position.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 n; varying float z; uniform float layers; void main(){ vec3 k=normalize(n); float s=.80+.1*k.x+.05*k.z-.05*step(.6,fract(z*layers)); gl_FragColor=vec4(s,s*.985,s*.97,1.); }`})),ue=new ur(O,ne),de=new ur(A,ee);de.scale.set(1.12,1.1,1),de.position.set(-.05,-.06,.004),ce.add(le,ue,de);let I=new Map,fe=new Set,pe=0,me=1;function he(e){let t=new P,r=new ur(O,dr(e.c,e.v,N)),i=new ur(k,ne),a=new ur(A,ee),o=new ur(A,M);a.position.z=-.004,o.position.z=-.012,o.scale.set(1.1,1.06,1),a.visible=o.visible=!1,t.add(r,i,a,o),n.add(t);let s={g:t,f:r,b:i,s:a,h:o,c:e.c,v:e.v,where:`deck`,a:null};return I.set(e.id,s),s}let ge=()=>({p:re.clone().add(t0(0,.36,0)),q:se.clone().multiply(u0),s:.97}),_e=e=>{if(e.a){let t=e.a;e.a=null,fe.delete(t),t.done()}};function et(e,t,{dur:n=.42,delay:r=0,arc:i=0}={}){return _e(e),new Promise(a=>{e.a={o:e,p0:e.g.position.clone(),q0:e.g.quaternion.clone(),s0:e.g.scale.x,t,start:pe+r,dur:n,arc:i,done:a},fe.add(e.a)})}let tt=e=>{let t=I.get(e);_e(t),n.remove(t.g),I.delete(e)},nt=e=>q.tall&&e>9?e>18?3:2:1,rt=e=>Math.ceil(e/nt(e)),at=e=>{let t=ev();return Math.min(t.step,t.max/Math.max(1,rt(e)-1))};function ot(e,t,n,r){let i=ev(),a=rt(t),o=Math.floor(e/a),s=Math.min(a,t-o*a),c=e%a-(s-1)/2,l=e===n||!!r?.has(e),u=n>=0&&e!==n&&Math.floor(n/a)===o?Math.sign(e-n)*i.w*.21:0,d=9-e*.012-o*.35,f=-p1(c*Math.min(1.75,12/a)),p=i.y-(nt(t)-1-o)*i.w*.52-(l?i.w*.29:0)+Math.abs(c)**1.6*.35*Math.min(1,7/a);return{p:o0(q.W/2+c*at(t)+u,p,d),q:l0.clone().multiply(f0(l?f+.02:f)),s:i.w/g1*d}}function st(e,t,n){let r=h0[e].fan,i=(n-1-t-(n-1)/2)*Math.min(1,8/Math.max(1,n-1)),a=r.d+(i+3)*r.dd+(n-1-t)*.004;return{p:o0(r.x+r.dx*i,r.y+r.dy*i,a),q:r.q.clone().multiply(f0(-i*r.fan)),s:r.w/g1*r.d}}function ct(e,t,n){let r=F(n*97+5),i=h0[e],a=i?s0(i.x,i.y-i.h*.35):t0(0,0,3),o=1.15/(Math.hypot(a.x,a.z-.3)||1);return{p:t0(a.x*o+(r()-.5)*.12,.012+t*.01,.3+(a.z-.3)*o+(r()-.5)*.12),q:d0.clone().multiply(f0((r()-.5)*.5)),s:1.05}}function L(e,t,n){let r=F(t*131+7),i=Math.max(0,e-n+6);return{p:t0(.05+(r()-.5)*.16,.014+i*.006,.25+(r()-.5)*.12),q:d0.clone().multiply(f0((r()-.5)*.7)),s:1.05}}function lt(e){let t=h0[e],n=t?s0(t.x,Math.min(t.y,q.H-40)-t.h*.2):t0(0,0,5);return{p:t0(n.x*.8,.3,n.z*.8),q:d0.clone(),s:.35}}let ut=pt({scene:n,at:o0,camQ:l0,F:g1,aniso:Math.min(4,t.capabilities.getMaxAnisotropy())}),ft=F(8),mt=new te,ht=new Float32Array(126),gt=Array.from({length:42},()=>[ft()*16-8,ft()*4,ft()*9-5,.1+ft()*.3]);mt.setAttribute(`position`,new d(ht,3));let _t=new oe(mt,new u({color:`#ffd24a`,size:.038,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));_t.frustumCulled=!1,n.add(_t);let tn=Math.min(1.5,devicePixelRatio||1),nn=4;function rn(){a0(),t.setPixelRatio(tn),t.setSize(innerWidth,innerHeight,!1),r.aspect=innerWidth/innerHeight,r.fov=2*ar.radToDeg(Math.atan(q.H/2/g1)),r.updateProjectionMatrix(),b.scale.setScalar(q.tall?1.55:Math.max(1,q.W/2500)),on(nn)}function on(e){nn=e,_0(e),re.copy(q.tall?s0(q.cx-Math.min(q.W/2-120,430),Math.min(q.cy+185,q.H-860-g0)):e>4?s0(q.cx-372,q.cy+170):ie),ce.position.copy(re)}addEventListener(`resize`,rn),rn();let sn={now:{x:960,y:540,z:1,ox:0,oy:0},goal:{home:!0,z:1,ox:0,oy:0},rate:0},R=null,cn=1.2,ln=1,un=0,dn=0,fn=1,B=0,V=new ii,H=new ii,mn=new f;mn.connect(document);let hn=matchMedia(`(prefers-reduced-motion:reduce)`).matches;t.debug.checkShaderErrors=!1;let gn=()=>{if(document.hidden)return;mn.update();let e=mn.getDelta(),i=Math.min(.05,e),a=mn.getElapsed();if(pe+=i*me,R)return R.update(i,a),t.render(R.scene,R.camera);if(fe.size)for(let e of[...fe]){if(pe<e.start)continue;let t=Math.min(1,(pe-e.start)/e.dur),n=t<.5?4*t**3:1-(-2*t+2)**3/2,{g:r}=e.o;r.position.lerpVectors(e.p0,e.t.p,n),r.position.y+=Math.sin(f1*n)*e.arc,r.quaternion.slerpQuaternions(e.q0,e.t.q,n),r.scale.setScalar(e.s0+(e.t.s-e.s0)*n),t===1&&_e(e.o)}let o=1-Math.exp(-i*7);un+=(dn-un)*o,fn+=(ln-fn)*o;for(let e of[w,T])e.rotation.y=un,e.scale.set((Math.abs(fn)<.02?.02:fn)*.98,1,.96),e.position.z=-.05;let s=ar.euclideanModulo(cn-C.head.value+f1,f1*2)-f1;C.head.value+=s*o*.7,C.dir.value=ln,C.t.value=a,le.scale.z=ue.position.z=.35,le.material.uniforms.layers.value=34;for(let e=0;e<42;e++){let t=gt[e];ht[e*3]=t[0]+Math.sin(a*t[3]*2+e)*.4,ht[e*3+1]=(t[1]+a*t[3])%4,ht[e*3+2]=t[2]}mt.attributes.position.needsUpdate=!0,hn||V.lerp(H,1-Math.exp(-i*4)),B=hn?0:B*Math.exp(-i*7),r.position.set(V.x*.28+(Math.random()-.5)*B,r0.y-V.y*.16+(Math.random()-.5)*B,r0.z),r.lookAt(0,0,0),ut.update(i,a);{let e=sn.rate?1-Math.exp(-i*sn.rate):1,t=sn.now,n=sn.goal;n.home&&(n.x=q.W/2,n.y=q.H/2);for(let r of[`x`,`y`,`z`,`ox`,`oy`])t[r]+=(n[r]-t[r])*e;let a=innerWidth,o=innerHeight;r.setViewOffset(a,o,a/2+(t.x-q.cx)*q.k-(a/2+t.ox)/t.z,o/2+(t.y-q.cy)*q.k-(o/2+t.oy)/t.z,a/t.z,o/t.z)}t.render(n,r)};return{sync:function(e,{sel:t=-1,stagger:n=.07,lift:r=null}={}){let i=[],a=new Set,o=0,s=(e,t,r,s)=>{a.add(e.id);let c=I.get(e.id);if(!c){c=he(e);let t=ge();c.g.position.copy(t.p),c.g.quaternion.copy(t.q),c.g.scale.setScalar(t.s)}let l=c.where,u=l!==t;c.where=t,c.s.visible=t!==`h0`,t!==`h0`&&(c.h.visible=!1),c.key!==e.c+e.v&&(c.f.material=dr(e.c,e.v,N),c.key=e.c+e.v),c.b.material=ne,i.push(et(c,r,u?{dur:.46,delay:s?o++*n:0,arc:l===`deck`?1.3:.8}:{dur:.2}))};(e.trick||[]).forEach((e,t)=>s(e.card,`trick`,ct(e.s,t,e.card.id))),(e.pile||[]).forEach((e,t,n)=>s(e,`pile`,L(t,e.id,n.length))),e.open&&s(e.open,`open`,function(){let e=re;return{p:t0(e.x+.78,.012,e.z+.1),q:d0.clone().multiply(f0(.25)),s:.95}}());let c=Math.max(0,...e.hands.map(e=>e?.length||0));for(let n=0;n<c;n++)e.hands.forEach((e,i)=>{e?.[n]&&h0[i]&&s(e[n],`h`+i,i?st(i,n,e.length):ot(n,e.length,t,r),!0)});for(let[t,n]of[...I]){if(a.has(t)||n.where===`gone`)continue;n.where=`gone`,n.h.visible=!1;let r=et(n,e.sweep==null?ge():lt(e.sweep),{dur:.55,arc:.5,delay:o++*.03});i.push(r),r.then(()=>{I.get(t)===n&&n.where===`gone`&&tt(t)})}return Promise.all(i)},select:function(e,t,n,r){e.forEach((i,a)=>{let o=I.get(i.id);if(!o||o.where!==`h0`)return;o.h.visible=a===t&&n||!!r?.has(a);let s=ot(a,e.length,t,r);o.a&&o.a.arc?o.a.t=s:et(o,s,{dur:.13})})},pick:function(e,t,n,r){if(!n)return-1;let i=ev(),a=rt(n),o=at(n),s=nt(n);for(let c=s-1;c>=0;c--){let l=Math.min(a,n-c*a),u=q.W/2-(l-1)/2*o-i.w/2,d=i.y-(s-1-c)*i.w*.52-i.w*.775;if(t<d-i.w*.33||e<u-25||e>u+(l-1)*o+i.w+25)continue;let f=c*a+Math.max(0,Math.min(l-1,Math.floor((e-u)/o)));if(!(t<d-6&&f!==r))return f}return-1},chars:ut,get slots(){return h0},view(e,t,n,r,i,a){sn.goal={x:e,y:t,z:n,ox:r,oy:i},sn.rate=a,a||Object.assign(sn.now,sn.goal)},home(e){sn.goal={home:!0,x:q.W/2,y:q.H/2,z:1,ox:0,oy:0},sn.rate=e,e||Object.assign(sn.now,sn.goal)},setTheme(e){if(!s1[e]||e===c)return;c=e;let t=s1[e];S=y(e),n.background.set(t.bg),_t.material.color.set(t.ember),C.gc.value.set(...t.glow),C.cc.value.set(...t.core)},get theme(){return c},arrange:on,onResize:rn,rows:nt,get raised(){return g0},raise(e){let t=q.tall?Math.min((nt(e)-1)*ev().w*.52,Math.max(0,q.H-1900)):0;return t!==g0&&(g0=t,on(nn),!0)},deckAt:()=>c0(re),async world(e){R=e},compile:e=>t.compileAsync(e.scene,e.camera),setDeckStyle(e){let t=e===`strict`?`strict`:`normal`;if(t!==N){N=t,ne=dr(`x`,`back`,N),ue.material=ne;for(let e of I.values())e.b.material=ne}},card(e,t,n=N){let r=new P;return r.add(new ur(O,dr(e,t,n)),new ur(k,dr(`x`,`back`,n))),r},async prewarm(e=()=>{}){let i=t.getContext(),a=i.getExtension(`KHR_parallel_shader_compile`);await cv(),t.compile(n,r);let o=t.info.programs.map(e=>e.program),s=e=>!a||i.getProgramParameter(e,a.COMPLETION_STATUS_KHR),c=performance.now();for(let t=0;t<o.length&&performance.now()-c<2e4;)await cv(),t=o.filter(s).length,e(o.length?t/o.length*.4:.4);for(let e of[...en]){let n=await e;n&&(t.initTexture(n),await cv())}let l=new Set;n.traverse(e=>{for(let t of[e.material].flat())t?.map&&l.add(t.map),t?.uniforms?.map?.value?.image&&l.add(t.uniforms.map.value)});for(let e of l)t.initTexture(e),await cv();t.setAnimationLoop(gn);let u=[[`x`,`back`]];for(let e of`shcd`)for(let t of[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`])u.push([e,t]);let d=u.length;for(;u.length;){let n=performance.now()+5;do{let[e,n]=u.shift();t.initTexture(dr(e,n,N).map)}while(u.length&&performance.now()<n);e(.4+(1-u.length/d)*.35),await cv()}let f=!1;for(S.finally(()=>{f=!0});!f;)e(.75+.24*(v.total?v.done/v.total:0)),await cv();e(1)},clear(){for(let e of[...I.keys()])tt(e)},turn(e,t){cn=h0[e]?.angle??cn,ln=t,ut.turn(e)},spin(){dn-=f1*ln},shake(e){B=e},look(e,t){H.set(e,t)},setSpeed(e){me=e},info:()=>({calls:t.info.render.calls,textures:t.info.memory.textures,cards:I.size,anims:fe.size,ratio:tn})}}(eS)).setSpeed(X.speed),Q.setTheme(X.theme),Q.setDeckStyle(_8(X.game)),cn(()=>import(`./firebase-Dk1Q7jf3.js`).then(e=>e.fbWatch(e=>{e&&(X.name=e.name,X.char=e.char,rx(),st(e))})),[]).catch(()=>{});var nC=null,rC,iC=new Promise(e=>{rC=e});function aC(){ux++,fx=!0,$=null,Y(`score`).hidden=!0,Y(`play-bar`).hidden=!0,dx=null,lx=-1,_x.clear(),gx={},Q.setSpeed(X.speed),Y(`toast`).classList.remove(`on`),document.querySelectorAll(`dialog[open]`).forEach(e=>e.close())}var oC=function({S:e,mode:t,names:n,preview:r,onPlay:i,onArrive:a,onMenu:o,onLogin:s,onRules:c,sound:l,news:u=()=>``}){let d=pv(`intro`),f=pv(`portal-canvas`),p=f.getContext(`2d`),m=pv(`portal`),h=pv(`cursor`),g=fv(d,py,{}),_=cy,v=e=>_.indexOf(e),y=iy[t]?String(t):ly,b=`normal`,x=!0,S=!0,C=!1,w=0,T=0,E=0,D=0,O=1,k=0,A=0,j=0,ee=0,te=0,M=0,N={},P=(e,t=b)=>N[t+e]??=fy(ay[t][e].light),ne=matchMedia(`(pointer: coarse)`).matches,re=P(y),ie=re,ae=1,oe={normal:[[`s`,`A`],[`h`,`K`],[`d`,`Q`],[`c`,`J`],[`s`,`10`],[`h`,`7`],[`d`,`A`],[`c`,`9`],[`j`,`J0`],[`h`,`A`]]},se={},ce=e=>se[e]??=oe[e].map(()=>null);ce(b);let le=F(31),ue=(e,t)=>{let n=le()*mv*2,r=.34+le()*.75;return Object.assign(e,{x:Math.cos(n)*r*1.5,y:Math.sin(n)*r,z:t,rot:le()*7,vr:(le()-.5)*.5,flip:le()*7,vf:.25+le()*.7,face:Math.floor(le()*10)})},de=Array.from({length:ne?12:16},(e,t,n=ne?12:16)=>ue({},.15+t/n*1.7));function I(){return innerWidth<=640?{left:innerWidth*.14,top:innerHeight*.24,width:innerWidth*.72,height:innerHeight*.4}:{left:innerWidth*.56,top:innerHeight*.15,width:Math.min(innerWidth*.36,innerHeight*.62),height:innerHeight*.62}}function fe(){let e=Math.min(devicePixelRatio||1,1);w=innerWidth,T=innerHeight,f.width=w*e,f.height=T*e,p.setTransform(e,0,0,e,0,0),I()}addEventListener(`resize`,fe),fe();let pe=0,me=()=>{I(),pe||=(he.t=void 0,requestAnimationFrame(he))};function he(e){if(!x){pe=0;return}if(pe=requestAnimationFrame(he),document.hidden)return;let t=Math.min(40,e-(he.t??e));he.t=e;let n=Math.min(1,t*.009);k+=(j-k)*n,A+=(ee-A)*n,ae=Math.min(1,ae+t/800),g.draw(p,w,T,t,{x:A,y:k,rush:O,expansion:E,veil:1-D,a:ay[b][y].light[0],b:ay[b][y].light[1]}),C&&!S&&e-M>4200&&iy[y].seats.length>1&&tt(e),ge(),pt.on&&(mt.x+=(pt.x-mt.x)*.2,mt.y+=(pt.y-mt.y)*.2,h.children[1].style.translate=`${pt.x}px ${pt.y}px`,h.children[0].style.translate=`${mt.x}px ${mt.y}px`,h.children[2].style.translate=`${mt.x}px ${mt.y}px`)}function ge(t){if(_e)return e.home(5);let n=performance.now()/1e3,r=q.tall,i=(r?.96:.9)+.018*Math.sin(n*.19);e.view(q.W/2,q.H*(r?.5:.46),i,r?0:w*.165+A*.5+7*Math.sin(n*.23),(r?T*.015:T*.005)-k*.4,t?0:5)}let _e=!1;function et(){let e=iy[y].seats[te]??1;pv(`next-number`).textContent=`[0${e}]`,pv(`next-name`).textContent=n(y)[e]||``,C&&ty(d,`caption`)}function tt(t){te=(te+1)%iy[y].seats.length,M=t,et(),setTimeout(()=>e.chars.act(iy[y].seats[te],Math.random()<.5?`toss`:`joy`,.8),900)}function nt(t){let i=iy[y],a=ay[b][y],o=oy[y];d.dataset.mode=y,d.dataset.rules=b,pv(`title`).textContent=a.title,pv(`chip`).textContent=u()||a.chip,te=0,M=performance.now(),et(),document.querySelectorAll(`.wordmark b`).forEach(e=>{e.textContent=o.word}),m.setAttribute(`aria-label`,`${i.label} খেলা শুরু`);let s=[[`প্রতিপক্ষ`,i.seats.map(e=>n(y)[e]).join(`, `)||`—`],[`তাস`,o.cards],a.extra,o.last];pv(`mode-facts`).replaceChildren(...s.map(([e,t])=>{let n=document.createElement(`div`);return n.className=`fact`,n.append(Object.assign(document.createElement(`dt`),{textContent:e}),Object.assign(document.createElement(`dd`),{textContent:t})),n})),pv(`modes`).replaceChildren(...cy.map(e=>{let t=document.createElement(`button`);return t.className=`mode`+(e===y?` active`:``),t.type=`button`,t.setAttribute(`aria-pressed`,e===y),t.append(iy[e].label,Object.assign(document.createElement(`small`),{textContent:iy[e].sub})),t.onclick=()=>ot(e),t})),pv(`modes`).querySelector(`.active`)?.scrollIntoView?.({block:`nearest`,inline:`center`}),document.querySelectorAll(`#rules-switch button`).forEach(e=>{let t=e.dataset.rules===b;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)}),t&&ty(pv(`modes`),`is-switching`),g.render({n:y,look:a,label:i.label,sub:i.sub,news:u()}),r(y),e.chars.hide?.(0,!0)}let rt=()=>(ty(d,`mask-revealing`),_v||l.portalOpen?.(),ey(e=>{},1050)),it=()=>{ty(d,`content-revealing`),_v||l.uiReveal?.()};async function at(e,t,n){if(S||e===y&&t===b)return;if(S=!0,j=ee=0,d.dataset.dir=n,l.special(),d.classList.remove(`content-revealing`,`mask-revealing`,`caption`),d.classList.add(`is-leaving-mode`),t===b?d.classList.remove(`rules-flip`):(ty(d,`rules-flip`),ty(pv(`rules-switch`),`flip`)),await ey(e=>{1-e,O=e*(t===b?.5:.9)},480),t!==b){b=t,ce(t);for(let e of de)e.face=Math.floor(le()*10);c?.(t)}y=e,re=ie,ie=P(e),ae=0,nt(!0),ge(!0),d.classList.remove(`is-leaving-mode`);let r=rt();ey(e=>{O=.5*(1-e)},900),await gv(100),it(),await r,S=!1}let ot=e=>at(e,b,cy.indexOf(e)>cy.indexOf(y)?`up`:`down`),st=e=>at(y,e,e===sy[1]?`up`:`down`);document.querySelectorAll(`#rules-switch button`).forEach(e=>{e.onclick=()=>st(e.dataset.rules)});let ct=pv(`rules-switch`),L=matchMedia(`(max-width: 640px)`),lt=()=>{g||(L.matches?d.querySelector(`.content > div`).prepend(ct):d.querySelector(`.content`).before(ct),requestAnimationFrame(()=>{let[e,t]=ct.querySelectorAll(`button`),n=ct.querySelector(`.rs-track`);n.style.setProperty(`--w0`,e.offsetWidth+`px`),n.style.setProperty(`--w1`,t.offsetWidth+`px`),n.style.setProperty(`--x1`,t.offsetLeft-e.offsetLeft+`px`)}))};L.addEventListener(`change`,lt),lt();async function ut(e=1e3){S=!0,j=ee=0,l.whoosh(),d.classList.remove(`content-revealing`,`mask-revealing`,`caption`),d.classList.add(`is-transitioning`),h.classList.remove(`is-enter`,`is-visible`),await ey(e=>{E=e,O=Math.sin(e*mv)*1.5},e),x=!1,d.hidden=!0,document.body.classList.remove(`menu-on`)}async function dt(e=900){d.hidden=!1,document.body.classList.add(`menu-on`),d.classList.add(`is-transitioning`),E=1,x=!0,S=!0,me(),l.whoosh(),await ey(e=>{E=1-e,O=Math.sin(e*mv)},e),O=0,E=0,d.classList.remove(`is-transitioning`),ty(d,`mask-revealing`),it(),S=!1,M=performance.now()}async function ft(t){return S||!x?!1:(S=!0,t&&iy[t]&&t!==y&&(y=String(t),nt()),_e=!0,i(y),await ut(),ty(pv(`flash`),`go`),(l.gameOpen||l.boom)(),e.home(0),a(y),!0)}let pt={x:-200,y:-200,on:!1},mt={x:-200,y:-200};return addEventListener(`pointermove`,e=>{if(x&&C&&e.pointerType!==`touch`){if(!pt.on){mt.x=e.clientX,mt.y=e.clientY;for(let t of h.children)t.style.translate=`${e.clientX}px ${e.clientY}px`}Object.assign(pt,{x:e.clientX,y:e.clientY,on:!0}),h.classList.add(`is-visible`),!S&&!_v&&(ee=(e.clientX/innerWidth-.5)*37.4,j=(e.clientY/innerHeight-.5)*-33)}}),document.documentElement.addEventListener(`mouseleave`,()=>{h.classList.remove(`is-visible`),j=ee=0}),m.addEventListener(`pointerenter`,e=>e.pointerType!==`touch`&&h.classList.add(`is-enter`)),m.addEventListener(`pointerleave`,()=>h.classList.remove(`is-enter`)),m.onclick=pv(`play`).onclick=()=>ft(),addEventListener(`keydown`,e=>{if(x&&C&&!S&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!document.querySelector(`dialog[open], #account.on`)&&!e.target.closest?.(`input,select,textarea`))return e.preventDefault(),ot(_[(v(y)+(e.key===`ArrowRight`?1:-1)+_.length)%_.length]);e.key===`Enter`&&x&&C&&!document.querySelector(`dialog[open]`)&&!e.target.closest?.(`button,a`)&&ft()}),{preload:async function(e){if(nt(),ge(!0),me(),requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add(`live`))),l.unlock?.(),performance.getEntriesByType?.(`navigation`)[0]?.type===`back_forward`){e(()=>{}),pv(`preloader-count`)?.remove();let t=pv(`floating-logo`);t.style.transition=`none`,t.classList.add(`is-docked`),requestAnimationFrame(()=>{t.style.transition=``}),D=1,O=0,C=!0,S=!1,document.body.classList.add(`preload-complete`,`intro-ready`),d.classList.add(`mask-revealing`,`content-revealing`),M=performance.now();return}let t=0,n=.01,r=performance.now(),i=0,a=0;e(e=>{t=e});let o=performance.now(),s=_v?1:1550,c=pv(`preloader-value`);c.textContent=`1`,await new Promise(e=>{let u=d=>{let f=Math.max(0,Math.min(34,d-r));r=d;let p=Math.min(1,Math.max(0,(d-o)/s)),m=1-(1-p)**2.4,h=Math.min(m,.12+t*.88,1),_=f/s*1.45;n=Math.min(1,n+Math.min(_,(h-n)*(1-Math.exp(-f*.014))+(p>=1&&t>=1?_:0)));let v=Math.max(1,Math.min(100,Math.round(n*100)));v!==a&&(c.textContent=v,g.load(v/100),!_v&&v<100&&d-i>=55&&(i=d,l.loadTick?.(v/100)),a=v),D=n*n*.9,O=.35+n*.9,n<.999?requestAnimationFrame(u):(c.textContent=`100`,e())};requestAnimationFrame(u)}),_v||l.loadDone?.(),ey(e=>{O=1.25*(1-e),D=.9+e*.1},1300),pv(`preloader-count`).classList.add(`is-leaving`),pv(`floating-logo`).classList.add(`is-docked`),document.body.classList.add(`preload-complete`),setTimeout(()=>pv(`preloader-count`)?.remove(),500),C=!0,await gv(_v?0:60),await rt(),document.body.classList.add(`intro-ready`),M=performance.now(),S=!1,await gv(_v?0:120),it()},back:async function(){x||(o(),nt(),_e=!1,ge(!0),await dt())},play:ft,visit:async function(t,n=s,r){!S&&x&&(S=!0,d.classList.add(`is-transitioning`),await ey(e=>{1-e,O=e},300),t&&(e.world(t),document.body.classList.add(`login-on`)),r?.(),await ut(1e3),n())},home:async function(t){document.body.classList.remove(`login-on`),await dt(850),await ey(e=>{1-e},260),t?.(),e.world(null),nt(),ge(!0),await rt()},setRules:st,get rules(){return b},get size(){return y},get busy(){return S},get open(){return x},refresh:()=>x&&nt(),chip:()=>{pv(`chip`).textContent=u()||ay[b][y].chip},pick:e=>{iy[e]&&e!==y&&ot(e)}}}({S:Q,mode:X.game,news:()=>nn.cfg.news,sound:l6,preview:function(e){ox=rc(e),X.game!==ox.id&&(X.game=ox.id,rx(),cC?.host&&!cC.room.playing&&cC.room.rules!==ox.id&&U({t:`setup`,rules:ox.id})),Q.setDeckStyle(_8(ox.id)),Z=oc({n:ox.def,rnd:Math.random,rules:ox.id,mode:h8(ox.id)}),Q.clear(),Q.look(0,0),h5(o5(Z.n),0),e7(),Q.turn(-1,1),Y(`score`).hidden=!0,Y(`play-bar`).hidden=!0;let t=l5();t.hands[0]=[],Q.sync(t,{stagger:.006}),tx=null,nx(ox.id)},onMenu:aC,names:e=>o5(rc(e).def).map(e=>e.name),onPlay:e=>{nC||(X.game=e,rx())},onLogin:()=>sC.enter(),onArrive:e=>{if(history.pushState({in:1},``),Q.shake(.45),nC){let e=nC;nC=null,Q.setSpeed(1),e()}else h9(e)}}),sC=function({S:e,sound:t,note:n,local:r,onChange:i,onClose:a}){let o=t2(`login`),s=t2(`lg-form`),c=t2(`lg-title`),l=t2(`lg-user`),u=t2(`lg-pass`),d=t2(`lg-name`),f=t2(`lg-go`),p=t2(`lg-err`),m,h=`login`,g=r().char,_=!1,v=!1,y={login:[`আবার স্বাগতম`,`লগ ইন করে খেলতে নামো`,`লগ ইন`],signup:[`নতুন খেলোয়াড়`,`একটা চরিত্র বেছে নাও, নাম দাও`,`অ্যাকাউন্ট খুলি`],profile:[`তোমার প্রোফাইল`,`এই নামেই সবাই তোমাকে দেখবে`,`সেভ করি`]};function b(e){h=e,o.dataset.mode=e,p.textContent=``,m2(c,y[e][0]),t2(`lg-sub`).textContent=e===`profile`&&nn.me?.user?`@${nn.me.user}`:y[e][1],f.querySelector(`span`).textContent=y[e][2],u.autocomplete=e===`signup`?`new-password`:`current-password`,u.value=``,s.classList.remove(`swap`),s.offsetWidth,s.classList.add(`swap`),e!==`login`&&(d.value=e===`profile`?nn.me?.name||r().name:``,x(e===`profile`&&nn.me?nn.me.char:g,!0)),g2(l,[`runo_king`,`rafi_007`,`plus_ten`]),g2(d,[`রাফি`,`মিতু`,`কার্ড মাস্টার`]),t2(`lg-out`).hidden=!nn.me?.user}function x(e,n){g=e,m?.show(e),n||(t.special(),m.rush(.6)),o.style.setProperty(`--a`,lr[e].theme[0]),o.style.setProperty(`--b`,lr[e].theme[1]),[...t2(`lg-chars`).children].forEach(t=>t.setAttribute(`aria-checked`,t.dataset.c===e))}t2(`lg-chars`).append(...lt.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.dataset.c=e,t.setAttribute(`role`,`radio`),t.setAttribute(`aria-label`,lr[e].name),t.style.backgroundImage=`url(${hn(e)})`,t.onclick=()=>x(e),t}));let S=()=>{let e=m?.cat;if(!e)return;let t=document.activeElement===u;e.shut=+!!t,e.peek=t&&u.type===`text`};for(let e of[l,u,d])e.onfocus=e.onblur=()=>setTimeout(S),e.oninput=()=>{p.textContent=``,s.classList.remove(`bad`),t.tick(),m.toss(),m.cat.act(`toss`);let n=e.closest(`label`);n.classList.remove(`key`),n.offsetWidth,n.classList.add(`key`),e===u&&C()};let C=()=>{let e=Math.min(12,[...u.value].length),t=t2(`lg-dots`);for(;t.children.length<e;){let e=document.createElement(`i`);e.style.setProperty(`--c`,[`#d3202f`,`#1683c8`,`#f2c512`,`#23a04a`][t.children.length%4]),t.append(e)}for(;t.children.length>e;)t.lastChild.remove()};t2(`lg-eye`).onclick=()=>{u.type=u.type===`text`?`password`:`text`,t2(`lg-eye`).setAttribute(`aria-pressed`,u.type===`text`),u.focus(),S()};let w=t2(`lg-check`);async function T(e){if(_)return;_=!0,o.classList.add(`checking`),w.className=`deal-in`,t2(`lg-state`).textContent=`যাচাই হচ্ছে`,m.rush(1.6),m.cat.shut=0,document.activeElement!==document.body&&document.activeElement.blur();for(let e=0;e<4;e++)setTimeout(t.card,e*110);let n=new Promise(e=>setTimeout(()=>e({ok:!1,text:`সার্ভার সাড়া দিচ্ছে না। একটু পরে আবার চেষ্টা করো`}),12e3)),[r]=await Promise.all([Promise.race([e(),n]),r2(i2?120:650)]);r.ok?(w.className=`flip`,[0,1,2,3].forEach(e=>setTimeout(t.tick,e*85)),await r2(i2?80:380),w.className=`flip done`,t2(`lg-state`).textContent=`স্বাগতম, ${r.name}!`,t.win(),t.laugh(1.1),m.cheer(),i(r),await r2(i2?250:850),_=!1,o.classList.remove(`checking`),E()):(w.className=`fail`,t2(`lg-state`).textContent=`মেলেনি`,t.no(),t.cry(),m.cat.act(`hit`),m.cat.act(`cry`,2.2),await r2(i2?150:550),o.classList.remove(`checking`),w.className=``,_=!1,p.textContent=r.text,s.classList.add(`bad`),(r.field===`user`?l:r.field===`pass`?u:f).focus(),r.field===`pass`&&(u.value=``,C()))}H(`me`,e=>{v&&!_&&b(e.user?`profile`:h===`profile`?`login`:h)}),s.onsubmit=e=>{e.preventDefault(),p.textContent=``;let t=l.value.trim(),n=u.value;if(h===`profile`){let e=d.value.trim();return e?(i({name:e,char:g}),T(async()=>{let t=await _y({name:e,char:g});return t.ok&&nn.up&&U({t:`profile`,name:t.name,char:t.char}),t})):(p.textContent=`একটা নাম দাও`,d.focus())}if(!/^[a-zA-Z0-9_]{3,20}$/.test(t))return p.textContent=`ইউজারনেমে ৩ থেকে ২০টি ইংরেজি অক্ষর, সংখ্যা বা _ দাও`,s.classList.add(`bad`),l.focus();if(n.length<6)return p.textContent=`পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে`,s.classList.add(`bad`),u.focus();T(async()=>{let e=h===`login`?await hy({user:t,pass:n}):await gy({user:t,pass:n,name:d.value.trim()||t,char:g});return e.ok&&st(e),e})},t2(`lg-guest`).onclick=()=>b(`profile`),t2(`lg-swap`).onclick=()=>b(h===`login`?`signup`:`login`),t2(`lg-out`).onclick=async()=>{await e2().catch(()=>{}),st(null),nr(),n(`লগ আউট হয়েছে`),b(`login`)},t2(`lg-back`).onclick=()=>E();function E(){v&&!_&&(v=!1,o.classList.remove(`on`),[l,d].forEach(e=>clearTimeout(h2.get(e))),a())}return{async warm(){m||(m=l2(e),m.show(g),await e.compile(m))},get world(){return m},get open(){return v},close:E,enter(){g=nn.me?.char||r().char,x(g,!0),v=!0,o.classList.add(`on`),b(nn.me?.user?`profile`:`login`),(nn.lan.length||location.protocol===`http:`)&&(t2(`lg-tip`).hidden=!1)}}}({S:Q,sound:l6,note:ax,local:()=>X,onClose:()=>oC.home(),onChange:e=>{X.name=e.name,X.char=e.char,rx(),rw()}}),cC=function({note:e,sound:t,size:n,mode:r=()=>void 0,rules:i=()=>`normal`,min:a=2,stepper:o={key:`size`,list:[2,3,4,5,6,7],label:e=>`${e} জন`},steppers:s=[o],gameName:c=null}){let l=a6(`d-room`),u=a6(`room-body`),d=null,f=null,p=[],m=null,h=0,g=6e4,_=new Set,v=``,y=()=>!nn.up&&(e(`রুম সার্ভার পাওয়া যাচ্ছে না। ইন্টারনেট বা ওয়াইফাই দেখে আবার চেষ্টা করো।`),!0),b=()=>/^(localhost|127\.|\[::1\])/.test(location.hostname)?nn.lan[0]:location.origin+`/runo-cards/`.replace(/\/$/,``);function x(e){d=e,t.tick(),l.open||l.showModal(),U({t:`near`,on:e===`join`}),C()}function S(){l.open&&l.close()}l.addEventListener(`close`,()=>{U({t:`near`,on:!1}),m&&=(U({t:`cancel`}),null),d=null}),a6(`room-x`).onclick=a6(`room-back`).onclick=S;function C(){if(d){if(l.dataset.view=m?`wait`:d===`join`?`join`:f?`lobby`:d,a6(`room-mic`).hidden=!f,m)return k();if(d===`join`)return O();if(f)return w()}}function w(){let e=f.host===nn.me?.uid,n=Math.max(f.size,f.players.length),r=[];if(a6(`room-title`).textContent=e?`তোমার রুম`:`${f.players.find(e=>e.uid===f.host)?.name||``}-এর রুম`,e){let e=b(),n=J(`div`,`code`);[...f.code].forEach((e,t)=>{let r=J(`span`,``,e);r.style.animationDelay=t*45+`ms`,n.append(r)}),f.code===v&&n.classList.add(`still`),v=f.code;let i=J(`div`,`ring`);i.id=`ring`,i.innerHTML=`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle cx="22" cy="22" r="19" pathLength="100"/></svg><b></b>`;let a=J(`div`,`acts`,s6(`main`,`শেয়ার করো`,async()=>{let t=e?`${e}/?room=${f.code}`:``,n=`RUNO কার্ডস খেলি! কোড: ${f.code}${t?`
`+t:``}`;if(navigator.share)try{await navigator.share({title:`RUNO`,text:n})}catch{}else D(n)}),s6(``,`কোড কপি`,()=>D(f.code)),s6(``,`নতুন কোড`,()=>{t.tick(),U({t:`code`})})),o=J(`div`,`code-box`,J(`small`,``,`রুমের কোড, ৬০ সেকেন্ড চলবে`),J(`div`,`code-row`,n,i),a),s=e?J(`div`,`qr`):null;s&&(s.innerHTML=i6(`${e}/?room=${f.code}`,{border:1,blackColor:`#0a0a0a`,whiteColor:`#fff`}),s.append(J(`small`,``,e.replace(/^https?:\/\//,``)))),r.push(J(`div`,`room-top`,o,s)),f.asks.length&&r.push(J(`div`,`asks`,...f.asks.map(e=>J(`div`,`ask`,c6(e.char),J(`span`,``,J(`b`,``,e.name),` ঢুকতে চায়`),s6(`no`,`না`,()=>U({t:`answer`,uid:e.uid,yes:!1})),s6(`main`,`ঢুকতে দাও`,()=>{t.uno(),U({t:`answer`,uid:e.uid,yes:!0})})))))}let i=J(`div`,`seats`);for(let t=0;t<n;t++){let n=f.players[t];if(!n){i.append(J(`div`,`seat-card empty`,J(`i`,`face`),J(`b`,``,f.bots?`বট`:`খালি`),J(`small`,``,f.bots?`কেউ না এলে খেলবে`:`অপেক্ষা…`)));continue}let r=J(`div`,`seat-card`+(n.on?``:` off`)+(_.has(n.uid)?` still`:``),c6(n.char),J(`b`,``,n.name),J(`small`,``,n.uid===f.host?`হোস্ট`:n.uid===nn.me?.uid?`তুমি`:n.on?`তৈরি`:`সংযোগ গেছে`));if(e&&n.uid!==f.host){let e=s6(`kick`,`×`,()=>U({t:`kick`,uid:n.uid}));e.setAttribute(`aria-label`,`${n.name}-কে বের করো`),r.append(e)}i.append(r),_.add(n.uid)}if(c&&r.push(J(`p`,`room-game`,`খেলা: `,J(`b`,``,c(f.rules)))),r.push(i),e){let e=s.map(e=>{let t=typeof e.list==`function`?e.list(f):e.list,n=f[e.key],r=t.indexOf(n),i=n=>U({t:`setup`,[e.key]:t[Math.max(0,Math.min(t.length-1,r+n))]}),a=J(`div`,`step`,s6(``,`−`,()=>i(-1)),J(`b`,``,o6(e.label(n))),s6(``,`+`,()=>i(1)));return a.firstChild.disabled=r<=0||e.key===`size`&&n<=f.players.length,a.lastChild.disabled=r>=t.length-1,a.firstChild.setAttribute(`aria-label`,`কমাও`),a.lastChild.setAttribute(`aria-label`,`বাড়াও`),a}),t=Object.assign(document.createElement(`input`),{type:`checkbox`,checked:f.bots,onchange:e=>U({t:`setup`,bots:e.target.checked})}),n=s6(`main go`,`খেলা শুরু`,()=>{U({t:`start`})});n.disabled=!f.bots&&f.players.length<a,r.push(J(`div`,`room-foot`,...e,J(`label`,``,t,`খালি আসনে বট`),s6(``,`রুম ছাড়ি`,E),n))}else r.push(J(`div`,`room-foot`,J(`p`,`dots`,`হোস্ট শুরু করলেই খেলা খুলবে`),s6(``,`রুম ছাড়ি`,E)));u.replaceChildren(...r),T()}function T(){let e=a6(`ring`);if(!e)return;let t=Math.max(0,h-performance.now()),n=Math.ceil(t/1e3),r=e.closest(`.code-box`);e.querySelector(`b`).textContent=o6(n),e.querySelectorAll(`circle`)[1].style.strokeDashoffset=100-t/g*100,r.classList.toggle(`late`,n<=10&&n>0),r.classList.toggle(`dead`,!n),r.querySelector(`small`).textContent=n?`রুমের কোড, ৬০ সেকেন্ড চলবে`:`কোডের মেয়াদ শেষ। নতুন কোড নাও`}setInterval(T,200);function E(){U({t:`leave`}),f=null,S()}async function D(n){try{await navigator.clipboard.writeText(n)}catch{let e=Object.assign(document.createElement(`textarea`),{value:n});l.append(e),e.select(),document.execCommand(`copy`),e.remove()}e(`কপি হয়েছে`),t.tick()}function O(){if(a6(`room-title`).textContent=`জয়েন রুম`,!a6(`code-in`)){let n=Object.assign(document.createElement(`input`),{id:`code-in`,inputMode:`numeric`,autocomplete:`one-time-code`,maxLength:6,ariaLabel:`৬ সংখ্যার কোড`}),r=J(`div`,`cells`,...Array.from({length:6},()=>J(`span`))),i=()=>{let e=n.value=n.value.replace(/[০-৯]/g,e=>`০১২৩৪৫৬৭৮৯`.indexOf(e)).replace(/\D/g,``).slice(0,6);[...r.children].forEach((t,n)=>{e[n]&&t.textContent!==e[n]&&(t.classList.remove(`in`),t.offsetWidth,t.classList.add(`in`)),t.textContent=e[n]||``,t.classList.toggle(`at`,n===e.length)}),r.classList.remove(`bad`),o.disabled=e.length<6},a=()=>{n.value.length===6&&!y()&&U({t:`join`,code:n.value})},o=s6(`main`,`জয়েন রিকোয়েস্ট পাঠাও`,a);o.disabled=!0,n.oninput=()=>{t.tick(),i(),n.value.length===6&&a()},n.onkeydown=e=>{e.key===`Enter`&&a()},n.setCode=e=>{n.value=e,i(),a()};let s=s6(``,`পেস্ট`,async()=>{try{n.value=await navigator.clipboard.readText(),n.oninput()}catch{n.focus(),e(`কোডের ঘরে চেপে ধরে পেস্ট করো`)}});u.replaceChildren(J(`div`,`join`,J(`section`,``,J(`h3`,``,`কাছাকাছি রুম`),J(`div`,`radar`,J(`i`),J(`i`),J(`i`)),Object.assign(J(`div`,`near`),{id:`near`})),J(`section`,``,J(`h3`,``,`কোড দিয়ে`),J(`label`,`code-in`,n,r),J(`div`,`acts`,o,s),Object.assign(J(`p`,`err`),{id:`join-err`})))),i(),matchMedia(`(pointer:fine)`).matches&&n.focus()}a6(`own-room`)?.remove(),f&&(u.prepend(J(`div`,`own-room`,J(`span`,``,f.host===nn.me?.uid?`তোমার নিজের রুম খোলা আছে`:`তুমি এখন একটা রুমে আছো`),Object.assign(s6(``,`রুমে ফিরে যাও`,()=>{d=`lobby`,C()}),{}))),u.firstChild.id=`own-room`),a6(`near`).replaceChildren(...p.length?p.map(e=>{let t=s6(`near-room`,``,()=>{y()||U({t:`join`,id:e.id})});return t.append(c6(e.char),J(`span`,``,J(`b`,``,`${e.name}-এর রুম`),J(`small`,``,`${o6(e.count)}/${o6(e.size)} জন`)),J(`em`,``,`ঢুকি`)),t}):[J(`p`,`none`,nn.up?`একই ওয়াইফাই বা হটস্পটে কেউ রুম খুললে এখানে নিজে থেকেই চলে আসবে।`:`সার্ভারে যুক্ত হচ্ছে…`)])}function k(){a6(`room-title`).textContent=`অনুমতির অপেক্ষা`,u.replaceChildren(J(`div`,`wait`,J(`div`,`deal`,J(`i`),J(`i`),J(`i`),J(`i`)),J(`p`,`dots`,`${m}-কে রিকোয়েস্ট পাঠানো হয়েছে`),s6(``,`বাতিল`,()=>{U({t:`cancel`}),m=null,C()})))}return H(`room`,n=>{let r=!f||f.id!==n.id,i=n.asks.length>(f?.asks.length||0);r&&(_=new Set,d===`join`&&(d=`lobby`)),f=n,h=performance.now()+n.left,g=n.life,m=null,i&&(t.special(),l.open||e(`${n.asks.at(-1).name} রুমে ঢুকতে চায়`)),!n.playing&&r&&!l.open&&document.body.matches(`.intro-ready.menu-on`)?x(`lobby`):C()}),H(`near`,e=>{p=e.rooms,d===`join`&&!f&&!m&&O()}),H(`asked`,e=>{m=e.name,C()}),H(`joined`,()=>{t.uno()}),H(`denied`,n=>{if(m=null,t.no(),l.open){C();let e=a6(`join-err`);if(e){e.textContent=n.text;let t=l.querySelector(`.cells`);t.classList.remove(`bad`),t.offsetWidth,t.classList.add(`bad`)}}else e(n.text)}),H(`closed`,t=>{f=null,S(),e(t.text)}),H(`left`,()=>{f=null}),H(`note`,t=>e(t.text)),H(`me`,()=>{f=null,C(),d===`join`&&U({t:`near`,on:!0})}),H(`down`,()=>{f=null,m=null,C(),l.open&&l.dataset.view!==`join`&&S()}),H(`start`,S),{create(){y()||(f?x(`lobby`):U({t:`create`,size:n(),mode:r(),rules:i()}))},join(e){x(`join`),e&&a6(`code-in`)?.setCode(e)},lobby(){f&&x(`lobby`)},leave:E,get room(){return f},get view(){return l.open?d:null},get host(){return!!f&&f.host===nn.me?.uid}}}({note:ax,sound:l6,size:()=>rc(X.game).def,mode:()=>h8(X.game),rules:()=>X.game,min:2,gameName:e=>rc(e).name,steppers:[{key:`size`,list:e=>{let t=ac(e.rules);return Array.from({length:t.max-t.min+1},(e,n)=>t.min+n)},label:e=>`${e} জন`},{key:`mode`,list:e=>rc(e.rules).modes,label:e=>e>=100?`${e} পয়েন্ট`:`${e} দান`}]}),lC=function({net:e,on:t,send:n,note:r,onChange:i=()=>{}}){let a=new Map,o=null,s=null,c=!1,l=!0,u=null,d=null,f=(()=>{try{return JSON.parse(localStorage.getItem(a8))||{}}catch{return{}}})();f.volume??=1,f.speaker??=!0,f.members??={};let p=()=>{try{localStorage.setItem(a8,JSON.stringify(f))}catch{}},m=new Map,h=()=>e.me?.uid,g=()=>!!(window.RTCPeerConnection&&navigator.mediaDevices?.getUserMedia);function _(e){let t=a.get(e),n=f.members[e]||{};t?.audio&&(t.audio.volume=Math.max(0,Math.min(1,f.volume*(n.volume??1))),t.audio.muted=!f.speaker||!!n.muted)}function v(){u&&u.state===`suspended`&&u.resume().catch(()=>{});for(let e of a.values())e.audio&&e.audio.paused&&e.audio.play().catch(()=>{})}addEventListener(`pointerdown`,v,{passive:!0});function y(e){try{(u??=new AudioContext).state===`suspended`&&u.resume();let t=u.createAnalyser();t.fftSize=256,u.createMediaStreamSource(e).connect(t);let n=new Uint8Array(t.fftSize);return()=>{t.getByteTimeDomainData(n);let e=0;for(let t of n)e=Math.max(e,Math.abs(t-128));return e/128}}catch{return()=>0}}function b(e){let t=a.get(e);if(t){a.delete(e);try{t.pc.close()}catch{}t.audio?.remove()}}function x(e){let t=e.pc.getTransceivers().find(e=>e.receiver.track?.kind===`audio`||e.sender.track?.kind===`audio`);return t?t.direction=`sendrecv`:t=e.pc.addTransceiver(`audio`,{direction:`sendrecv`}),t}async function S(e,t=!1){let r=a.get(e);if(r&&!r.making){r.making=!0;try{let i=x(r),a=s?.getAudioTracks()[0]||null;i.sender.track!==a&&await i.sender.replaceTrack(a).catch(()=>{});let o=await r.pc.createOffer(t?{iceRestart:!0}:void 0);if(r.pc.signalingState!==`stable`)return;await r.pc.setLocalDescription(o),n({t:`rtc`,to:e,data:{sdp:r.pc.localDescription.toJSON()}})}catch(e){console.warn(`voice offer`,e)}finally{r.making=!1}}}function C(e){b(e);let t=new RTCPeerConnection({iceServers:i8}),r={pc:t,queue:[],level:()=>0,making:!1,polite:String(h())>String(e)};return a.set(e,r),t.onicecandidate=t=>{t.candidate&&n({t:`rtc`,to:e,data:{ice:t.candidate.toJSON()}})},t.ontrack=t=>{let n=t.streams[0]||new MediaStream([t.track]);r.audio??=Object.assign(document.createElement(`audio`),{autoplay:!0,playsInline:!0}),r.audio.srcObject=n,r.audio.isConnected||document.body.append(r.audio),_(e),r.audio.play().catch(()=>{}),r.level=y(n)},t.onconnectionstatechange=()=>{t.connectionState===`failed`&&a.get(e)?.pc===t&&!r.polite&&S(e,!0),i()},r}t(`rtc`,async e=>{if(!l||!o||!m.has(e.from))return;let t=e.data||{};try{let r=a.get(e.from);if(t.sdp){r||=C(e.from);let i=t.sdp.type===`offer`&&(r.making||r.pc.signalingState!==`stable`);if(i&&!r.polite)return;i&&await r.pc.setLocalDescription({type:`rollback`}).catch(()=>{}),await r.pc.setRemoteDescription(t.sdp);for(let e of r.queue.splice(0))await r.pc.addIceCandidate(e).catch(()=>{});if(t.sdp.type===`offer`){let t=x(r),i=s?.getAudioTracks()[0]||null;t.sender.track!==i&&await t.sender.replaceTrack(i).catch(()=>{}),await r.pc.setLocalDescription(await r.pc.createAnswer()),n({t:`rtc`,to:e.from,data:{sdp:r.pc.localDescription.toJSON()}})}}else t.ice&&((r||=C(e.from)).pc.remoteDescription?await r.pc.addIceCandidate(t.ice).catch(()=>{}):r.queue.push(t.ice))}catch(e){console.warn(`voice rtc`,e)}});function w(){let e=h();if(!l||!o||!e||!g()){for(let e of[...a.keys()])b(e);return i()}for(let e of[...a.keys()])m.get(e)?.on||b(e);for(let[t,n]of m)n.on&&!a.has(t)&&String(e)<String(t)&&(C(t),S(t));i()}t(`room`,e=>{let t=new Map(m);o=e.id,m.clear();for(let n of e.players)n.uid!==h()&&(m.set(n.uid,{uid:n.uid,name:n.name,char:n.char,on:n.on,mic:!!n.mic}),t.get(n.uid)?.on===!1&&n.on&&b(n.uid));c&&n({t:`voice`,on:!0}),w()}),t(`voice`,e=>{let t=m.get(e.uid);t&&(t.mic=e.on,e.gone&&(m.delete(e.uid),b(e.uid)),v(),i())});let T=()=>{o=null,m.clear(),E(!1,!0),w()};for(let e of[`left`,`closed`,`down`])t(e,T);t(`cfg`,e=>{!(l=e.voice!==!1)&&c&&E(!1),w()});async function E(e,t){if(e===c)return c;if(e){if(!l)return r(`অ্যাডমিন এখন ভয়েস চ্যাট বন্ধ রেখেছে`),!1;if(!o)return r(`রুমে বন্ধুদের সঙ্গে খেলার সময় কথা বলা যাবে`),!1;if(!g())return r(isSecureContext?`এই ব্রাউজারে মাইক চালানো যাচ্ছে না`:`মাইক শুধু https ঠিকানায় (বা localhost-এ) চলে`),!1;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return r(`মাইকের অনুমতি পাওয়া যায়নি — ব্রাউজার সেটিংসে Allow দাও`),!1}d=y(s),v()}else s?.getTracks().forEach(e=>e.stop()),s=null,d=null;c=e;let u=s?.getAudioTracks()[0]||null;for(let[e,t]of a){let n=x(t);await n.sender.replaceTrack(u).catch(()=>{}),c&&n.currentDirection!==`sendrecv`&&n.currentDirection!==`sendonly`&&S(e)}return t||r(c?`মাইক চালু হয়েছে`:`মাইক বন্ধ`),(!t||o)&&n({t:`voice`,on:c}),i(),c}return{get mic(){return c},get speaker(){return f.speaker},get volume(){return f.volume},get inRoom(){return!!o},get enabled(){return l},members:()=>[...m.values()].map(e=>({...e,muted:!!f.members[e.uid]?.muted,volume:f.members[e.uid]?.volume??1,linked:a.get(e.uid)?.pc.connectionState===`connected`})),level:e=>e===`me`?d?.()||0:a.get(e)?.level()||0,setMic:E,toggleMic:()=>E(!c),setVolume(e){f.volume=Math.max(0,Math.min(1,e)),p();for(let e of a.keys())_(e);i()},setSpeaker(e){f.speaker=!!e,p();for(let e of a.keys())_(e);v(),i()},setMember(e,t){f.members[e]={...f.members[e],...t},p(),_(e),i()}}}({net:nn,on:H,send:U,note:ax,onChange:()=>{uC?.paint(),dC()}}),uC=function({voice:e,sound:t,note:n,online:r}){let i=e=>document.getElementById(e),a=i(`voice`),o=i(`d-voice`);a.innerHTML=`<button id="v-mic" class="vb" type="button"></button><button id="v-spk" class="vb" type="button"></button>
    <span class="vol"><button id="v-down" class="vb sm" type="button" aria-label="আওয়াজ কমাও">${s8(o8.minus)}</button><b id="v-pct"></b><button id="v-up" class="vb sm" type="button" aria-label="আওয়াজ বাড়াও">${s8(o8.plus)}</button></span>
    <span id="v-people"></span><button id="v-more" class="vb sm" type="button" aria-label="ভয়েস সেটিংস">${s8(o8.more)}</button>`;let s=+(localStorage.getItem(`runo-vol`)??1),c=()=>e.inRoom?e.volume:s;function l(n){s=n=Math.round(Math.max(0,Math.min(1,n))*10)/10;try{localStorage.setItem(`runo-vol`,n)}catch{}t.volume(n),e.setVolume(n),u()}t.volume(s);function u(){let t=e.inRoom&&r();a.classList.toggle(`live`,t),a.classList.toggle(`talking`,e.mic),i(`v-mic`).innerHTML=s8(e.mic?o8.mic:o8.micOff),i(`v-mic`).classList.toggle(`on`,e.mic),i(`v-mic`).setAttribute(`aria-label`,e.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`),i(`v-spk`).innerHTML=s8(e.speaker?o8.spk:o8.spkOff),i(`v-spk`).classList.toggle(`off`,!e.speaker),i(`v-spk`).setAttribute(`aria-label`,e.speaker?`সবার আওয়াজ বন্ধ`:`সবার আওয়াজ চালু`),i(`v-pct`).textContent=Math.round(c()*100)+`%`;let s=t?e.members():[];i(`v-people`).replaceChildren(...s.slice(0,4).map(t=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`vp`+(t.muted?` muted`:``)+(t.mic?` mic`:``)+(t.on?``:` away`),r.dataset.uid=t.uid,r.style.backgroundImage=`url(${hn(t.char)})`,r.title=t.name,r.setAttribute(`aria-label`,`${t.name}: ${t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`}`),r.onclick=()=>{e.setMember(t.uid,{muted:!t.muted}),n(`${t.name}: ${t.muted?`আওয়াজ চালু`:`আওয়াজ বন্ধ`}`)},r}),...s.length>4?[Object.assign(document.createElement(`i`),{textContent:`+`+(s.length-4)})]:[]),o.open&&d()}function d(){let t=e.inRoom?e.members():[];i(`vd-mic`).checked=e.mic,i(`vd-spk`).checked=e.speaker,i(`vd-vol`).value=Math.round(c()*100),i(`vd-vol-v`).textContent=i(`vd-vol`).value+`%`,i(`vd-list`).replaceChildren(...t.length?t.map(t=>{let n=document.createElement(`div`);n.className=`vd-row`+(t.on?``:` away`),n.innerHTML=`<i class="face" style="background-image:url(${hn(t.char)})"></i><span><b></b><small>${t.on?t.mic?t.linked?`কথা বলছে · মাইক চালু`:`যুক্ত হচ্ছে…`:`মাইক বন্ধ`:`অফলাইন`}</small></span>
        <input type="range" min="0" max="100" step="5" aria-label="আওয়াজ"><button type="button" class="vb sm"></button>`,n.querySelector(`b`).textContent=t.name;let r=n.querySelector(`input`),i=n.querySelector(`button`);return r.value=Math.round(t.volume*100),r.oninput=()=>e.setMember(t.uid,{volume:r.value/100}),i.innerHTML=s8(t.muted?o8.spkOff:o8.spk),i.classList.toggle(`off`,t.muted),i.setAttribute(`aria-label`,t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`),i.onclick=()=>e.setMember(t.uid,{muted:!t.muted}),n}):[Object.assign(document.createElement(`p`),{className:`none`,textContent:`রুমে বন্ধুদের সঙ্গে খেলার সময় এখানে সবাইকে দেখা যাবে।`})])}return i(`v-mic`).onclick=async()=>{await e.toggleMic(),u()},i(`v-spk`).onclick=()=>{e.setSpeaker(!e.speaker),e.inRoom||t.mute(!e.speaker),n(e.speaker?`স্পিকার চালু`:`স্পিকার বন্ধ`),u()},i(`v-down`).onclick=()=>l(c()-.1),i(`v-up`).onclick=()=>l(c()+.1),i(`v-more`).onclick=()=>{d(),o.showModal()},i(`vd-x`).onclick=i(`vd-ok`).onclick=()=>o.close(),i(`vd-mic`).onchange=async t=>{t.target.checked=await e.setMic(t.target.checked),u()},i(`vd-spk`).onchange=n=>{e.setSpeaker(n.target.checked),e.inRoom||t.mute(!n.target.checked),u()},i(`vd-vol`).oninput=e=>l(e.target.value/100),setInterval(()=>{if(e.inRoom&&!document.hidden){a.style.setProperty(`--me`,e.mic?Math.min(1,e.level(`me`)*3).toFixed(2):0);for(let t of a.querySelectorAll(`.vp`))t.style.setProperty(`--lv`,Math.min(1,e.level(t.dataset.uid)*3).toFixed(2))}},100),u(),{paint:u}}({voice:lC,sound:l6,note:ax,online:()=>!!cC.room});function dC(){let e=Y(`room-mic`);e.classList.toggle(`on`,lC.mic),e.innerHTML=lC.mic?`<svg viewBox="0 0 24 24"><path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/></svg>`:`<svg viewBox="0 0 24 24"><path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M12 17v3.5M4 4l16 16"/></svg>`,e.setAttribute(`aria-label`,lC.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`)}Y(`room-mic`).onclick=()=>lC.toggleMic(),dC();function fC(){X.name=`তুমি`,X.char=`shark`,X.pic=null,rx(),gS(),rw(),oC.open&&!oC.busy&&oC.refresh()}var pC=function({note:e,sound:t,net:n,onEdit:r,onRules:i,onTheme:a,onLogout:o,onClose:s}){let c=document.getElementById(`account`),l=!1,u=null;n.on(`stats`,e=>{u=e,l&&f()});function d(e){let t=(e.round_wins||0)*20+(e.rounds||0)*6+(e.solo_wins||0)*4+(e.solo||0),n=Math.floor(Math.sqrt(t/40))+1,r=40*(n-1)**2,i=40*n**2;return{l:n,p:Math.min(1,(t-r)/(i-r))}}function f(){let t=n.net.me||{},r=u||{},i=t.char||`shark`,a=d(r),o=(r.games||0)+(r.solo||0),s=(r.wins||0)+(r.solo_wins||0),l=o?Math.round(s/o*100):0,f=r.since?new Date(r.since).toLocaleDateString(`bn-BD`,{year:`numeric`,month:`long`}):``;c.innerHTML=`
      <header class="ac-top"><button type="button" class="dback" id="ac-back" aria-label="মেনুতে ফিরে যাও">${d8}</button><h1>প্রোফাইল</h1><button type="button" class="ac-edit" id="ac-edit">এডিট</button></header>
      <div class="ac-body">
        <section class="ac-left">
          <div class="ac-head"><i class="face" style="background-image:url(${hn(i)})"></i><div><h2></h2><p>@<span class="u"></span>${t.admin?` <em>অ্যাডমিন</em>`:``}</p></div></div>
          <article class="pcard" style="--c:${lr[i]?.theme[0]||`#e8172e`};--d:${lr[i]?.theme[1]||`#7d0713`}">
            <div class="pc-top"><b>RUNO</b><small>PLAYER CARD</small><span>লেভেল ${c8(a.l)}</span></div>
            <img src="${hn(i)}" alt="">
            <div class="pc-name"></div>
            <div class="pc-bar"><i style="width:${Math.round(a.p*100)}%"></i></div>
            <div class="pc-row"><span><small>কয়েন</small><b>${l8(r.coins??0)}</b></span><span><small>র‍্যাঙ্ক</small><b>#${c8(r.rank||`—`)}</b></span><span><small>জয়</small><b>${c8(s)}</b></span></div>
            <div class="pc-foot">${f?`যোগ দিয়েছে `+f:``}</div>
          </article>
        </section>
        <section class="ac-right">
          <div class="stats">
            ${[[`এখনকার কয়েন`,l8(r.coins??0),`gold`],[`মোট জেতা কয়েন`,l8(r.won||0),`up`],[`হারানো কয়েন`,l8(r.lost||0),`down`],[`ম্যাচ জয়`,c8(r.wins||0)],[`খেলা ম্যাচ`,c8(r.games||0)],[`রাউন্ড জয়`,`${c8(r.round_wins||0)}/${c8(r.rounds||0)}`],[`জয়ের হার`,c8(l)+`%`],[`সেরা জেতা`,l8(r.best||0)],[`বটের সঙ্গে`,`${c8(r.solo_wins||0)}/${c8(r.solo||0)}`]].map(([e,t,n])=>`<div class="stat ${n||``}"><small>${e}</small><b>${t}</b></div>`).join(``)}
          </div>
          <h3>অ্যাকাউন্ট</h3>
          <div class="group">
            <button type="button" class="gi" data-a="edit">${u8(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`)}<span>নাম ও চরিত্র বদলাও</span>${f8}</button>
            <button type="button" class="gi" data-a="pass">${u8(`<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>`)}<span>পাসওয়ার্ড বদলাও</span>${f8}</button>
            <form class="pass" hidden><input type="password" name="o" placeholder="পুরোনো পাসওয়ার্ড" autocomplete="current-password"><input type="password" name="n" placeholder="নতুন পাসওয়ার্ড (৬+)" autocomplete="new-password"><button class="main" type="submit">সেভ</button></form>
          </div>
          <h3>পছন্দ</h3>
          <div class="group">
            <button type="button" class="gi" data-a="theme">${u8(`<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/>`)}<span>থিম, শব্দ ও সেটিংস</span>${f8}</button>
            <button type="button" class="gi" data-a="rules">${u8(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`)}<span>খেলার নিয়ম</span>${f8}</button>
            ${t.admin?`<button type="button" class="gi" data-a="admin">${u8(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`)}<span>অ্যাডমিন প্যানেল</span>${f8}</button>`:``}
          </div>
          <div class="group"><button type="button" class="gi out" data-a="out">${u8(`<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M14 8l4 4-4 4M18 12H9"/>`)}<span>লগ আউট</span></button></div>
        </section>
      </div>`,c.querySelector(`.ac-head h2`).textContent=t.name||``,c.querySelector(`.u`).textContent=t.user||``,c.querySelector(`.pc-name`).textContent=t.name||``,c.querySelector(`#ac-back`).onclick=()=>{m(),history.state?.in&&history.back()},c.querySelector(`#ac-edit`).onclick=()=>p(`edit`),c.querySelectorAll(`.gi`).forEach(e=>{e.onclick=()=>p(e.dataset.a)});let h=c.querySelector(`form.pass`);h.onsubmit=async t=>{t.preventDefault();let n=h.querySelector(`button`);n.disabled=!0;try{await(await cn(async()=>{let{fbChangePassword:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbChangePassword:e}},[])).fbChangePassword(h.o.value,h.n.value),e(`পাসওয়ার্ড বদলানো হয়েছে`),h.hidden=!0,h.reset()}catch(t){e(t.message||`পাসওয়ার্ড বদলানো গেল না`)}n.disabled=!1}}async function p(s){if(t.tick(),s===`edit`&&(m(!0),r()),s===`pass`){let e=c.querySelector(`form.pass`);e.hidden=!e.hidden,e.hidden||e.o.focus()}if(s===`theme`&&a(),s===`rules`&&i(),s===`admin`&&(location.href=`/runo-cards/admin/`),s===`out`){u=null,o();try{await(await cn(async()=>{let{fbLogout:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbLogout:e}},[])).fbLogout()}catch{}n.setFirebaseAuth(null),n.logout(),e(`লগ আউট হয়েছে`),m()}}function m(e=!1){l&&(l=!1,c.classList.remove(`on`),e?(c.classList.remove(`behind`),setTimeout(()=>{l||(c.hidden=!0)},400)):(c.classList.add(`behind`),s(()=>{l||(c.classList.remove(`behind`),c.hidden=!0)})))}return{peek(){c.hidden=!1,f(),n.send({t:`stats`}),c.classList.remove(`on`),c.classList.add(`behind`)},open(){l=!0,c.hidden?(c.hidden=!1,f(),n.send({t:`stats`}),requestAnimationFrame(()=>c.classList.add(`on`))):(c.classList.add(`on`),c.classList.remove(`behind`))},close:m,get open_(){return l}}}({note:ax,sound:l6,net:nt,onEdit:()=>mC(),onRules:()=>Y(`d-rules`).showModal(),onTheme:()=>tC(),onLogout:fC,onClose:e=>oC.home(e)});async function mC(){await sC.warm(),oC.open?(history.pushState({in:1},``),oC.visit(sC.world)):(Q.world(sC.world),document.body.classList.add(`login-on`),sC.enter())}function hC(){nn.me?.user?(history.pushState({in:1},``),oC.visit(null,()=>pC.open(),()=>pC.peek())):mC()}var gC=!1;function _C(e){let t=Y(`d-sheet`);t.open&&!gC&&(gC=!0,t.classList.add(`closing`),setTimeout(()=>{t.classList.remove(`closing`),t.open&&t.close(),gC=!1,e?.()},290))}Y(`m-menu`).onclick=function(){let e=Y(`d-sheet`);if(e.open||gC)return;let t=(e,t,n,r=``)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`sh-item `+r,i.innerHTML=`<svg viewBox="0 0 24 24">${e}</svg><span></span>`,i.querySelector(`span`).textContent=t,i.onclick=()=>_C(n),i},n=nn.me;Y(`sheet-list`).replaceChildren(t(`<path d="M7 4.5v15l12-7.5z"/>`,`টেবিলে খেলো`,()=>Y(`portal`).click(),`hot`),t(`<path d="M12 5v14M5 12h14"/>`,cC.room?`আমার রুম`:`রুম তৈরি`,()=>cC.create()),t(`<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4"/>`,`জয়েন রুম`,()=>cC.join()),t(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`,n?.user?`প্রোফাইল · ${n.name}`:`লগ ইন / প্রোফাইল`,hC),t(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`,`নিয়ম`,()=>Y(`d-rules`).showModal()),t(`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,`সেটিংস ও থিম`,tC),t(`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>`,X.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`,()=>Y(`m-sound`).click()),t(`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,`ফুল স্ক্রিন`,()=>Y(`m-full`).click()),...fw&&!mw()?[t(`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,`অ্যাপ ইনস্টল করো`,()=>Y(`s-install`).click())]:[],...n?.admin?[t(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`,`অ্যাডমিন প্যানেল`,()=>{location.href=`/runo-cards/admin/`},`admin`)]:[]),e.classList.remove(`closing`),e.showModal()},Y(`sh-x`).onclick=()=>_C(),Y(`d-sheet`).oncancel=e=>{e.preventDefault(),_C()},Y(`d-sheet`).addEventListener(`click`,e=>{e.target===Y(`d-sheet`)&&_C()});function ew(){oC.open||($=null,e9(),oC.back())}function tw(){if(pC.open_)return pC.close();if(sC.open)return sC.close();tS()&&($?Y(`d-leave`).showModal():ew())}Y(`l-stay`).onclick=()=>Y(`d-leave`).close(),Y(`l-go`).onclick=()=>{Y(`d-leave`).close(),cC.leave(),ew()},Y(`back`).onclick=tw;var nw=0;addEventListener(`popstate`,()=>{let e=[...document.querySelectorAll(`dialog[open]`)].pop();e&&e.id!==`d-end`&&e.id!==`d-bid`?(e.id===`d-sheet`?_C():e.close(),history.pushState({in:1},``)):pC.open_||sC.open||tS()?($&&history.pushState({in:1},``),tw()):performance.now()-nw>2500?(nw=performance.now(),history.pushState({menu:1},``),ax(`বের হতে আবার Back চাপো`)):history.back()});function rw(){let e=!!nn.me?.user;Y(`m-name`).textContent=e?nn.me.name:X.name===`তুমি`?`লগ ইন`:X.name;let t=Y(`m-who`).querySelector(`i`),n=X.pic||(e||X.name!==`তুমি`?hn(X.char):``);t.style.backgroundImage=n?`url("${n}")`:``,t.classList.toggle(`has-avatar`,!!n),t.classList.toggle(`has-char`,!X.pic&&!!n),Y(`m-sound`).classList.toggle(`muted`,!X.sound),Y(`m-sound`).setAttribute(`aria-label`,X.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`)}Y(`m-play`).onclick=Y(`m-home`).onclick=()=>Y(`portal`).click(),Y(`m-create`).onclick=Y(`b-create`).onclick=()=>cC.create(),Y(`m-join`).onclick=Y(`b-join`).onclick=()=>cC.join(),Y(`m-rules`).onclick=Y(`s-rules`).onclick=()=>{Y(`d-set`).close(),Y(`d-rules`).showModal()},Y(`r-close`).onclick=Y(`r-back`).onclick=()=>Y(`d-rules`).close(),Y(`d-rules`).addEventListener(`close`,()=>{tx=null,nx(X.game)}),nx(),Y(`m-set`).onclick=tC,Y(`m-who`).onclick=hC,Y(`m-sound`).onclick=()=>{X.sound=!X.sound,g6(!X.sound),rx(),rw(),fb()},Y(`m-full`).onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},Y(`s-menu`).onclick=()=>{Y(`d-set`).close(),tw()},Y(`d-set`).addEventListener(`close`,()=>{rw(),oC.open&&!oC.busy&&oC.refresh()}),H(`me`,e=>{e.user&&(X.name=e.name,X.char=e.char,rx()),rw(),oC.open&&!oC.busy&&e.user&&oC.refresh()}),H(`logout`,fC),nn.me?.user&&(X.name=nn.me.name,X.char=nn.me.char,rx()),H(`room`,()=>Y(`m-create`).closest(`.capsule`).classList.add(`live`));for(let e of[`left`,`closed`,`down`])H(e,()=>Y(`m-create`).closest(`.capsule`).classList.remove(`live`));H(`news`,e=>{e.text&&ax(`📣 `+e.text,6e3)}),H(`cfg`,e=>{oC.chip(),document.body.classList.toggle(`maint`,!!e.maintenance)}),H(`banned`,()=>ax(`তোমার অ্যাকাউন্ট বন্ধ করা হয়েছে, গেস্ট হিসেবে খেলছো`));var iw;addEventListener(`resize`,()=>{rS(),clearTimeout(iw),iw=setTimeout(_5,60)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?_7():$&&U({t:`ping`})}),addEventListener(`pagehide`,_7),H(`woke`,()=>{$&&(aC?.(),oC.back(),ax(`৫ মিনিটের বেশি বাইরে ছিলে, তাই অনলাইন খেলা থেকে বের করে দেওয়া হয়েছে`))}),rS(),rw(),await oC.preload(e=>Q.prewarm(e));var aw={"d-rules":`/rules`,"d-set":`/settings`,"d-voice":`/voice`,"d-leave":`/play`};function ow(){return[...document.querySelectorAll(`dialog[open]`)].map(e=>e.id===`d-room`?cC.view===`join`?`/join`:`/room`:aw[e.id]).filter(Boolean).pop()||(pC.open_?`/profile`:sC.open?`/login`:oC.open?`/`:`/play`)}var sw=`/runo-cards/`.replace(/\/+$/,``),cw=e=>e===`/`?(sw||``)+`/`:sw+e;function lw(){let e=cw(ow());location.pathname!==e&&history.replaceState(history.state,``,e+location.search)}var uw=(location.pathname.startsWith(sw)?location.pathname.slice(sw.length):location.pathname).replace(/\/+$/,``)||`/`;rC(),setTimeout(()=>sC.warm(),400),history.replaceState(null,``,cw(`/`)+location.search),history.pushState({menu:1},``),setInterval(lw,250),addEventListener(`popstate`,()=>setTimeout(lw,0)),{"/play":async function(){let e=t9();if(e)nC=()=>g9(e),await oC.play(e.g.kind)||g9(e);else{for(let e=0;e<12&&!$;e++)await new Promise(e=>setTimeout(e,70));!$&&oC.open&&oC.play()}},"/login":mC,"/profile":hC,"/rules":()=>Y(`d-rules`).showModal(),"/settings":tC,"/join":()=>dw(()=>cC.join()),"/room":()=>dw(()=>cC.create())}[uw]?.();async function dw(e){for(let e=0;e<40&&!nn.up;e++)await new Promise(e=>setTimeout(e,100));e()}{let e=new URLSearchParams(location.search).get(`room`);if(e){if(history.replaceState(null,``,location.pathname),!cC.room){for(let e=0;e<30&&!nn.up;e++)await new Promise(e=>setTimeout(e,100));cC.join(e)}}else cC.room&&!$&&cC.lobby()}var fw=null,pw=!!window.Capacitor?.isNativePlatform?.(),mw=()=>pw||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone,hw=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1;function gw(){Y(`s-install-row`).hidden=mw()||!fw&&!hw,hw&&!fw&&(Y(`s-install`).hidden=!0,Y(`s-install-hint`).textContent=`Safari-তে শেয়ার বোতাম চাপো, তারপর "Add to Home Screen"`)}addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),fw=e,gw()}),addEventListener(`appinstalled`,()=>{fw=null,gw(),ax(`RUNO কার্ডস অ্যাপ ইনস্টল হয়েছে`)}),Y(`s-install`).onclick=async()=>{fw&&(fw.prompt(),await fw.userChoice.catch(()=>{}),fw=null,gw())},gw(),!(pw&&location.hostname===`localhost`)&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`/runo-cards/sw.js`,{scope:`/runo-cards/`}).then(()=>navigator.serviceWorker.ready).then(e=>e.active?.postMessage({cache:performance.getEntriesByType(`resource`).map(e=>e.name)})).catch(()=>{}),addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let t=e.target.closest?.(`button`);t&&(t.classList.add(`tap`),setTimeout(()=>t.classList.remove(`tap`),650))},{passive:!0});{let e=!1,t=()=>oC.open&&!document.querySelector(`dialog[open]`)&&!$,n=async()=>{if(!e)try{let t=await(await fetch(`/runo-cards/version.json?t=`+Date.now(),{cache:`no-store`})).json();e=!!t.b&&t.b!==`1798394463431`}catch{}e&&t()&&location.reload()};setInterval(n,18e4),setInterval(()=>{e&&t()&&location.reload()},5e3),document.addEventListener(`visibilitychange`,()=>{document.hidden||n()})}
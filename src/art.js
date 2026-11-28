// Original illustrations. No remote assets or icon dependencies.
const svg=(body,view='0 0 180 150',cls='art')=>'<svg class="'+cls+'" viewBox="'+view+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
export const icons={
 journey:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
 wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9V6l13-3 2 2M21 11h-6a3 3 0 0 0 0 6h6"/><path d="M16 14h.01"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 check:'<path d="m5 12 4 4L19 6"/>',play:'<path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
 star:'<path d="m12 3 2.7 5.8 6.3.8-4.6 4.6 1.1 6.3-5.5-3-5.5 3 1.1-6.3L3 9.6l6.3-.8z"/>',
 trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 3v5m-5 1h10"/>',
 flame:'<path d="M12 2c1 5 6 6 7 11a7 7 0 0 1-14 0c0-3 2-6 5-8 0 4 2 5 2 5 2-3 1-6 0-8z" fill="currentColor" stroke="none"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z" fill="currentColor" stroke="none"/>',
 coin:'<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><path d="M12 6v12m3-10h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9" stroke="#fff" stroke-width="1.6"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',leaf:'<path d="M12 21V10M12 13C3 14 2 7 3 3c6 0 9 3 9 10Zm0-2C12 4 17 2 22 3c0 7-4 10-10 10Z"/>'
};
export const icon=(name)=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name]||icons.star)+'</svg>';
export function mascot(mood='happy'){
 return svg('<ellipse cx="91" cy="134" rx="62" ry="9" fill="#254d35" opacity=".14"/><path d="M47 87Q42 61 68 54h48q28 4 28 35l-3 26q-2 14-21 14H62q-18-2-19-17Z" fill="#167454"/><path d="M53 84q5-17 23-19h35q23 2 26 22l-4 30H55Z" fill="#34b981"/><path d="m76 83 14 15 15-15" fill="none" stroke="#d7f6cf" stroke-width="4" stroke-linecap="round"/><ellipse cx="41" cy="90" rx="13" ry="22" transform="rotate(23 41 90)" fill="#b9814e"/><ellipse cx="143" cy="87" rx="12" ry="20" transform="rotate(-28 143 87)" fill="#b9814e"/><ellipse cx="63" cy="128" rx="18" ry="9" fill="#84502f"/><ellipse cx="120" cy="128" rx="18" ry="9" fill="#84502f"/><circle cx="54" cy="33" r="15" fill="#9e653c"/><circle cx="126" cy="33" r="15" fill="#9e653c"/><circle cx="54" cy="33" r="8" fill="#e8a77c"/><circle cx="126" cy="33" r="8" fill="#e8a77c"/><rect x="38" y="26" width="104" height="68" rx="34" fill="#bd8652"/><path d="M47 48q11-22 41-21 29 0 43 17" fill="none" stroke="#e9b578" stroke-width="7" stroke-linecap="round"/><rect x="68" y="56" width="48" height="32" rx="16" fill="#e4b17c"/><ellipse cx="92" cy="62" rx="11" ry="7" fill="#52382a"/><circle cx="61" cy="52" r="4.5" fill="#31291f"/><circle cx="121" cy="52" r="4.5" fill="#31291f"/><circle cx="62" cy="50" r="1.3" fill="white"/><circle cx="122" cy="50" r="1.3" fill="white"/><path d="'+(mood==='sad'?'M84 79q8-8 16 0':'M84 74q8 10 16 0')+'" fill="none" stroke="#633c2a" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="50" cy="65" rx="7" ry="4" fill="#e9947a" opacity=".7"/><ellipse cx="132" cy="65" rx="7" ry="4" fill="#e9947a" opacity=".7"/>');
}
const base='<ellipse cx="90" cy="130" rx="72" ry="13" fill="#143e32" opacity=".13"/>';
export function art(type){
 const scenes={
 seed:'<path d="M30 100q5-20 60-20t60 20l-8 20q-52 25-104 0z" fill="#aa774a"/><ellipse cx="90" cy="99" rx="60" ry="20" fill="#83bd63"/><ellipse cx="90" cy="96" rx="37" ry="12" fill="#5e963f"/><path d="M90 100V47" stroke="#287e4b" stroke-width="7" stroke-linecap="round"/><path d="M90 65Q40 72 44 31q47-5 46 34Z" fill="#50b46f"/><path d="M90 52Q90 12 138 16q3 43-48 36Z" fill="#8cce66"/><path d="m50 38 39 26m41-41L91 52" stroke="#e1f3a8" stroke-width="3" stroke-linecap="round"/><circle cx="132" cy="91" r="14" fill="#b77a27"/><circle cx="132" cy="88" r="14" fill="#f5c451"/><path d="M132 79v18m5-15h-7q-4 0-4 3t5 3 5 3-4 3h-6" stroke="#a76823" stroke-width="2" fill="none"/>',
 coin:'<g transform="rotate(-13 90 80)"><ellipse cx="90" cy="88" rx="49" ry="49" fill="#b77a27"/><circle cx="90" cy="79" r="49" fill="#f5c451"/><circle cx="90" cy="79" r="38" fill="#ffdf81" stroke="#d99c39" stroke-width="3"/><path d="M90 50v58m16-48H85q-15 0-15 10t20 10 20 10-15 10H75" fill="none" stroke="#ad722c" stroke-width="6" stroke-linecap="round"/></g><path d="m145 23 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#ffe49a"/>',
 bank:'<path d="m23 53 67-35 67 35z" fill="#d5b877"/><path d="m23 53 67-27 67 27v11H23Z" fill="#f3dfad"/><rect x="35" y="65" width="110" height="53" rx="3" fill="#b99b65"/><g fill="#fff0c8"><rect x="42" y="65" width="15" height="50" rx="3"/><rect x="73" y="65" width="15" height="50" rx="3"/><rect x="104" y="65" width="15" height="50" rx="3"/><rect x="135" y="65" width="9" height="50" rx="3"/></g><rect x="25" y="114" width="130" height="11" rx="4" fill="#d3b57c"/><circle cx="90" cy="44" r="9" fill="#b99b65"/>',
 city:'<rect x="20" y="62" width="43" height="64" rx="6" fill="#87b7cc"/><rect x="70" y="23" width="46" height="103" rx="6" fill="#697cba"/><rect x="122" y="48" width="39" height="78" rx="6" fill="#dfae76"/><path d="M93 23V12" stroke="#536591" stroke-width="4"/><g fill="#eaf8f5">'+[32,48].map(x=>[74,89,104].map(y=>'<rect x="'+x+'" y="'+y+'" width="8" height="9" rx="2"/>').join('')).join('')+[82,100].map(x=>[38,55,72,89,106].map(y=>'<rect x="'+x+'" y="'+y+'" width="8" height="9" rx="2"/>').join('')).join('')+[133,147].map(x=>[62,79,96].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="9" rx="2"/>').join('')).join('')+'</g>',
 globe:'<circle cx="90" cy="73" r="53" fill="#57a9c9"/><path d="M46 43l24-20 21 9 8 19-18 12-6 19-22-8-12-17Zm43 45 26-17 26 6-11 28-21 17-12-18Zm22-55 20 12 11 18-20-2-11-15Z" fill="#94cf79"/><ellipse cx="90" cy="73" rx="25" ry="53" fill="none" stroke="#d0eff1" stroke-opacity=".6" stroke-width="2"/><path d="M40 73h100" stroke="#d0eff1" stroke-opacity=".6" stroke-width="2"/>',
 trophy:'<path d="M51 35H25v18q0 29 32 32m72-50h26v18q0 29-32 32" fill="none" stroke="#c98c35" stroke-width="9" stroke-linecap="round"/><path d="M49 24h82v33q0 34-33 42v18h20v10H62v-10h20V99q-33-8-33-42Z" fill="#f2ba4d"/><path d="M60 31h60v21q-3 25-27 34" fill="none" stroke="#ffe39b" stroke-width="6" stroke-linecap="round"/><path d="m90 42 6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2Z" fill="#fff2bb"/>'
 };
 return svg(base+(scenes[type]||scenes.seed));
}

Object.assign(icons,{
 lab:'<path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',
 book:'<path d="M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 shield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m9 12 2 2 4-4"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 cube:'<path d="m12 3 8 5v9l-8 5-8-5V8zM4 8l8 5 8-5m-8 5v9"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
 flag:'<path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'
});
const sceneBase='<ellipse cx="120" cy="159" rx="88" ry="13" fill="#284c42" opacity=".13"/>';
const glints='<path d="M31 43v16m-8-8h16M204 22v14m-7-7h14" stroke="#e8c46e" stroke-width="3" stroke-linecap="round"/><circle cx="195" cy="75" r="3" fill="#f0cd78"/>';
const coin=(x,y,s,fill='#f3c767',edge='#b98432',symbol='$')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cy="5" rx="24" ry="24" fill="'+edge+'"/><circle r="24" fill="'+fill+'"/><circle r="18" fill="none" stroke="'+edge+'" stroke-width="2" opacity=".5"/><text y="6" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="900" fill="'+edge+'">'+symbol+'</text></g>';
export function globalArt(type){
 const objects={
 portal:'<ellipse cx="120" cy="139" rx="67" ry="17" fill="#226a78"/><ellipse cx="120" cy="134" rx="67" ry="17" fill="#70c5d2"/><ellipse cx="120" cy="81" rx="50" ry="57" fill="#23687c"/><ellipse cx="120" cy="76" rx="45" ry="55" fill="#8ad8df"/><ellipse cx="120" cy="76" rx="30" ry="41" fill="#2b8fa7"/><ellipse cx="120" cy="76" rx="21" ry="33" fill="#b5ece7" opacity=".6"/>'+coin(55,113,.91,'#8ed8a1','#2c9262','R$')+coin(183,63,.93),
 shares:'<g transform="translate(120 78)"><path d="M0-55 78-8 0 40-78-8Z" fill="#d4eac7"/><path d="M-78-8 0 40V66L-78 17Z" fill="#93b795"/><path d="M78-8 0 40V66L78 17Z" fill="#7ca681"/><g stroke="#f4f9ef" stroke-width="3" stroke-linejoin="round"><path d="M0-55 39-32 0-8-39-32Z" fill="#57b580"/><path d="M39-32 78-8 39 16 0-8Z" fill="#a4cda5"/><path d="M-39-32 0-8-39 16-78-8Z" fill="#a4cda5"/><path d="M0-8 39 16 0 40-39 16Z" fill="#a4cda5"/></g><path d="M0-72 39-49 0-25-39-49Z" fill="#77d298"/><path d="M-39-49 0-25V-8L-39-32Z" fill="#33986a"/><path d="M39-49 0-25V-8L39-32Z" fill="#287e57"/></g>',
 token:'<g transform="translate(120 82)"><path d="M0-63 55-32V33L0 65-55 33V-32Z" fill="#59459f"/><path d="M0-68 55-37V27L0 59-55 27V-37Z" fill="#9a86dc"/><path d="M0-68 55-37 0-6-55-37Z" fill="#bdacf0"/><path d="M0-6 55-37V27L0 59Z" fill="#7662bf"/><path d="M0-6-55-37V27L0 59Z" fill="#a28de2"/><path d="m0-43 26 15-26 15-26-15zm-26 15v30L0 17 26 2v-30M0-13v30" fill="none" stroke="#f0e8ff" stroke-width="4" stroke-linejoin="round"/></g>',
 vault:'<g transform="translate(39 48)"><rect y="10" width="154" height="98" rx="23" fill="#1d694e"/><rect width="154" height="98" rx="23" fill="#4db987"/><path d="M10 26h132" stroke="#a5e3b2" stroke-width="4" stroke-linecap="round"/><rect x="100" y="34" width="62" height="37" rx="12" fill="#d4e9b0"/><circle cx="114" cy="52" r="6" fill="#357d58"/><path d="M24 80h40" stroke="#32966c" stroke-width="4" stroke-linecap="round"/></g>'+coin(140,37,.8,'#c2a9f2','#7254b0','T'),
 ledger:[0,1,2].map((i)=>'<g transform="translate('+(38+i*64)+' '+(69+(i%2)*22)+')"><path d="M0-27 31-10V23L0 41-31 23V-10Z" fill="#5269a9"/><path d="M0-33 31-16 0 2-31-16Z" fill="#c0cdf3"/><path d="M0 2 31-16V17L0 35Z" fill="#778cca"/><path d="M0 2-31-16V17L0 35Z" fill="#98a9df"/><path d="m-10 10 7 7 15-17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>').join('')+'<path d="m68 91 10 4m54-1 10-4" stroke="#536995" stroke-width="6" stroke-linecap="round"/>',
 shield:'<path d="M120 20 179 42v46q0 49-59 70-59-21-59-70V42Z" fill="#a65a3b"/><path d="M120 13 179 35v46q0 49-59 70-59-21-59-70V35Z" fill="#e69c72"/><path d="m120 27 44 17v38q0 35-44 55-44-20-44-55V44Z" fill="#f7c59d"/><path d="m94 83 17 17 36-38" fill="none" stroke="#a75d42" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
 medal:'<path d="m79 19 34 8 19 49-35 14zm82 0-34 8-19 49 35 14z" fill="#6c80bc"/><circle cx="120" cy="101" r="50" fill="#ac792d"/><circle cx="120" cy="94" r="50" fill="#efbd55"/><circle cx="120" cy="94" r="40" fill="#ffdb80" stroke="#dba245" stroke-width="3"/><path d="m120 62 9 20 22 3-16 16 4 22-19-11-19 11 4-22-16-16 22-3Z" fill="#c48a31"/>',
 world:'<ellipse cx="120" cy="143" rx="67" ry="15" fill="#6d9d73"/><circle cx="120" cy="82" r="64" fill="#26738b"/><circle cx="120" cy="76" r="64" fill="#70c5da"/><path d="m70 38 33-19 23 13-9 23 16 13-17 18-21-7-12-20-19-8zm64 53 26-14 19 16-11 26-23 14-14-15zm21-63 25 16 7 19-27-6-13-15Z" fill="#a4d68c"/><ellipse cx="120" cy="76" rx="30" ry="64" fill="none" stroke="#d7f1ef" stroke-width="2" opacity=".55"/><path d="M56 76h128" stroke="#d7f1ef" stroke-width="2" opacity=".55"/><ellipse cx="120" cy="76" rx="93" ry="29" transform="rotate(-24 120 76)" fill="none" stroke="#f5dc9b" stroke-width="3" stroke-dasharray="4 8"/>'+coin(42,119,.8,'#a1e0a5','#388e62','R$')+coin(198,30,.75)
 };
 return svg(sceneBase+glints+(objects[type]||objects.world),'0 0 240 180','global-art');
}

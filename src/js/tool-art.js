// Self-contained landscape artwork for the selected record.
window.tripLandscape = function(city,kind='stays') {
  const tokyo=/Tokyo|東京/i.test(city), kyoto=/Kyoto|京都/i.test(city), food=kind==='food',train=kind==='transit';
  const tone=kyoto||food?['#453b5d','#e89d8a','#fadba2','#755365','#342d46']:['#213953','#6687a2','#ffd4ac','#415e77','#192f46'];
  const [high,low,sun,hill,near]=tone;
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const roof=(x,y,w,shade)=>`<path fill="${shade}" d="M${x-w} ${y}q${w*.6} -2 ${w} -14q${w*.4} 12 ${w} 14l-7 4H${x-w+7}z"/>`;
  const trees=(x,y,n)=>repeat(n,i=>`<path d="M${x+i*18} ${y+i%3*5}l10 -31 10 31-5-1 9 15h-28l9-15Z"/>`);
  const skyline=(delta,c)=>`<g fill="${c}">${repeat(33,i=>{
    let w=10+i*7%12,h=14+(i*29+delta*31)%39,y=147-h+delta,x=i*14-4;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}"/><rect x="${x+3}" y="${y-3}" width="5" height="4"/>
    ${repeat(6,j=> (i*3+j*7)%5<2?`<rect fill="#ffe3b1" opacity=".66" x="${x+3+j%2*5}" y="${y+4+Math.floor(j/2)*7}" width="2.6" height="2.2"/>`:'')}`})}</g>`;
  const mountain=`<path d="M-20 106Q66 92 128 49l34 -1Q204 81 272 104" fill="${hill}"/>
    <path d="M66 84Q101 69 128 49l34 -1Q189 69 212 78l-36-13 7 9-28-16 4 9-13-10-15 18 4-14-27 17 8-10z" fill="#d8e1e6"/>
    <path d="m139 50 23-2 42 28-25-10 6 9-31-17 5 8z" fill="#fce4ca"/>`;
  const tower=`<g stroke="#ef9063" stroke-linejoin="round" fill="none"><path stroke-width="3" d="M292 137Q317 97 317 37Q318 97 342 137M300 121Q317 99 334 121"/><path d="M317 44V9m-6 84 12-10-9-7 6-9-4-4m-10 43 20-8h-18l21 10m-24 0h24"/><path stroke="#ffe3bc" stroke-width="2" d="M317 15v7m0 6v6m-3 37-1 11m8 0-1-11m-11 16-2 9m18-9 2 9"/><path stroke-width="6" d="M313 46h8m-12 22h16"/><path stroke="#ffe3bc" stroke-width="2" d="M313 46h8m-12 22h16"/></g>`;
  const pagoda=`<path stroke="${near}" stroke-width="3" d="M318 12v118"/><path stroke="${near}" stroke-width="10" stroke-dasharray="1 2" d="M318 23v16"/>${repeat(5,i=>`<rect x="${302-i}" y="${49+i*17}" width="${32+i*2}" height="23" fill="${near}"/><path d="M304 ${57+i*17}h28" stroke="#fec998" stroke-width="3" stroke-dasharray="3 3"/>${roof(318,53+i*17,31+3*i,near)}`)}`;
  const station=`<g transform="translate(28,0)"><path d="M0 115h404m-404 6h404" stroke="#152f46" stroke-width="4"/><path d="M5 110V76q0-14 16-14h289q18 0 35 17l20 18q9 13-12 13Z" fill="#ddded7"/><path fill="#34546e" d="M316 66q14 0 30 14l9 9h-15z"/><path d="M5 97h357" stroke="#e97c52" stroke-width="4"/>${repeat(24,i=>`<rect x="${14+i*12.5}" y="76" width="8" height="10" rx="2" fill="#28455b"/>`)}</g>`;
  const bowl=`<g transform="translate(182,0)"><path d="M2 76q8 47 63 53h36q55-6 63-53z" fill="#f8ead0"/><ellipse cx="83" cy="76" rx="81" ry="19" fill="#c17948" stroke="#fff1d1" stroke-width="5"/><path d="M10 93q73 34 146 0M19 103q64 30 128 0" fill="none" stroke="#345e78" stroke-width="4"/>
    <path d="M19 74l-2-35 30-6 9 41z" fill="#213d3d"/><ellipse cx="50" cy="73" rx="22" ry="14" fill="#f4ddae"/><ellipse cx="51" cy="74" rx="11" ry="8" fill="#efa146"/>
    <g stroke="#f8d585" fill="none" stroke-width="3">${repeat(7,i=>`<path d="M${86+i*4} ${30-i}q-6 10 1 20t-5 26"/>`)}</g>
    <path d="M76 31l128-28M74 36l135-23" stroke="#f6c699" stroke-width="4" stroke-linecap="round"/>
    <path d="M70 55q-14-12-4-21t-1-19M34 28Q22 17 34 7" stroke="#f9e9d9" stroke-width="3" opacity=".7" fill="none"/></g>`;
  return `<svg class="art" viewBox="0 0 440 146" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="sky-${kind}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${high}"/><stop offset=".59" stop-color="${low}"/><stop offset="1" stop-color="${sun}"/></linearGradient></defs>
  <rect width="440" height="146" fill="url(#sky-${kind})"/><circle cx="${food?100:247}" cy="53" r="25" fill="${sun}"/>
  <path stroke="#ffe3c6" opacity=".44" stroke-width="2" d="M8 43h66m-31-6h58m88 25h73m-43 5h89m45-17h67M0 76h60M115 71h65"/>
  ${mountain}<path d="M0 68Q39 75 78 101Q137 77 181 105T305 91Q340 80 373 84L440 49V147H0Z" fill="${hill}" opacity=".9"/>
  ${tokyo&&!food?skyline(0,near):''}
  ${tokyo&&!food&&!train?tower:kyoto&&!food?pagoda:''}
  <path fill="${near}" opacity=".89" d="M0 98q49-10 106 18t90 4t116 5t131-36v60H0z"/>
  <g fill="#102234">${trees(-20,120,6)}${trees(370,113,6)}</g>
  ${tokyo&&!food?skyline(24,'#122336'):''}
  ${train?station:food?bowl:''}
  <path d="M0 138q60-16 154 0t286-10v24H0Z" fill="#112236"/>
  <path stroke="#162d41" d="M46 118V50m-13 4h25M0 48q20 8 46 6 55 59 126 66M0 58q20 6 46 2 50 56 120 63" fill="none" stroke-width="1.45"/>
  ${repeat(44,i=>`<circle cx="${(i*337)%439}" cy="${(i*73+5)%117}" r="${i%4===0?1.35:.65}" fill="white" opacity="${.3+.15*(i%4)}"/>`)}
  </svg>`
};

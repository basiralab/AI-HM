// Decorative dot field in the hero, seeded so it is stable
(function(){
  var g=document.getElementById('d'),s=7,cols=['#4c72b0','#dd8452','#2e8b57','#9a9a2e','#8c2d5e'],h='';
  function r(){s=(s*9301+49297)%233280;return s/233280}
  for(var i=0;i<140;i++){var a=r()*6.283,d=Math.sqrt(r())*160;
    h+='<circle cx="'+(170+Math.cos(a)*d).toFixed(1)+'" cy="'+(170+Math.sin(a)*d).toFixed(1)+'" r="'+(1.5+r()*3).toFixed(1)+'" fill="'+cols[Math.floor(r()*5)]+'"/>';}
  g.innerHTML=h;
  
var P=[
  {k:'Ikram',     n:'Ikram Aissiou',                          a:[1,2,3], m:'*\u2020'},
  {k:'Tasneem',   n:'Tasneem Selim',                          a:[4,2,3], m:'\u2020'},
  {k:'Murad',     n:'Murad Hossen',                           a:[5,2,3], m:'\u2020'},
  {k:'Rosa',      n:'Rosa Y.\u00a0G.\u00a0Paccotacya-Yanque', a:[6,2,3], m:'\u2020'},
  {k:'Faran',     n:'Faran Taimoor Butt',                     a:[7,2,3], m:''},
  {k:'Mubaraq',   n:'Mubaraq Onipede',                        a:[8,2,3], m:''},
  {k:'Asma',      n:'Asma Derja',                             a:[2,3],   m:'', x:[2]},
  {k:'Dominika', n:'Dominika \u0141ykowska',                 a:[2,3],   m:'', x:[2]},  // k must match the photo filename
  {k:'Islem',     n:'Islem Rekik',                            a:[3,2],   m:'*', x:[3]}
];
var AFF={
  1:'University of Algiers 1, Algeria',
  2:'Ethical AI Alliance',
  3:'BASIRA Lab, Imperial College London, United Kingdom',
  4:'Faculty of Science, Alexandria University, Alexandria, Egypt',
  5:'University of Houston, Texas, USA',
  6:'Universidad Cat\u00f3lica San Pablo, Arequipa, Peru',
  7:'Air University, Islamabad, Pakistan',
  8:'York St John University London, UK'
};
var EXTS=['jpg','jpeg','png','webp'];
var SHARED=[2,3];   // affiliations shared by all authors, hidden per card unless listed in x

var o='';
P.forEach(function(p){
  var shown=p.a.filter(function(i){return SHARED.indexOf(i)<0;}).concat(p.x||[]);
  o+='<div class="person" data-name="'+p.k+'" data-full="'+p.n+'">'
    +'<div class="ph" aria-hidden="true">'+p.k[0]+'</div>'
    +'<b>'+p.n+(p.m?'<sup>'+p.m+'</sup>':'')+'</b>'
    +shown.map(function(i){return '<span class="aff">'+AFF[i]+'</span>';}).join('')
    +'</div>';
});
var team=document.getElementById('team');
team.innerHTML=o;
document.getElementById('shared').innerHTML=
  'All authors are affiliated with the Ethical AI Alliance and the BASIRA Lab, Imperial College London.';

// ---- Dataset samples: one card per subcategory, colored like the taxonomy ----
var CAT={1:['Compute / model behavior','#332288','#fff'],2:['Energy / land','#117733','#fff'],
  3:['Labor','#999933','#111'],4:['Data','#88CCEE','#111'],5:['Deployment context / weapons','#882255','#fff']}; // [name, color, text-on-color]
var SUBS=['1.1 Representational','1.2 Allocative','1.3 Misinformation / info hazard','1.4 Malicious use',
'1.5 Human–computer interaction','1.6 Quality of service','1.7 Physical safety','1.8 Interpersonal / relational',
'2.1 Environmental resource','2.2 Land use and siting','2.3 Resource extraction',
'3.1 Data labor exploitation','3.2 Algorithmic management','3.3 Job displacement / quality',
'4.1 Privacy violation','4.2 Surveillance','4.3 Data rights / consent','4.4 Creative / IP appropriation',
'5.1 Autonomous weapons / targeting','5.2 Military decision support','5.3 Accountability gap','5.4 Supply chain / investor complicity'];
// key = subcategory id; t = title, src = outlet + year, where = country/place, what = one-sentence summary in your own words, url = article link
// var SAMPLES={
// '1.2':{t:'COMPAS recidivism scores',src:'ProPublica, Machine Bias, 2016',where:'Broward County, Florida',
//   what:'Black defendants were flagged high risk at nearly twice the rate of white defendants, relative to actual reoffense.',url:''},
// '5.1':{t:'Lavender and The Gospel, Gaza',src:'+972 Magazine, 2024',where:'Gaza, Palestine',
//   what:'AI systems generated lists of potential targets with minimal human review before strikes. The AI’s causal role is contested and recorded as an allegation.',url:''}
// };
var SAMPLES = window.SAMPLES || {};

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
// cases per subcategory, primary label (paper Fig. 4); sums to 2,470
var COUNTS={'1.1':85,'1.2':104,'1.3':419,'1.4':344,'1.5':90,'1.6':55,'1.7':143,'1.8':92,
'2.1':109,'2.2':52,'2.3':3,'3.1':38,'3.2':22,'3.3':87,
'4.1':159,'4.2':306,'4.3':95,'4.4':131,
'5.1':68,'5.2':37,'5.3':13,'5.4':18};
var sx='';
SUBS.forEach(function(label){
var id=label.split(' ')[0],c=CAT[id.charAt(0)],d=SAMPLES[id],n=COUNTS[id];
sx+='<article class="sx" style="--c:'+c[1]+';--on:'+c[2]+'"><div class="sx-h"><span class="tag">'+esc(label)+'</span>'
+'<span class="cnt"><b>'+n.toLocaleString('en-US')+'</b>'+(n===1?'case':'cases')+'</span></div>'
+(d?'<h3>'+esc(d.t)+'</h3><dl><dt>Source</dt><dd>'+(d.url?'<a href="'+d.url+'">'+esc(d.src)+'</a>':esc(d.src))
 +'</dd><dt>Place</dt><dd>'+esc(d.where)+'</dd><dt>Summary</dt><dd>'+esc(d.what)+'</dd></dl>'
:'<p class="todo">Sample to be added.</p>')
+'</article>';
});
document.getElementById('samples').innerHTML=sx;

// ---- Data collection: 24 source outlets (Tables A3/A6) ----
var CH={W:'WordPress REST API',A:'Guardian Content API',G:'GDELT-discovered URLs'};
var SRC=[
  ['972mag.com','+972 Magazine','W'],['digitaltrends.com','Digital Trends','W'],['euromaidanpress.com','Euromaidan Press','W'],
  ['motherjones.com','Mother Jones','W'],['rappler.com','Rappler','W'],['theintercept.com','The Intercept','W'],['vice.com','VICE','W'],
  ['theguardian.com','The Guardian','A'],
  ['404media.co','404 Media','G'],['aljazeera.com','Al Jazeera','G'],['bbc.com','BBC','G'],['dailymaverick.co.za','Daily Maverick','G'],
  ['english.elpais.com','EL PAÍS English','G'],['equaltimes.org','Equal Times','G'],['euobserver.com','EUobserver','G'],
  ['independent.co.uk','The Independent','G'],['time.com','TIME','G'],['wired.com','WIRED','G'],['abc.net.au','ABC Australia','G'],
  ['biometricupdate.com','Biometric Update','G'],['mg.co.za','Mail & Guardian','G'],['militarytimes.com','Military Times','G'],
  ['rferl.org','RFE/RL','G'],['scroll.in','Scroll.in','G']
];
var LOGO_EXT={};   // logo files: fig/sources/<domain>.png by default; override e.g. {'wired.com':'svg'}

var CH_ORDER=['W','A','G'];            // WordPress | Guardian | GDELT, left to right
var CH_CLR={W:'var(--c1)',A:'var(--c2)',G:'var(--c3)'};
var sh='';

var GROUPS=[
  ['Tech & digital',            'var(--c1)',['404media.co','digitaltrends.com','wired.com','biometricupdate.com']],
  ['Investigative & independent','var(--c2)',['theintercept.com','motherjones.com','vice.com','equaltimes.org']],
  ['Conflict & defense',        'var(--c5)',['972mag.com','militarytimes.com','euromaidanpress.com','rferl.org','aljazeera.com']],
  ['Global South & regional',   'var(--c3)',['dailymaverick.co.za','mg.co.za','rappler.com','scroll.in']],
  ['International news',        'var(--c4)',['bbc.com','theguardian.com','independent.co.uk','time.com','abc.net.au','english.elpais.com','euobserver.com']]
];
var sh='<div class="clusters">';

var CH_ORDER=['W','A','G'];            // WordPress | Guardian | GDELT, left to right
var CH_CLR={W:'var(--c1)',A:'var(--c2)',G:'var(--c3)'};
var sh='';

CH_ORDER.forEach(function(ch){
  var list=SRC.filter(function(s){return s[2]===ch;});
  var h=function(i){var x=Math.sin((i+1)*7.13)*10000;return x-Math.floor(x);};
  list.sort(function(a,b){return h(SRC.indexOf(a))-h(SRC.indexOf(b));});   // stable "random" order

  sh+='<div class="chan ch-'+ch+'" style="--cc:'+CH_CLR[ch]+'">'
    +'<div class="chan-h"><b>'+CH[ch]+'</b><span>'+list.length+(list.length===1?' outlet':' outlets')+'</span></div>'
    +'<div class="cloud">';
  list.forEach(function(s){
    var i=SRC.indexOf(s);
    var k=function(n){var x=Math.sin((i+1)*n)*10000;return x-Math.floor(x);};
    var st='--dur:'+(5+k(12.9)*4).toFixed(1)+'s;'
          +'--del:-'+(k(78.2)*8).toFixed(1)+'s;'
          +'--amp:'+(8+k(39.3)*14).toFixed(0)+'px;'
          +'--dx:'+(k(5.7)*12-6).toFixed(0)+'px;'
          +'--rot:'+(k(3.3)*6-3).toFixed(1)+'deg;'
          +'--s:'+(0.85+k(91.1)*0.3).toFixed(2)+';'
          +'--off:'+(k(17.3)*44-22).toFixed(0)+'px;'
          +'--mx:'+(k(29.7)*14).toFixed(0)+'px;';        // random sideways spacing
    sh+='<a class="src" style="'+st+'" href="https://'+s[0]+'" target="_blank" rel="noopener" title="'+esc(s[1])+' · '+CH[s[2]]+'" data-d="'+s[0]+'" data-n="'+esc(s[1])+'">'
      +'<span class="lg"><span class="mono" aria-hidden="true">'+esc(s[1].replace(/[^A-Za-z0-9]/g,'').charAt(0).toUpperCase())+'</span></span>'
      +'<b>'+esc(s[1])+'</b></a>';
  });
  sh+='</div></div>';
});

var srcs=document.getElementById('srcs'); srcs.innerHTML=sh;

Array.prototype.forEach.call(srcs.querySelectorAll('.src'),function(a){
  var d=a.getAttribute('data-d'),lg=a.querySelector('.lg');
  var exts=[LOGO_EXT[d]||'png','png','svg','jpg','jpeg','webp','ico'].filter(function(e,i,x){return x.indexOf(e)===i;});
  (function next(i){
    if(i>=exts.length) return;                 // nothing found: keep the letter badge
    var im=new Image();
    im.alt=a.getAttribute('data-n');
    im.onload=function(){lg.innerHTML='';lg.appendChild(im);};
    im.onerror=function(){next(i+1);};
    im.src='fig/sources/'+d+'.'+exts[i];
  })(0);
});

// ---- Keyword tickers (lexicons from keywords.js) ----
function ticker(id,list){
  var el=document.getElementById(id); if(!el||!list) return;
  var items=list.map(function(k){return '<span class="kw">'+esc(k)+'</span>';});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){          // no animation: show a static sample
    el.className+=' static'; el.innerHTML=items.slice(0,40).join('')+'<span class="kw">…</span>'; return;
  }
  var g='<div class="tk-grp">'+items.join('')+'</div>';
  el.innerHTML=g+g.replace('<div','<div aria-hidden="true"');            // duplicated for a seamless loop
  requestAnimationFrame(function(){
    el.style.setProperty('--dur',(el.firstChild.getBoundingClientRect().width/90)+'s');   // 90 px/s
  });
}
ticker('tk1',window.K1_KEYWORDS); ticker('tk2',window.K2_KEYWORDS);

// Swap each avatar for fig/authors/<Name>.<ext> when a matching image exists
Array.prototype.forEach.call(team.children,function(card){
  var name=card.getAttribute('data-name'),ph=card.firstChild,urls=[];
  [name,name.toLowerCase()].filter(function(n,i,a){return a.indexOf(n)===i;}).forEach(function(n){
    EXTS.forEach(function(e){urls.push('fig/authors/'+encodeURIComponent(n)+'.'+e);});
  });
  (function next(i){
    if(i>=urls.length)return;               // no photo found: keep the avatar
    var im=new Image();
    im.className='ph';im.alt=name;
    im.onload=function(){ph.replaceWith(im);};
    im.onerror=function(){next(i+1);};
    im.src=urls[i];
  })(0);
});

try{var sv=localStorage.getItem('th');if(sv)document.documentElement.setAttribute('data-theme',sv)}catch(e){}
  document.getElementById('theme').onclick=function(){var d=document.documentElement,c=d.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),n=c==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem('th',n)}catch(e){}};
})();



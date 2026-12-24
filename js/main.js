document.querySelectorAll('.copy').forEach(function(b){
  b.addEventListener('click',function(){
    var t=b.getAttribute('data-copy');
    var done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1600)};
    var fallback=function(){var s=b.parentElement.querySelector('a,.v');var r=document.createRange();r.selectNodeContents(s);var sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='Selected';setTimeout(function(){b.textContent='Copy'},1600)};
    try{navigator.clipboard.writeText(t).then(done,fallback)}catch(e){fallback()}
  });
});

(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vh=window.innerHeight;

  // Scroll progress + timeline draw + active nav
  var prog=document.getElementById('progress');
  var tl=document.querySelector('.timeline');
  var links=[].slice.call(document.querySelectorAll('.nav ul a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    prog.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    if(tl&&!reduce){var r=tl.getBoundingClientRect();var p=(innerHeight*.75-r.top)/r.height;tl.style.setProperty('--draw',Math.max(0,Math.min(1,p)))}
    var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
    links.forEach(function(a,i){a.classList.toggle('active',i===cur)});
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  if(reduce)return;

  // Falling petals in hero
  var pet=document.getElementById('petals');
  for(var i=0;i<14;i++){var d=document.createElement('span');d.className='petal'+(i%3===0?' g':'');
    d.style.left=(Math.random()*100)+'%';var s=8+Math.random()*10;d.style.width=d.style.height=s+'px';
    d.style.animationDuration=(12+Math.random()*12)+'s';d.style.animationDelay=(-Math.random()*20)+'s';pet.appendChild(d)}

  // Rotating role text (typewriter)
  var roles=['Primary School Teacher','Literacy & Numeracy Educator','Action Researcher','Teacher Trainer'];
  var el=document.getElementById('rot'),ri=0,ci=roles[0].length,del=false;
  setTimeout(function tick(){
    var w=roles[ri];
    if(!del){ci++;if(ci>w.length){del=true;setTimeout(tick,2200);return}}
    else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;w=roles[ri]}}
    el.textContent=w.slice(0,ci)||'​';setTimeout(tick,del?35:75);
  },2600);

  // Count-up
  document.querySelectorAll('.count').forEach(function(c){
    var to=+c.dataset.to,t0=null;c.textContent='0';
    function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400);c.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)}
    setTimeout(function(){requestAnimationFrame(step)},500);
  });

  // Tamil letters light up in sequence
  var L=[].slice.call(document.querySelectorAll('.letters div')),li=0;
  setInterval(function(){L.forEach(function(x){x.classList.remove('lit')});L[li%L.length].classList.add('lit');li++},1100);

  if(!('IntersectionObserver' in window))return;

  // Scroll reveal: only for elements below the first screen, so the page is complete at rest
  var groups=[
    ['.sec-head',''],['.about-copy','from-left'],['.quote',''],['.value',''],
    ['.job','from-left'],['.edu',''],['.letters','zoom'],['.research > div:last-child',''],
    ['.chip',''],['.volunteer',''],['.lang-row',''],['.ref',''],['.ref-note',''],
    ['.contact .wrap > div:first-child','from-left'],['.c-item','']
  ];
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.remove('pre');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1400)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  groups.forEach(function(g){
    document.querySelectorAll(g[0]).forEach(function(n,i){
      if(n.getBoundingClientRect().top<vh)return;
      n.classList.add('reveal','pre');if(g[1])n.classList.add(g[1]);
      n.style.transitionDelay=(Math.min(i,6)*80)+'ms';io.observe(n);
    });
  });

  // Language bars fill
  var lang=document.querySelector('.lang');
  if(lang&&lang.getBoundingClientRect().top>vh){lang.classList.add('bars-pre');
    var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){setTimeout(function(){lang.classList.remove('bars-pre')},300);io2.disconnect()}},{threshold:.3});io2.observe(lang)}
})();

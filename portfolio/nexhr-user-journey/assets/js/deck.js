(function(){
  var $=function(i){return document.getElementById(i)},deck=$('deck'),slides=[].slice.call(document.querySelectorAll('.slide')),wide=matchMedia('(min-width:900px)'),cur=0,x0=null,y0=null;
  function ix(){var id=location.hash.slice(1);for(var i=0;i<slides.length;i++)if(slides[i].id===id)return i;return 0}
  function fit(){
    if(!wide.matches){deck.style.transform='';return}
    var bar=document.fullscreenElement?0:56,h=innerHeight-bar,s=Math.min(innerWidth/1920,h/1080);
    deck.style.left='0';deck.style.transform='translate('+(innerWidth-1920*s)/2+'px,'+(h-1080*s)/2+'px) scale('+s+')';
  }
  function show(n,push){
    cur=Math.max(0,Math.min(slides.length-1,n));
    slides.forEach(function(s,i){s.classList.toggle('on',i===cur);s.inert=wide.matches&&i!==cur});
    [cur+1,cur+2].forEach(function(i){if(slides[i])slides[i].querySelectorAll('img').forEach(function(m){m.loading='eager'})});
    $('count').textContent=(cur+1)+' / '+slides.length;$('prev').disabled=cur===0;$('next').disabled=cur===slides.length-1;
    var j=cur;while(j&&!$('jump').querySelector('[value="'+slides[j].id+'"]'))j--;$('jump').value=slides[j].id;
    $('notes').disabled=!slides[cur].querySelector('.notes');
    if(push&&wide.matches)history.replaceState(null,'','#'+slides[cur].id);
  }
  function go(d){show(cur+d,true)}
  function notes(){$('notes').setAttribute('aria-pressed',document.body.classList.toggle('show-notes'))}
  function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}
  $('prev').onclick=function(){go(-1)};$('next').onclick=function(){go(1)};$('notes').onclick=notes;$('full').onclick=full;
  $('jump').onchange=function(){location.hash=this.value;this.blur()};
  if(!document.documentElement.requestFullscreen)$('full').hidden=true;
  addEventListener('keydown',function(e){
    if(!wide.matches||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='SELECT')return;
    var k=e.key,onBtn=/^(BUTTON|A)$/.test(e.target.tagName);
    if(k==='ArrowRight'||k==='PageDown'||(k===' '&&!onBtn))go(1);else if(k==='ArrowLeft'||k==='PageUp')go(-1);
    else if(k==='Home')show(0,true);else if(k==='End')show(slides.length-1,true);
    else if(k==='n'||k==='N')notes();else if(k==='f'||k==='F')full();else return;
    e.preventDefault();
  });
  addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',function(e){if(x0===null||!wide.matches)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))go(dx<0?1:-1)},{passive:true});
  addEventListener('hashchange',function(){show(ix())});
  addEventListener('resize',fit);document.addEventListener('fullscreenchange',fit);
  wide.addEventListener('change',function(){show(cur);fit()});
  addEventListener('beforeprint',function(){deck.style.transform='none';document.querySelectorAll('img').forEach(function(m){m.loading='eager'})});addEventListener('afterprint',fit);
  show(ix());fit();
})();

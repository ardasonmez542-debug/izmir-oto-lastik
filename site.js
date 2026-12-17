/* Yol yardım talebi: doldurulan bilgileri hazır WhatsApp mesajına çevirir. */
(function(){
  var f=document.getElementById('talep');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();
    var s=f.querySelector('input[name=sorun]:checked').value,
        yer=document.getElementById('yer').value.trim(),
        olcu=document.getElementById('olcu').value.trim(),
        m='Merhaba, '+s+'.\nKonum: '+(yer?yer+', ':'')+'Buca, İzmir'+(olcu?'\nLastik ölçüsü: '+olcu:'')+'\nCanlı konumumu birazdan paylaşıyorum.',
        a='https://wa.me/905384807976?text='+encodeURIComponent(m);
    document.getElementById('wa-ac').href=a;
    document.getElementById('sonuc').hidden=false;
    window.open(a,'_blank','noopener');
  });
  var m=document.querySelector('.mobil-menu');
  if(m){
    document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.open=false});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
  }
})();
/* Kaydırma lastiği: sayfanın neresindeysek sağdaki lastik oraya yuvarlanır. Tarayıcı çubuğunun yerine geçer, fareyle sürüklenir. */
(function(){
  var y=document.createElement('div');
  y.className='teker-yol';y.setAttribute('aria-hidden','true');y.hidden=true;
  y.innerHTML='<i></i><div class="teker"><svg viewBox="0 0 40 40"><circle class="l" cx="20" cy="20" r="19"/><circle class="d" cx="20" cy="20" r="17.6" stroke-width="2.4" stroke-dasharray="2.6 2.93"/><circle class="j" cx="20" cy="20" r="11.5"/><path class="k" stroke-width="2.8" d="M20 20V9.5M20 20l10-3.2M20 20l6.2 8.5M20 20l-6.2 8.5M20 20l-10-3.2"/><circle class="g" cx="20" cy="20" r="3.6"/></svg></div>';
  document.body.appendChild(y);
  var cizgi=y.firstChild,t=y.lastChild,s=t.firstChild,sade=matchMedia('(prefers-reduced-motion:reduce)'),kaydir=0,yol=0,boy=0,kare=0;
  function ciz(){
    kare=0;
    var m=Math.min(Math.max(scrollY/kaydir,0),1)*yol;
    t.style.transform='translate3d(0,'+m+'px,0)';
    s.style.transform=sade.matches?'':'rotate('+m/(Math.PI*boy)*360+'deg)'; /* gerçek yuvarlanma: gittiği yol kadar döner */
    cizgi.style.transform='scaleY('+(m+boy/2)/(yol+boy)+')';
  }
  function olc(){
    kaydir=document.documentElement.scrollHeight-innerHeight;
    y.hidden=kaydir<(y.hidden?300:200); /* kısa sayfada gerek yok, tarayıcının çubuğu kalır */
    document.documentElement.classList.toggle('teker-var',!y.hidden);
    if(y.hidden)return;
    boy=t.offsetWidth;yol=Math.max(y.clientHeight-boy,1);ciz();
  }
  var pay=0;
  function git(e){scrollTo({top:(e.clientY-pay-y.getBoundingClientRect().top)/yol*kaydir,behavior:'instant'})}
  function birak(){y.classList.remove('tut');y.onpointermove=null}
  y.addEventListener('pointerdown',function(e){
    if(e.button)return;
    var k=t.getBoundingClientRect();
    pay=e.clientY>=k.top&&e.clientY<=k.bottom?e.clientY-k.top:boy/2; /* lastiği tuttuğun yerden sürüklenir */
    e.preventDefault();y.setPointerCapture(e.pointerId);y.classList.add('tut');y.onpointermove=git;git(e);
  });
  y.addEventListener('pointerup',birak);y.addEventListener('pointercancel',birak);
  addEventListener('scroll',function(){if(!kare&&!y.hidden)kare=requestAnimationFrame(ciz)},{passive:true});
  addEventListener('resize',olc);addEventListener('load',olc);
  if('ResizeObserver' in window)new ResizeObserver(olc).observe(document.body);
  olc();
})();

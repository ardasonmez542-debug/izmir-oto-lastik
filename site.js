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

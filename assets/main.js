(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var t=$('#toast');
  if(t){var x=$('#tx');if(x)x.addEventListener('click',function(){t.hidden=true})}
  $$('.cp').forEach(function(b){b.addEventListener('click',function(){
    var v=b.getAttribute('data-copy');
    var done=function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1500)};
    var fallback=function(){var el=b.previousElementSibling;if(el&&window.getSelection){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,fallback)}else fallback();
  })});
  $$('.chips2').forEach(function(box){
    var g=document.getElementById(box.getAttribute('data-target')),cs=$$('.chip',box),items=$$('.gi',g);
    cs.forEach(function(c){c.addEventListener('click',function(){
      cs.forEach(function(o){o.classList.toggle('on',o===c)});
      var f=c.getAttribute('data-f');
      items.forEach(function(i){i.hidden=!(f==='all'||i.getAttribute('data-cat')===f)});
    })});
  });
  var lb=$('#lb');if(!lb)return;
  var li=$('#li'),lc=$('#lc'),cur=0,list=[];
  function vis(b){return $$('.gb',b.closest('.masonry')).filter(function(x){return !x.parentNode.hidden})}
  function show(n){
    cur=(n+list.length)%list.length;var b=list[cur];
    li.src=b.getAttribute('data-full');li.alt=b.getAttribute('data-t');
    lc.innerHTML='';lc.appendChild(document.createTextNode(b.getAttribute('data-t')));
    var em=document.createElement('em');em.textContent=b.getAttribute('data-c')+'  ('+(cur+1)+' of '+list.length+')';lc.appendChild(em);
  }
  function open(b){list=vis(b);show(list.indexOf(b));lb.hidden=false;document.body.style.overflow='hidden';$('#lx').focus()}
  function close(){lb.hidden=true;document.body.style.overflow='';var b=list[cur];if(b)b.focus()}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.gb');if(b)open(b)});
  $('#lx').addEventListener('click',close);
  $('#lp').addEventListener('click',function(){show(cur-1)});
  $('#lr').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
  });
})();

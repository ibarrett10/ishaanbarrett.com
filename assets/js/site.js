// Live clock and back-to-top behaviour.
(function(){
  var c=document.getElementById('clock');
  var tz=c?c.getAttribute('data-tz')||'America/New_York':'America/New_York';
  function tick(){try{c.textContent=new Date().toLocaleTimeString('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'})}catch(e){}}
  if(c){tick();setInterval(tick,30000);}
  function up(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}
  ['totop','brand'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('click',up)});
})();

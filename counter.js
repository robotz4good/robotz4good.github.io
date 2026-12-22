/* robotz4good anonymous visit counter.
   Sends only: which page, "first visit ever on this browser?" and "first visit today?".
   No IDs, no cookies, no names. The browser remembers its own last-visit day per page. */
(function(){
  var URL='https://script.google.com/macros/s/AKfycbyLzC0E3gq2Sy-prvExcdknjH77-HGPFWIlA3c8dt_zep2veDDhfTMJNaOUrrmun37M/exec';  /* the robotz4good usage web app /exec URL goes here */
  try{
    if(!URL)return;
    var me=document.currentScript,page=(me&&me.getAttribute('data-page'))||'';
    if(!page){var f=(location.pathname.split('/').pop()||'index.html').replace('.html','');page=({'':'lobby',index:'lobby',room:'room234'})[f]||(location.pathname.indexOf('/games/')>-1?'games':f)}
    var d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),K='r4g-visits',m={};
    try{m=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
    var n=m[page]?0:1,t=m[page]===day?0:1;m[page]=day;
    try{localStorage.setItem(K,JSON.stringify(m))}catch(e){}
    var q='?p='+encodeURIComponent(page)+'&n='+n+'&d='+t;
    if(navigator.sendBeacon){try{if(navigator.sendBeacon(URL+q))return}catch(e){}}
    (new Image()).src=URL+q;
  }catch(e){}
})();

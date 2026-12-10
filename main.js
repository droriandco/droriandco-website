window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
(function(){
  var ENDPOINT='https://script.google.com/macros/s/AKfycbwNPRiKkuitKl09D6stErjjNvCX049WBrt2qTP_oi7zMvpBVJv5Dfnt1xrLBQPDhInpbg/exec';
  var f=document.getElementById('notify'), btn=document.getElementById('submit-btn'), msg=document.getElementById('status-msg'), input=document.getElementById('email');
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var v=input.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ msg.textContent='Please enter a valid email address.'; input.setAttribute('aria-invalid','true'); input.focus(); return; }
    input.removeAttribute('aria-invalid'); btn.disabled=true; msg.textContent='Sending\u2026';
    var body=new URLSearchParams({email:v, company:f.hpfield.value});
    fetch(ENDPOINT,{method:'POST', body:body})
      .then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.ok){ f.reset(); btn.disabled=false; msg.textContent='Thank you. You will hear from us at launch.'; window.va('event',{name:'Signup'}); }
        else if(d && d.error==='invalid_email'){ msg.textContent='Please enter a valid email address.'; btn.disabled=false; }
        else { msg.textContent='Something went wrong. Please try again later.'; btn.disabled=false; }
      })
      .catch(function(){ msg.textContent='Something went wrong. Please try again later.'; btn.disabled=false; });
  });
})();

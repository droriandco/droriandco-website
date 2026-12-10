window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
(function(){
  var ENDPOINT='https://script.google.com/macros/s/AKfycbwNPRiKkuitKl09D6stErjjNvCX049WBrt2qTP_oi7zMvpBVJv5Dfnt1xrLBQPDhInpbg/exec';
  var f=document.getElementById('notify'), btn=document.getElementById('submit-btn'), msg=document.getElementById('status-msg'), input=document.getElementById('email');
  var INVALID='That email address looks incomplete. Please check it.';
  var FAILED="That didn't go through. Please try again in a minute.";
  function invalid(){ msg.textContent=INVALID; input.setAttribute('aria-invalid','true'); btn.disabled=false; input.readOnly=false; input.focus(); }
  function failed(){ msg.textContent=FAILED; btn.disabled=false; input.readOnly=false; }
  // Typing again clears the incomplete-email state (border and message). A network-failure message stays until the next send.
  input.addEventListener('input', function(){
    if(input.hasAttribute('aria-invalid')){ input.removeAttribute('aria-invalid'); msg.textContent=''; }
  });
  f.addEventListener('submit', function(e){
    e.preventDefault();
    if(btn.disabled) return;
    var v=input.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ invalid(); return; }
    input.removeAttribute('aria-invalid'); btn.disabled=true; input.readOnly=true; msg.textContent='Sending…';
    // The hidden field is named hpfield in the HTML so autofill leaves it alone; the script still receives it as "company".
    var body=new URLSearchParams({email:v, company:f.hpfield.value});
    fetch(ENDPOINT,{method:'POST', body:body})
      .then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.ok){
          // Lock the form instead of resetting it, so the same address is not sent twice. The button stays disabled and reads Done. textContent only: v is user-typed.
          input.disabled=true;
          btn.textContent='Done'; btn.dataset.done='1';
          msg.textContent="Thanks. We'll email "+v+" when we open. Wrong address? Reload the page and send the right one.";
          window.va('event',{name:'Signup'});
        }
        else if(d && d.error==='invalid_email'){ invalid(); }
        else { failed(); }
      })
      .catch(failed);
  });
})();

(function(){
var go=document.getElementById('q-go');
if(go){go.addEventListener('click',function(e){e.preventDefault();var p=new URLSearchParams();[['from','q-from'],['to','q-to'],['depart','q-date']].forEach(function(m){var v=document.getElementById(m[1]).value;if(v)p.set(m[0],v);});var q=p.toString();location.href=go.getAttribute('href')+(q?'?'+q:'');});}
if(document.getElementById('form')){new URLSearchParams(location.search).forEach(function(v,k){var el=document.getElementById(k);if(el)el.value=v;});}
var f=document.getElementById('form');
if(f&&window.fetch){f.addEventListener('submit',function(e){e.preventDefault();var b=document.getElementById('send'),s=document.getElementById('form-status'),label=b.textContent;
function say(m){s.textContent=m;s.hidden=false;}
b.disabled=true;b.textContent='Sending';s.hidden=true;
fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)}).then(function(r){return r.json();}).then(function(d){if(!d.success)throw new Error();
var h=document.createElement('div');h.setAttribute('role','status');h.tabIndex=-1;h.style.cssText='display:flex;flex-direction:column;gap:12px;padding:32px 0';
var t=document.createElement('h2');t.textContent='Request Received';t.style.cssText="margin:0;font-family:'Bodoni Moda',Didot,serif;font-weight:500;font-size:32px;line-height:1.15;color:#1F2A33";
var p=document.createElement('p');p.textContent='Thank you. Your advisor will reply within 60 minutes with aircraft options and complete pricing.';p.style.cssText='margin:0;font-size:17px;line-height:1.6;color:#1F2A33;max-width:560px';
h.appendChild(t);h.appendChild(p);f.parentNode.replaceChild(h,f);h.focus();h.scrollIntoView({block:'center'});
}).catch(function(){b.disabled=false;b.textContent=label;say('Your request did not send. Please try again, or email hello@flywestridge.com.');});});}
})();

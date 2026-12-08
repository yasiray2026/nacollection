document.getElementById("yr").textContent=new Date().getFullYear();
var bg=document.getElementById("bg"),nv=document.getElementById("nv");bg.onclick=function(){var o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
var CONFIG={whatsapp:"923712489191",formEndpoint:"",formKey:""};
var cf=document.getElementById("cf");
if(cf)cf.onsubmit=async function(e){e.preventDefault();var g=function(i){return document.getElementById(i)},s=g("cfs"),bt=g("cfb"),n=g("nm").value.trim(),m=g("em").value.trim(),t=g("ms").value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(m)||!t){s.textContent="Please enter your name, a valid email address and a message.";return}
if(cf.elements.botcheck.value)return;
var txt="Hello N A Collection, I am "+n+" ("+m+"). "+t,wa="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(txt);
if(!CONFIG.formEndpoint){s.innerHTML='Thank you! <a href="'+wa+'" style="color:var(--rose)">Tap here to send your message on WhatsApp</a>.';window.location.href=wa;return}
bt.disabled=true;s.textContent="Sending...";
try{var body={name:n,email:m,message:t,subject:"New message from nacollection.com"};if(CONFIG.formKey)body.access_key=CONFIG.formKey;
var r=await fetch(CONFIG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(body)});
if(!r.ok)throw 0;cf.reset();s.textContent="Thank you! Your message has been sent. We will reply soon."}
catch(_){s.innerHTML='Sorry, your message could not be sent. <a href="'+wa+'" style="color:var(--rose)">Send it on WhatsApp instead</a>.'}
bt.disabled=false};
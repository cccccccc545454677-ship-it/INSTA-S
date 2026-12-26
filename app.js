const $=s=>document.querySelector(s);
let authMode="login";
document.querySelectorAll(".auth-tabs button").forEach(button=>button.addEventListener("click",()=>{
  authMode=button.dataset.mode;
  document.querySelectorAll(".auth-tabs button").forEach(item=>item.classList.toggle("active",item===button));
  $("#confirm-wrap").hidden=authMode!=="register";
  $("#password").autocomplete=authMode==="register"?"new-password":"current-password";
  $("#auth-submit").textContent=authMode==="register"?"ساخت حساب نمایشی":"ورود نمایشی";
  $("#auth-note").textContent="نسخه نمایشی — حساب‌ها هنوز روی سرور ساخته نمی‌شوند.";
}));
$("#auth-form").addEventListener("submit",e=>{
  e.preventDefault();
  const username=$("#username").value.trim(),password=$("#password").value;
  if(!/^\d+$/.test(username)){alert("نام کاربری باید فقط شامل عدد باشد.");return;}
  if(password.length<6){alert("رمز عبور باید حداقل ۶ نویسه باشد.");return;}
  if(authMode==="register"&&password!==$("#confirm-password").value){alert("تکرار رمز عبور با رمز اصلی یکسان نیست.");return;}
  if(authMode==="register"){alert("ظاهر فرم ثبت‌نام آماده است؛ برای ساخت حساب واقعی باید سرور و پایگاه داده متصل شود.");return;}
  $("#welcome").hidden=true;$("#social").hidden=false;
});
function addPost(){const text=prompt("متن پست خود را بنویسید:");if(!text)return;const article=document.createElement("article");article.className="post";article.innerHTML='<div class="post-user"><div class="avatar">ش</div><b>شما</b><span>• همین الان</span></div><div class="post-image">INSTA S</div><div class="post-actions"><button class="like">♡ پسندیدن</button><button>◯ دیدگاه</button><button>↗ اشتراک</button></div><p><b>شما</b> '+escapeHtml(text)+'</p>';$("#feed").prepend(article);}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#new-post").addEventListener("click",addPost);$("#nav-create").addEventListener("click",()=>{if(!$("#social").hidden)addPost();});
$("#add-story").addEventListener("click",()=>alert("افزودن استوری در مرحله بعد ساخته می‌شود."));
document.addEventListener("click",e=>{if(e.target.classList.contains("like"))e.target.textContent=e.target.textContent.includes("پسندیدن")?"♥ پسندیده شد":"♡ پسندیدن";});

const $=s=>document.querySelector(s);
const form=$("#login-form");
form.addEventListener("submit",e=>{e.preventDefault();const u=$("#username").value.trim();if(!/^\d+$/.test(u)){alert("نام کاربری باید فقط عدد باشد.");return;}$("#welcome").hidden=true;$("#social").hidden=false;});
function addPost(){const text=prompt("متن پست خود را بنویسید:");if(!text)return;const article=document.createElement("article");article.className="post";article.innerHTML='<div class="post-user"><div class="avatar">ش</div><b>شما</b><span>• همین الان</span></div><div class="post-image">INSTA S</div><div class="post-actions"><button class="like">♡ پسندیدن</button><button>◯ دیدگاه</button><button>↗ اشتراک</button></div><p><b>شما</b> '+escapeHtml(text)+'</p>';$("#feed").prepend(article);}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#new-post").addEventListener("click",addPost);$("#nav-create").addEventListener("click",()=>{if(!$("#social").hidden)addPost();});
$("#add-story").addEventListener("click",()=>alert("افزودن استوری در نسخه بعدی پیاده‌سازی می‌شود."));
document.addEventListener("click",e=>{if(e.target.classList.contains("like")){e.target.textContent=e.target.textContent.includes("پسندیدن")?"♥ پسندیده شد":"♡ پسندیدن";}});

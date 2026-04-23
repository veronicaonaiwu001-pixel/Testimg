
// === FULL AI + UI PATCH ===

// state
let currentPage = "chat";

function switchPage(page){
  currentPage = page;
  document.querySelectorAll(".page").forEach(p=>p.style.display="none");
  const el = document.getElementById(page);
  if(el) el.style.display = "block";
}

// loader
function showLoader(container){
  const loader = document.createElement("div");
  loader.className = "loader";
  loader.innerText = "...";
  container.appendChild(loader);
  return loader;
}

// chat
async function sendMessage(input, container){
  const msg = input.value.trim();
  if(!msg) return;

  const user = document.createElement("div");
  user.className = "msg user";
  user.innerText = msg;
  container.appendChild(user);

  const loader = showLoader(container);

  input.value = "";

  try{
    if(msg.toLowerCase().includes("create image")){
      const url = "https://apis.prexzyvilla.site/ai/realistic?prompt=" + encodeURIComponent(msg);
      loader.remove();

      const img = document.createElement("img");
      img.src = url;
      img.style.maxWidth = "200px";

      const link = document.createElement("a");
      link.href = url;
      link.innerText = "Download";
      link.download = "image.png";

      container.appendChild(img);
      container.appendChild(link);
      return;
    }

    const res = await fetch("https://apis.prexzyvilla.site/ai/ch?q=" + encodeURIComponent(msg));
    const text = await res.text();

    loader.remove();

    const bot = document.createElement("div");
    bot.className = "msg bot";
    bot.innerText = text;
    container.appendChild(bot);

  }catch(e){
    loader.remove();
  }
}

// init fix
window.addEventListener("DOMContentLoaded", ()=>{
  switchPage("chat");

  const btnSettings = document.getElementById("openSettings");
  const btnChat = document.getElementById("openChat");

  if(btnSettings) btnSettings.onclick = ()=>switchPage("settings");
  if(btnChat) btnChat.onclick = ()=>switchPage("chat");
});

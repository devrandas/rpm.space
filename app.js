const games = [
 {id:"yulegeyu",name:"YuLeGeYu",category:"Puzzle",emoji:"🐟",colors:["#8bd7d0","#42a7a0"],status:"Coming soon",description:"A relaxing tile-matching challenge."},
 {id:"tile-match",name:"Tile Match",category:"Puzzle",emoji:"🧩",colors:["#b7a8ff","#7966dc"]},
 {id:"block-puzzle",name:"Block Puzzle",category:"Puzzle",emoji:"🧱",colors:["#ffbd85","#ed875c"]},
 {id:"fruit-merge",name:"Fruit Merge",category:"Casual",emoji:"🍉",colors:["#ffb6c5","#e76c91"]},
 {id:"space-runner",name:"Space Runner",category:"Arcade",emoji:"🚀",colors:["#8eb9ff","#5278dc"]},
 {id:"neon-racer",name:"Neon Racer",category:"Racing",emoji:"🏎️",colors:["#f7a6a0","#df5b65"]},
 {id:"brain-quiz",name:"Brain Quiz",category:"Strategy",emoji:"🧠",colors:["#f7d98d","#d6a93f"]},
 {id:"hoop-stars",name:"Hoop Stars",category:"Sports",emoji:"🏀",colors:["#ffbd8c","#e57c3f"]},
 {id:"tiny-adventure",name:"Tiny Adventure",category:"Adventure",emoji:"🗺️",colors:["#9fd6a5","#5baf7b"]},
 {id:"cat-cafe",name:"Cat Cafe",category:"Casual",emoji:"🐱",colors:["#f2c5a5","#d58d72"]}
];
const categories=["All games","Puzzle","Arcade","Action","Adventure","Strategy","Casual","Sports","Racing"];
let activeCategory="All games";
const grid=document.querySelector("#gameGrid"), search=document.querySelector("#searchInput"), strip=document.querySelector("#categoryStrip");
function renderCategories(){strip.innerHTML=categories.map(c=>`<button class="category-chip ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");}
function renderGames(){const q=search.value.trim().toLowerCase();let list=games.filter(g=>(activeCategory==="All games"||g.category===activeCategory)&&g.name.toLowerCase().includes(q));const sort=document.querySelector("#sortSelect").value;if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));if(sort==="newest")list.reverse();grid.innerHTML=list.map(g=>`<article class="game-card"><div class="game-art" style="background:linear-gradient(135deg,${g.colors[0]},${g.colors[1]})"><span class="game-emoji">${g.emoji}</span></div><div class="game-info"><div><h3 class="game-name">${g.name}</h3><p class="game-category">${g.category}</p></div><button class="play-button" data-game="${g.id}">${g.status?"Soon":"Play"}</button></div></article>`).join("");document.querySelector("#gameCount").textContent=list.length+" games";document.querySelector("#listHeading").textContent=activeCategory==="All games"?"All games":activeCategory;document.querySelector("#emptyState").hidden=list.length!==0;}
strip.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;renderCategories();renderGames();});
search.addEventListener("input",renderGames);document.querySelector("#sortSelect").addEventListener("change",renderGames);document.querySelector("#resetFilters").addEventListener("click",()=>{activeCategory="All games";search.value="";renderCategories();renderGames();});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-game]");if(!b)return;const g=games.find(x=>x.id===b.dataset.game);if(g.status){alert("This game is coming soon. Stay tuned!");return;}alert("The "+g.name+" game will be added here soon.");});
const body=document.body;function setTheme(t){body.classList.toggle("dark",t==="dark");localStorage.setItem("rpm-theme",t);document.querySelector('meta[name="theme-color"]').content=t==="dark"?"#11131b":"#f6f7fb";}setTheme(localStorage.getItem("rpm-theme")||"light");document.querySelector("#themeToggle").addEventListener("click",()=>setTheme(body.classList.contains("dark")?"light":"dark"));document.querySelector("#mobileTheme").addEventListener("click",()=>setTheme(body.classList.contains("dark")?"light":"dark"));
const menu=document.querySelector("#mobileMenu"),menuButton=document.querySelector("#menuToggle");menuButton.addEventListener("click",()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute("aria-expanded",String(open));});menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.hidden=true;menuButton.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();renderCategories();renderGames();
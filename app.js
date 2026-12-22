const games = [
 {id:"sticky-monkey",name:"Sticky Monkey",category:"Arcade",emoji:"🐒",colors:["#a9d6b2","#438d68"],url:"./Sticky%20Monkey/",description:"A fun physics-based monkey adventure."},
 {id:"tile-match",name:"Tile Match",category:"Puzzle",emoji:"🧩",colors:["#b7a8ff","#7966dc"],url:"./Tile%20Match/",description:"Match tiles and clear the board."},
 {id:"zombie-breaker",name:"Zombie Breaker",category:"Action",emoji:"🧟",colors:["#a8c88e","#557a48"],url:"./Zombie%20Breaker/",description:"Break through the zombie challenge."},
 {id:"animal-puzzle",name:"Animal Puzzle",category:"Puzzle",emoji:"🐾",colors:["#b8dfb0","#6caa78"],url:"./Animal%20Puzzle/",description:"A cheerful animal-themed puzzle game."},
 {id:"cat-challenge",name:"Cat Challenge",category:"Casual",emoji:"🐱",colors:["#f5c4d7","#dc8eaa"],url:"./Cat%20Challenge/",description:"A playful cat challenge."},
 {id:"jumping-frog",name:"Jumping Frog",category:"Arcade",emoji:"🐸",colors:["#b5df8e","#6aaf58"],url:"./Jumping%20Frog/",description:"Jump through a lively frog adventure."},
 {id:"watermelon-juice-filler",name:"Watermelon Juice Filler",category:"Casual",emoji:"🍉",colors:["#f8b5a7","#e66d68"],url:"./Watermelon%20Juice%20Filler/",description:"A fun watermelon juice-filling game."},
 {id:"animal-rescue",name:"Animal Rescue",category:"Adventure",emoji:"🐾",colors:["#b7e2b1","#5eaa79"],url:"./Animal%20Rescue/Animal%20Rescue_Html/",description:"Rescue animals in this colorful adventure."},
 {id:"color-fun",name:"Color Fun",category:"Casual",emoji:"🎨",colors:["#f4c1e1","#9a82df"],url:"./Color%20Fun/Color%20Fun_Html/",description:"A bright and relaxing color game."},
 {id:"yulegeyu",name:"YuLeGeYu",category:"Puzzle",emoji:"🐟",colors:["#8bd7d0","#42a7a0"],status:"Coming soon",description:"A relaxing tile-matching challenge."},
 {id:"block-puzzle",name:"Block Puzzle",category:"Puzzle",emoji:"🧱",colors:["#ffbd85","#ed875c"],status:"Coming soon"},
 {id:"fruit-merge",name:"Fruit Merge",category:"Casual",emoji:"🍉",colors:["#ffb6c5","#e76c91"],status:"Coming soon"},
 {id:"space-runner",name:"Space Runner",category:"Arcade",emoji:"🚀",colors:["#8eb9ff","#5278dc"],status:"Coming soon"},
 {id:"neon-racer",name:"Neon Racer",category:"Racing",emoji:"🏎️",colors:["#f7a6a0","#df5b65"],status:"Coming soon"},
 {id:"brain-quiz",name:"Brain Quiz",category:"Strategy",emoji:"🧠",colors:["#f7d98d","#d6a93f"],status:"Coming soon"},
 {id:"hoop-stars",name:"Hoop Stars",category:"Sports",emoji:"🏀",colors:["#ffbd8c","#e57c3f"],status:"Coming soon"},
 {id:"tiny-adventure",name:"Tiny Adventure",category:"Adventure",emoji:"🗺️",colors:["#9fd6a5","#5baf7b"],status:"Coming soon"},
 {id:"cat-cafe",name:"Cat Cafe",category:"Casual",emoji:"🐱",colors:["#f2c5a5","#d58d72"],status:"Coming soon"}
];
const categories=["All games","Puzzle","Arcade","Action","Adventure","Strategy","Casual","Sports","Racing"];
let activeCategory="All games";
const grid=document.querySelector("#gameGrid"), search=document.querySelector("#searchInput"), strip=document.querySelector("#categoryStrip");
function renderCategories(){strip.innerHTML=categories.map(c=>`<button class="category-chip ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");}
function renderGames(){const q=search.value.trim().toLowerCase();let list=games.filter(g=>(activeCategory==="All games"||g.category===activeCategory)&&g.name.toLowerCase().includes(q));const sort=document.querySelector("#sortSelect").value;if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));if(sort==="newest")list.reverse();grid.innerHTML=list.map(g=>`<article class="game-card"><div class="game-art" style="background:linear-gradient(135deg,${g.colors[0]},${g.colors[1]})"><span class="game-emoji">${g.emoji}</span></div><div class="game-info"><div><h3 class="game-name">${g.name}</h3><p class="game-category">${g.category}</p></div>${g.url?`<a class="play-button" href="${g.url}" aria-label="Play ${g.name}">Play</a>`:`<span class="play-button coming-soon" aria-label="${g.name} coming soon">Soon</span>`}</div></article>`).join("");document.querySelector("#gameCount").textContent=list.length+" games";document.querySelector("#listHeading").textContent=activeCategory==="All games"?"All games":activeCategory;document.querySelector("#emptyState").hidden=list.length!==0;}
strip.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;renderCategories();renderGames();});
search.addEventListener("input",renderGames);document.querySelector("#sortSelect").addEventListener("change",renderGames);document.querySelector("#resetFilters").addEventListener("click",()=>{activeCategory="All games";search.value="";renderCategories();renderGames();});
const body=document.body;function setTheme(t){body.classList.toggle("dark",t==="dark");localStorage.setItem("rpm-theme",t);document.querySelector('meta[name="theme-color"]').content=t==="dark"?"#11131b":"#f6f7fb";}setTheme(localStorage.getItem("rpm-theme")||"light");document.querySelector("#themeToggle").addEventListener("click",()=>setTheme(body.classList.contains("dark")?"light":"dark"));document.querySelector("#mobileTheme").addEventListener("click",()=>setTheme(body.classList.contains("dark")?"light":"dark"));
const menu=document.querySelector("#mobileMenu"),menuButton=document.querySelector("#menuToggle");menuButton.addEventListener("click",()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute("aria-expanded",String(open));});menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.hidden=true;menuButton.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();renderCategories();renderGames();

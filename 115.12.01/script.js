const awards = [
  { id:"01", title:"島嶼日常・地方品牌識別", category:"視覺設計", prize:"金點新秀設計獎｜入圍", year:"2025", author:"林予安・陳家禾", image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80", alt:"以生活風格物件和色彩展示地方品牌識別", description:"以小島生活紋理為靈感，打造一套友善而有溫度的地方品牌識別。" },
  { id:"02", title:"山城有市・街區共創計畫", category:"地方創生", prize:"青年行動獎｜優選", year:"2024", author:"張庭瑄・吳哲宇", image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80", alt:"群山與日光下的小鎮景色", description:"串連街區店家與青年創作者，讓巷弄裡的故事成為可參與的城市散步。" },
  { id:"03", title:"家傳的味道・餐桌記憶展", category:"文化策展", prize:"新一代設計展｜特別獎", year:"2025", author:"許心瑜・王品妤", image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80", alt:"餐桌上擺滿繽紛料理與家常食材", description:"採集五個家庭的餐桌記憶，透過物件、聲音與氣味，重新認識家的滋味。" },
  { id:"04", title:"花磚散步・城市色彩採集", category:"文創商品", prize:"金點新秀設計獎｜優選", year:"2024", author:"謝雨庭・林伯勳", image:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80", alt:"充滿光影與植物的室內創作空間", description:"把老屋地板的花磚圖樣重新採集，發展成能帶著走的城市散步小物。" },
  { id:"05", title:"聽見市場・聲景採集計畫", category:"文化策展", prize:"放視大賞｜企劃類佳作", year:"2023", author:"劉映辰・周子晴", image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80", alt:"有人們交流的市場與街區空間", description:"用聲音地圖記錄市場裡的日常對話，留下逐漸消失的街區生活現場。" },
  { id:"06", title:"日光選物・在地好物包裝", category:"視覺設計", prize:"臺灣國際學生創意設計大賽｜入圍", year:"2023", author:"陳樂樂・李承恩", image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80", alt:"排列整齊的紙品、設計包裝與選物", description:"重新設計在地農產包裝，讓土地的故事走進日常選物與送禮體驗。" }
];

const grid = document.querySelector("#award-grid");
const search = document.querySelector("#award-search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
let activeFilter = "全部";

function renderAwards() {
  const query = search.value.trim().toLowerCase();
  const visible = awards.filter((award) => {
    const matchesFilter = activeFilter === "全部" || award.category === activeFilter;
    const haystack = `${award.title} ${award.category} ${award.prize} ${award.year} ${award.author} ${award.description}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  grid.innerHTML = visible.map((award) => `
    <article class="award-card">
      <div class="award-cover"><img src="${award.image}" alt="${award.alt}" loading="lazy" /><span class="award-index">NO. ${award.id}</span><span class="award-year">${award.year}</span></div>
      <div class="award-info"><div class="award-meta"><span class="award-category">${award.category}</span><span class="award-prize">${award.prize}</span></div><h3>${award.title}</h3><p>${award.description}</p><div class="award-divider"></div><div class="award-credit"><span>${award.author}</span><span>得獎作品&nbsp; ↗</span></div></div>
    </article>`).join("");
  count.textContent = `${String(visible.length).padStart(2, "0")} 件作品`;
  empty.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    renderAwards();
  });
});
search.addEventListener("input", renderAwards);
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!open));
  document.querySelector(".site-nav").classList.toggle("open", !open);
});
document.querySelectorAll(".site-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".site-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));
renderAwards();

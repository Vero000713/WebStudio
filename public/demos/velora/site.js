const products = {
  clean: [
    "柔润洁面露",
    "120 mL",
    "柔和乳露，适合作为日常洁面步骤。",
    "取适量在湿润手心揉开，轻柔按摩后以温水冲净。",
  ],
  serum: [
    "琥珀保湿精华",
    "30 mL",
    "轻薄水润，适合洁面后叠加。",
    "取少量轻按于面部，再按肤感使用面霜。",
  ],
  cream: [
    "柔雾滋养面霜",
    "50 g",
    "丝绒乳霜质地，适合干燥时或晚间使用。",
    "以指腹将少量面霜均匀涂于面部，干燥部位可适度叠加。",
  ],
};
function setupChoices(selector, onSelect) {
  const buttons = [...document.querySelectorAll(selector)];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const item of buttons)
        item.setAttribute("aria-pressed", String(item === button));
      onSelect(button.dataset);
    });
  }
}
setupChoices("[data-filter]", ({ filter }) => {
  for (const card of document.querySelectorAll("[data-kind]"))
    card.hidden = filter !== "all" && card.dataset.kind !== filter;
});
const detail = document.querySelector("#detail");
function showProduct(key) {
  const [name, size, note, use] = products[key];
  for (const [field, value] of Object.entries({ name, size, note, use })) {
    document.querySelector("#detail-" + field).textContent = value;
  }
  const image = document.querySelector("#detail-photo");
  image.src = key + ".webp";
  image.alt = name;
  detail.showModal();
}
for (const button of document.querySelectorAll("[data-product]")) {
  button.addEventListener("click", () => showProduct(button.dataset.product));
}
let matchedProduct = "serum";
setupChoices("[data-match]", ({ match }) => {
  matchedProduct = match;
  const [name, size, note] = products[match];
  document.querySelector("#match-name").textContent = name;
  document.querySelector("#match-size").textContent = size;
  document.querySelector("#match-note").textContent = note;
  document.querySelector("#match-photo").src = match + ".webp";
});
document
  .querySelector("#match-open")
  .addEventListener("click", () => showProduct(matchedProduct));
const texture = document.querySelector("#texture");
const range = document.querySelector("#texture-range");
range.addEventListener("input", () =>
  texture.style.setProperty("--split", range.value + "%"),
);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const hero = document.querySelector(".hero");
  let framePending = false;
  window.addEventListener(
    "scroll",
    () => {
      if (framePending || window.scrollY > hero.offsetHeight) return;
      framePending = true;
      requestAnimationFrame(() => {
        hero.style.setProperty(
          "--hero-progress",
          Math.min(window.scrollY / hero.offsetHeight, 1),
        );
        framePending = false;
      });
    },
    { passive: true },
  );
}
const ingredients = [
  ["甘油", "常见的保湿成分。我们用它说明为什么补水精华通常放在面霜之前。"],
  ["角鲨烷", "常见的润肤成分，适合用来理解乳霜为何比水状精华更有包覆感。"],
];
setupChoices("[data-ingredient]", ({ ingredient }) => {
  document.querySelector("#ingredient").textContent =
    ingredients[ingredient][0];
  document.querySelector("#ingredient-text").textContent =
    ingredients[ingredient][1];
});
const routine = document.querySelector("#routine");
const morning = routine.innerHTML;
setupChoices("[data-time]", ({ time }) => {
  routine.innerHTML =
    time === "am"
      ? morning
      : "<li><strong>卸妆及洁面</strong><span>按当天使用的彩妆和防晒选择清洁方式。</span></li><li><strong>轻按精华</strong><span>待表面吸收后再使用乳霜。</span></li><li><strong>涂抹面霜</strong><span>在容易干燥的部位轻轻叠加。</span></li>";
});
document.querySelector("#open-contact").onclick = () =>
  document.querySelector("#enquiry").showModal();
document.querySelector("#copy").onclick = async () => {
  const input = document.querySelector("textarea");
  const status = document.querySelector("#status");
  try {
    await navigator.clipboard.writeText(input.value);
    status.textContent = "已复制";
  } catch {
    input.select();
    status.textContent = "已选中内容，请手动复制。";
  }
};
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
    },
    { rootMargin: "0px 0px 36px" },
  );
  document
    .querySelectorAll("main section:not(.hero) h2,.texture")
    .forEach((element) => observer.observe(element));
}

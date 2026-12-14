const $ = (q) => document.querySelector(q);
const all = (q) => [...document.querySelectorAll(q)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const products = [
  [
    "HG · 25",
    "直线导轨",
    "rail",
    "双列滑块导向，适合连续搬运与机床工作台。",
    "导轨宽度",
    "25 mm",
    "工件导向",
  ],
  [
    "BS · 32",
    "滚珠丝杆",
    "screw",
    "将旋转运动转化为线性进给，适合精密定位平台。",
    "公称直径",
    "32 mm",
    "精密进给",
  ],
  [
    "LM · 80",
    "线性模组",
    "axis",
    "集成导向和驱动单元，缩短分拣设备的装配时间。",
    "模组宽度",
    "80 mm",
    "搬运定位",
  ],
];
const slides = [
  [
    "screw",
    "HENGCHUAN PRECISION",
    "精密传动",
    "始于微米",
    "为自动化设备打造高精度直线运动系统",
    "产品",
    "#products",
  ],
  [
    "robot",
    "INDUSTRIAL AUTOMATION",
    "协同运转",
    "精准到位",
    "为装配、检测与包装提供运动方案",
    "应用",
    "#application",
  ],
  [
    "building",
    "OUR FACTORY",
    "十八年",
    "专注传动",
    "走进衡川精工的精密制造基地",
    "工厂",
    "#about",
  ],
];
let slide = 0;
function fade(el) {
  if (!reduced.matches)
    el.animate(
      [
        { opacity: 0, translate: "0 16px" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 600, easing: "ease-out" },
    );
}
all(".control button").forEach(
  (btn, i) =>
    (btn.onclick = () => {
      slide = (slide + (i ? 1 : 2)) % 3;
      const [img, label, line, end, text, action, link] = slides[slide];
      $("#visual").src = img + ".webp";
      $("#visual").alt = text;
      $("#label").textContent = label;
      $("h1").innerHTML = line + "<br>" + end + "<span>。</span>";
      $("#caption").textContent = text;
      $(".lead a").href = link;
      $(".lead a").textContent = "探索" + action + "　 ↗";
      $("#current").textContent = "0" + (slide + 1);
      $(".control i").style.setProperty(
        "--progress",
        ((slide + 1) * 100) / 3 + "%",
      );
      fade($(".lead"));
      fade($("#visual"));
    }),
);
const tabs = all("#tabs button");
function select(i) {
  setZoom(false);
  const [model, name, file, desc, key, size, use] = products[i];
  tabs.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("#model").textContent = model;
  $("#product").textContent = name;
  $("#description").textContent = desc;
  $("#photo").src = file + ".webp";
  $("#photo").alt = name;
  $("dl").innerHTML =
    "<div><dt>" +
    key +
    "</dt><dd>" +
    size +
    "</dd></div><div><dt>主要用途</dt><dd>" +
    use +
    "</dd></div>";
  fade($("#photo"));
  fade($(".info"));
}
tabs.forEach((b, i) => (b.onclick = () => select(i)));
select(0);
$("table").innerHTML =
  "<tr><th>系列</th><th>类型</th><th>规格</th><th>用途</th></tr>" +
  products
    .map(
      ([m, n, , , k, s, u]) =>
        "<tr><td>" +
        m +
        "</td><td>" +
        n +
        "</td><td>" +
        k +
        " " +
        s +
        "</td><td>" +
        u +
        "</td></tr>",
    )
    .join("");
$("#compare").onclick = () => $("dialog").showModal();
$("#consult").onclick = () => {
  const product = $("#product").textContent + " " + $("#model").textContent;
  if ($("textarea").dataset.model !== product) {
    $("textarea").value =
      "咨询型号　" +
      product +
      "\n设备用途　\n有效行程　\n最大负载　\n运行速度　\n定位要求　";
    $("textarea").dataset.model = product;
  }
  $("#copy").textContent = "复制咨询单";
  $("#inquiry").showModal();
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("textarea").value);
    $("#copy").textContent = "已复制";
  } catch {
    $("textarea").select();
    $("#copy").textContent = "请手动复制";
  }
};
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        observer.unobserve(e.target);
        e.target.classList.add("enter");
        if (e.target.matches(".stats") && !reduced.matches) {
          const nodes = all(".stats b"),
            nums = nodes.map((b) => Number(b.textContent.replace(",", ""))),
            start = performance.now();
          function tick(now) {
            const t = Math.max(0, Math.min(1, (now - start) / 1200));
            nodes.forEach(
              (b, i) =>
                (b.textContent = Math.round(
                  nums[i] * (1 - (1 - t) ** 3),
                ).toLocaleString("en-US")),
            );
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
      }),
    { threshold: 0.12 },
  );
  all("h2,.display,.stats,.factory,.steps article").forEach((el, i) => {
    if (el.matches("article")) el.style.animationDelay = (i % 4) * 90 + "ms";
    observer.observe(el);
  });
}
const scene = $(".scene");
window.addEventListener(
  "scroll",
  () => {
    if (reduced.matches) return;
    const rect = scene.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0)
      $(".scene img").style.transform =
        "translateY(" +
        (-16 * (innerHeight - rect.top)) / (innerHeight + rect.height) +
        "%)";
  },
  { passive: true },
);
function setZoom(active) {
  const shot = $(".shot");
  shot.classList.toggle("zoomed", active);
  shot.style.removeProperty("--x");
  shot.style.removeProperty("--y");
  $("#zoom").setAttribute("aria-pressed", active);
  $("#zoom").textContent = active ? "− 还原图片" : "＋ 放大细节";
}
$("#zoom").onclick = () => setZoom(!$(".shot").classList.contains("zoomed"));
function focusDetail(e) {
  const shot = $(".shot");
  if (!shot.classList.contains("zoomed")) return;
  const rect = shot.getBoundingClientRect();
  const percent = (n) => Math.min(100, Math.max(0, n * 100)) + "%";
  shot.style.setProperty("--x", percent((e.clientX - rect.left) / rect.width));
  shot.style.setProperty("--y", percent((e.clientY - rect.top) / rect.height));
}
$("#photo").onpointerdown = focusDetail;
$("#photo").onpointermove = focusDetail;

for (const link of all("[data-select]")) {
  link.addEventListener("click", () => select(Number(link.dataset.select)));
}

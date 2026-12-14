const showroom = {
  tide: {
    name: "潮汐吊灯",
    note: "烟蓝玻璃适合在餐桌上方做局部照明，保留周围环境的暗部与层次。",
  },
  amber: {
    name: "余晖台灯",
    note: "琥珀玻璃将光集中在灯罩周围，适合床头、边几和阅读角的辅助照明。",
  },
  moon: {
    name: "月径壁灯",
    note: "磨砂玻璃让光线均匀扩散，适合走廊转角、玄关或床侧墙面。",
  },
};
const lampSelect = document.querySelector("#select-lamp");
const stage = document.querySelector("#light-stage");
const photo = document.querySelector("#lamp-photo");
const brightness = document.querySelector("#brightness");
const toneButtons = [...document.querySelectorAll(".tones button")];
function renderLamp() {
  const model = showroom[lampSelect.value];
  photo.src = lampSelect.value + ".webp";
  photo.alt = model.name + "的光色演示";
  document.querySelector("#lamp-name").textContent = model.name;
  document.querySelector("#lamp-note").textContent = model.note;
}
lampSelect.addEventListener("change", renderLamp);
for (const link of document.querySelectorAll("[data-pick]")) {
  link.addEventListener("click", () => {
    lampSelect.value = link.dataset.pick;
    renderLamp();
  });
}
for (const button of toneButtons) {
  button.addEventListener("click", () => {
    stage.dataset.tone = button.dataset.tone;
    for (const item of toneButtons)
      item.setAttribute("aria-pressed", String(item === button));
  });
}
function setBrightness() {
  stage.style.setProperty("--level", Number(brightness.value) / 100);
  document.querySelector("#level").value = brightness.value + "%";
}
brightness.addEventListener("input", setBrightness);
setBrightness();

const dialog = document.querySelector("#consult");
const brief = document.querySelector("#brief");
const feedback = document.querySelector("#feedback");
document.querySelector("#inquiry").addEventListener("click", () => {
  const tone = toneButtons.find(
    (button) => button.getAttribute("aria-pressed") === "true",
  );
  if (!brief.value) {
    brief.value = [
      "照明项目 · 折光 LUMENFORM",
      "参考灯具：" + showroom[lampSelect.value].name,
      "光色偏好：" + tone.textContent,
      "空间用途：",
      "安装位置与层高：",
      "预计上线或交付时间：",
    ].join("\n");
  }
  feedback.textContent = "";
  dialog.showModal();
});
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(brief.value);
    feedback.textContent = "已复制咨询清单。";
  } catch {
    brief.select();
    feedback.textContent = "已选中内容，可使用系统菜单复制。";
  }
});

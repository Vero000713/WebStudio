const productNames = { tide: "潮汐吊灯", amber: "余晖台灯", moon: "月径壁灯" };
let selectedProduct = "";
for (const link of document.querySelectorAll("[data-pick]")) {
  link.addEventListener("click", () => {
    selectedProduct = productNames[link.dataset.pick];
    document.querySelector("#selection-note").textContent =
      "已选：" + selectedProduct;
  });
}

const dialog = document.querySelector("#consult");
const brief = document.querySelector("#brief");
const feedback = document.querySelector("#feedback");
document.querySelector("#inquiry").addEventListener("click", () => {
  if (!brief.value) {
    brief.value = [
      "照明项目 · 折光 LUMENFORM",
      "参考灯具：" + selectedProduct,
      "空间用途：",
      "安装位置与层高：",
      "预计上线或交付时间：",
    ].join("\n");
  }
  if (selectedProduct)
    brief.value = brief.value.replace(
      /^参考灯具：.*$/m,
      "参考灯具：" + selectedProduct,
    );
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

<script setup lang="ts">
const enterprise = "/demos/enterprise/index.html";
const velora = "/demos/velora/index.html";
const lumenform = "/demos/lumenform/index.html";
const demo = ref(enterprise);
const preview = ref<HTMLDialogElement>(),
  requestBox = ref<HTMLDialogElement>();
const screen = ref(0),
  available = ref(0),
  starred = ref(false),
  filter = ref("全部案例");
const shown = computed(
  () =>
    filter.value === "全部案例" ||
    filter.value === "企业官网" ||
    (filter.value === "我的收藏" && starred.value),
);
const deviceWidth = computed(() => [1440, 768, 390][screen.value]!);
const scale = computed(() => Math.min(1, available.value / deviceWidth.value));
const measure = () => (available.value = window.innerWidth - 24);
function openPreview(site = enterprise) {
  demo.value = site;
  measure();
  screen.value = window.innerWidth < 650 ? 2 : 0;
  preview.value?.showModal();
}
onMounted(() => {
  measure();
  window.addEventListener("resize", measure);
  starred.value = localStorage.getItem("hc") === "yes";
});
onUnmounted(() => window.removeEventListener("resize", measure));
function favorite() {
  starred.value = !starred.value;
  localStorage.setItem("hc", starred.value ? "yes" : "no");
}
const notice = ref(""),
  refName = ref(""),
  note = ref(""),
  budget = ref("待商议"),
  contact = ref(""),
  date = ref(""),
  result = ref("");
function brief(fromCase: boolean | string = false) {
  refName.value =
    typeof fromCase === "string"
      ? fromCase
      : fromCase
        ? "衡川精工 · 企业官网"
        : "";
  result.value = "";
  requestBox.value?.showModal();
}
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    notice.value = "已复制到剪贴板";
  } catch {
    window.prompt("请手动复制", value);
  }
  setTimeout(() => (notice.value = ""), 2000);
}
function share(site = enterprise) {
  copy(new URL(site, location.origin).href);
}
function generate() {
  result.value = [
    "网站定制需求",
    refName.value && "参考案例　" + refName.value,
    "项目内容　" + note.value,
    "预期预算　" + budget.value,
    "上线时间　" + (date.value || "待商议"),
    contact.value && "联系方式　" + contact.value,
  ]
    .filter(Boolean)
    .join("\n");
}
const frames = [
  ["cover", "品牌首页"],
  ["detail", "产品选型"],
  ["line", "应用场景"],
];
const frame = ref(0),
  menu = ref(false);
const services = [
  [
    "视觉设计",
    "Design",
    "从品牌气质和客户群体出发，确定色彩、字体、影像风格和页面节奏。先看关键页面效果，再完善全站细节。",
    "首页视觉 / 品牌规范 / 移动端设计",
  ],
  [
    "交互开发",
    "Development",
    "把图纸和产品资料转化成可切换的型号、可对比的参数与可复制的询价单。按不同屏幕设计交互。",
    "响应式布局 / 动效 / 产品展示",
  ],
  [
    "发布维护",
    "Launch",
    "检查手机与桌面显示、图片加载和链接，配置网页摘要、域名和 HTTPS，交付源码与更新说明。",
    "部署上线 / 搜索优化 / 更新支持",
  ],
];
const selected = ref(0);
const hero = ref<HTMLElement>();
let observer: IntersectionObserver;
function scrollArt() {
  if (!hero.value || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const progress = Math.min(
    1,
    Math.max(0, window.scrollY / hero.value.offsetHeight),
  );
  hero.value.style.setProperty("--s", String(progress));
}
onMounted(() => {
  window.addEventListener("scroll", scrollArt, { passive: true });
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          observer.unobserve(e.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
});
onUnmounted(() => {
  observer?.disconnect();
  window.removeEventListener("scroll", scrollArt);
});
</script>
<template>
  <div id="home">
    <div class="mountains" ref="hero">
      <header>
        <a class="logo" href="#home"
          ><svg viewBox="0 0 44 32" width="37" fill="currentColor">
            <path
              d="M0 3h9l7 17 5-12 4 11-5 11H12zm19 0h9l5 12-5 11zM35 3h9l-8 18-5-11z"
            /></svg
          >WebStudio</a
        >
        <nav :class="{ expanded: menu }" @click="menu = false">
          <a href="#work">精选案例</a><a href="#services">服务内容</a
          ><a href="#about">关于我们</a>
        </nav>
        <button class="pill" @click="brief()">定制咨询　↗</button>
        <button
          class="menu"
          aria-label="切换导航"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          {{ menu ? "×" : "☰" }}
        </button>
      </header>
      <div class="billboard">
        <div class="intro">
          <small><i></i> 独立网站设计与开发工作室</small>
          <h1>Web<em>Studio</em></h1>
          <p>让你的品牌，拥有独特的线上表达。</p>
          <button class="pill" @click="openPreview()">
            体验案例 <span>↗</span>
          </button>
          <a href="#work">项目详情　↓</a>
        </div>
        <button
          class="rig"
          @click="openPreview()"
          aria-label="打开衡川精工预览"
        >
          <div class="laptop">
            <img src="/cover.webp" alt="衡川精工电脑端首页" />
          </div>
          <div class="mobile"><img src="/phone.webp" alt="手机端首页" /></div>
        </button>
      </div>
      <div class="credit">
        <a href="#work">↓　SCROLL</a><span>01　/　衡川精工</span>
      </div>
    </div>
    <main>
      <section id="work">
        <div class="bar reveal">
          <div>
            <small>01　/　SELECTED WORK</small>
            <h2>精选案例</h2>
          </div>
          <div class="filters">
            <button
              v-for="f in ['全部案例', '企业官网', '品牌展示', '我的收藏']"
              :key="f"
              :aria-pressed="filter === f"
              @click="filter = f"
            >
              {{ f }}
            </button>
          </div>
        </div>
        <article v-if="shown" class="reveal">
          <div class="gallery">
            <button class="cover" @click="openPreview()">
              <img
                :key="frame"
                :src="'/' + frames[frame]![0] + '.webp'"
                :alt="'预览' + frames[frame]![1]"
              />
            </button>
            <div class="switch">
              <button
                v-for="(f, n) in frames"
                :key="n"
                :aria-pressed="frame === n"
                @click="frame = n"
              >
                {{ f[1] }}
              </button>
            </div>
          </div>
          <div class="summary">
            <small>MANUFACTURING　 /　 CONCEPT</small>
            <h3>衡川精工</h3>
            <p>制造业企业官网 · 原创演示</p>
            <p>
              从一颗丝杆的微距特写，到整条自动化产线。用交互式产品目录，串起选型、参数对比和咨询。
            </p>
            <div class="actions">
              <button class="pill" @click="openPreview()">在线体验 ↗</button
              ><button @click="favorite" :aria-pressed="starred">
                {{ starred ? "♥ 已收藏" : "♡ 收藏" }}</button
              ><button @click="share()">复制链接</button>
            </div>
          </div>
        </article>
        <p v-if="filter === '我的收藏' && !starred">
          还没有收藏案例。<button @click="filter = '全部案例'">
            查看全部 →
          </button>
        </p>
        <article
          v-if="filter === '全部案例' || filter === '品牌展示'"
          class="velora-case"
        >
          <button class="cover" @click="openPreview(velora)">
            <img
              src="/velora-cover.webp"
              alt="维洛拉护肤品牌官网首页"
              loading="lazy"
            />
          </button>
          <div class="summary">
            <small>SKINCARE / CONCEPT</small>
            <h3>VELORA 维洛拉</h3>
            <p>护肤品牌展示官网 · 原创演示</p>
            <p>
              用全幅品牌摄影呈现产品，以可拖动的质地实验室、按肤感选品和早晚护理指南，把产品特色变成客户可以亲手体验的内容。
            </p>
            <div class="actions">
              <button class="pill" @click="openPreview(velora)">
                体验维洛拉 ↗</button
              ><button @click="share(velora)">复制链接</button>
            </div>
          </div>
        </article>
        <article
          v-if="filter === '全部案例' || filter === '品牌展示'"
          class="velora-case"
        >
          <button class="cover" @click="openPreview(lumenform)">
            <img
              src="/lumenform-cover.webp"
              alt="折光玻璃灯具展厅首页"
              loading="lazy"
            />
          </button>
          <div class="summary">
            <small>LIGHTING DESIGN / CONCEPT</small>
            <h3>LUMENFORM 折光</h3>
            <p>玻璃灯具与空间照明展示 · 原创演示</p>
            <p>
              以酒吧空间摄影呈现照明方案，依次展开吊灯、台灯与壁灯的材质和使用场景，并提供选型咨询。
            </p>
            <div class="actions">
              <button class="pill" @click="openPreview(lumenform)">
                体验折光 ↗
              </button>
              <button @click="share(lumenform)">复制链接</button>
            </div>
          </div>
        </article>
      </section>
      <section id="services" class="reveal">
        <small>02　/　EXPERTISE</small>
        <h2>服务内容</h2>
        <div class="service">
          <div>
            <button
              v-for="(item, i) in services"
              :key="i"
              :aria-pressed="selected === i"
              @click="selected = i"
            >
              {{ item[0] }} <em>{{ item[1] }}</em><span>↗</span>
            </button>
          </div>
          <div class="card" :key="selected">
            <img
              :src="
                [
                  '/alps.webp',
                  '/demos/enterprise/screw.webp',
                  '/demos/enterprise/building.webp',
                ][selected]
              "
              alt=""
              loading="lazy"
            />
            <div>
              <small>{{ services[selected]![3] }}</small>
              <p>{{ services[selected]![2] }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <section id="about">
      <div class="reveal">
        <small>03　/　ABOUT WEBSTUDIO</small>
        <h2>聊聊你的下一个网站。</h2>
        <p>
          我们是专注于企业官网和品牌体验的独立工作室。<br />从一个想法、一份产品目录，或你喜欢的案例开始。
        </p>
        <button class="pill" @click="brief()">整理我的需求　↗</button>
      </div>
    </section>
    <footer>© WebStudio <a href="#home">回到顶部 ↑</a></footer>
    <dialog ref="preview" class="preview">
      <div class="tools">
        <button @click="preview?.close()">← 返回</button>
        <div>
          <button
            v-for="(d, i) in ['电脑', '平板', '手机']"
            :aria-pressed="screen === i"
            :key="d"
            @click="screen = i"
          >
            {{ d }}
          </button>
        </div>
        <a :href="demo" target="_blank" rel="noopener">全屏 ↗</a
        ><button @click="share(demo)">分享</button
        ><button
          class="blue"
          @click="
            brief(
              demo === lumenform
                ? 'LUMENFORM 折光'
                : demo === velora
                  ? 'VELORA 维洛拉'
                  : true,
            )
          "
        >
          定制同款
        </button>
      </div>
      <div class="stage">
        <iframe
          title="案例演示"
          :src="demo"
          loading="lazy"
          :style="{
            width: deviceWidth + 'px',
            height: 'calc((100dvh - 112px) / ' + (scale || 1) + ')',
            transform: 'scale(' + scale + ')',
          }"
        ></iframe>
      </div>
      <output v-if="notice">{{ notice }}</output>
    </dialog>
    <dialog ref="requestBox" class="request">
      <button class="close" aria-label="关闭" @click="requestBox?.close()">
        ×
      </button>
      <h2>定制咨询</h2>
      <form v-if="!result" @submit.prevent="generate">
        <label>参考案例<input v-model="refName" placeholder="可选填" /></label
        ><label
          >想做什么网站？<textarea
            v-model.trim="note"
            required
            placeholder="例如，展示工厂实力和产品目录，支持英文切换"
          ></textarea>
        </label>
        <label
          >预期预算<select v-model="budget">
            <option
              v-for="b in [
                '待商议',
                '5000 元以内',
                '5000 至 10000 元',
                '10000 元以上',
              ]"
              :key="b"
            >
              {{ b }}
            </option>
          </select></label
        >
        <label
          >上线时间<input v-model="date" placeholder="例如，三周内" /></label
        ><label
          >联系方式<input v-model="contact" placeholder="选填微信或邮箱"
        /></label>
        <p>仅在本机生成，复制后发给与你沟通的设计师。</p>
        <button class="blue">生成需求清单 →</button>
      </form>
      <div v-else>
        <pre>{{ result }}</pre>
        <button class="blue" @click="copy(result)">复制清单</button
        ><button @click="result = ''">返回编辑</button>
      </div>
      <output v-if="notice">{{ notice }}</output>
    </dialog>
    <output v-if="notice">{{ notice }}</output>
  </div>
</template>
<style src="./style.css"></style>

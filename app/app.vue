<script setup lang="ts">
const demo = "/demos/enterprise/index.html";
const preview = ref<HTMLDialogElement>(),
  requestBox = ref<HTMLDialogElement>();
const screen = ref(0),
  available = ref(0),
  starred = ref(false),
  filter = ref("全部案例");
const shown = computed(() => filter.value !== "我的收藏" || starred.value);
const deviceWidth = computed(() => [1440, 768, 390][screen.value]!);
const scale = computed(() => Math.min(1, available.value / deviceWidth.value));
const measure = () => (available.value = window.innerWidth - 24);
function openPreview() {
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
function brief(fromCase = false) {
  refName.value = fromCase ? "衡川精工 · 企业官网" : "";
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
function share() {
  copy(new URL(demo, location.origin).href);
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
</script>
<template>
  <div id="home">
    <header>
      <a class="logo" href="#home"
        ><svg width="39" height="32" viewBox="0 0 40 32" fill="#304fff">
          <path d="M0 3h9l6 16L21 3h8L19 29h-8zM31 3h9L30 29h-9z" /></svg
        >WebStudio</a
      >
      <nav>
        <a href="#work">案例展示</a><a href="#services">服务内容</a
        ><a href="#about">关于工作室</a>
      </nav>
      <button class="black" @click="brief()">定制咨询　↗</button>
    </header>
    <main>
      <section class="hero">
        <div class="intro">
          <small><em></em> 独立设计工作室　 /　 OPEN FOR WORK</small>
          <h1>为品牌打造<br />独特的网站<span>。</span></h1>
          <p>从视觉设计到前端开发，定制适合你业务的数字体验。</p>
          <div class="actions">
            <a class="blue" href="#work">浏览案例　↓</a
            ><button class="link" @click="brief()">聊聊需求　↗</button>
          </div>
        </div>
        <div class="art">
          <img src="/knot.webp" alt="" fetchpriority="high" /><code
            >FIG. 01　—　CONTINUUM</code
          >
        </div>
      </section>
      <section id="work">
        <div class="bar">
          <h2>精选案例 <sup>01</sup></h2>
          <div class="filters">
            <button
              v-for="f in ['全部案例', '企业官网', '我的收藏']"
              :key="f"
              :aria-pressed="filter === f"
              @click="filter = f"
            >
              {{ f }}
            </button>
          </div>
        </div>
        <article v-if="shown">
          <button
            class="cover"
            aria-label="打开衡川精工预览"
            @click="openPreview"
          >
            <img src="/cover.webp" alt="衡川精工官网首页" /><span>↗</span>
          </button>
          <div class="summary">
            <small>01　/　MANUFACTURING</small>
            <h3>衡川精工</h3>
            <p>制造业企业官网 · 原创演示</p>
            <p>从工厂形象到产品选型，让采购方快速找到适用的传动部件。</p>
            <div class="actions">
              <button class="black" @click="openPreview">在线体验 ↗</button
              ><button @click="favorite" :aria-pressed="starred">
                {{ starred ? "♥ 已收藏" : "♡ 收藏" }}</button
              ><button @click="share">复制链接</button>
            </div>
          </div>
        </article>
        <p v-else>
          还没有收藏案例。<button class="link" @click="filter = '全部案例'">
            查看全部 →
          </button>
        </p>
      </section>
      <section id="services">
        <h2>服务内容</h2>
        <details
          v-for="(item, i) in [
            [
              '网站视觉设计',
              '结合你的品牌、图片和目标客户，设计首页视觉、栏目结构及手机端布局。',
            ],
            [
              '响应式网站开发',
              '实现产品筛选、内容展示和交互动画，适配手机、平板与桌面。',
            ],
            [
              '上线与搜索优化',
              '配置正式域名、页面摘要、结构化数据与网站地图，检查访问速度和收录条件。',
            ],
          ]"
          :key="i"
        >
          <summary>
            <small>0{{ i + 1 }}</small
            >{{ item[0] }}
          </summary>
          <p>{{ item[1] }}</p>
        </details>
      </section>
      <section id="about">
        <h2>关于 WebStudio</h2>
        <p>
          专注于企业官网和品牌网站的独立设计工作室。这里展示的是原创概念项目，你可以体验完整页面，再带着喜欢的案例和我聊定制。
        </p>
        <button class="blue" @click="brief()">整理我的需求　↗</button>
      </section>
      <footer>© WebStudio <a href="#home">回到顶部 ↑</a></footer>
    </main>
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
        ><button @click="share">分享</button
        ><button class="blue" @click="brief(true)">定制同款</button>
      </div>
      <div class="stage">
        <iframe
          title="衡川精工演示"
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

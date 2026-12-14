export default defineNuxtConfig({
  nitro: { prerender: { ignore: ["/demos/"] } },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: "zh-CN" },
      title: "WebStudio · 网站设计与开发",
      meta: [
        {
          name: "description",
          content:
            "浏览 WebStudio 原创网站案例，体验桌面与移动端交互，整理你的定制需求。",
        },
      ],
    },
  },
});

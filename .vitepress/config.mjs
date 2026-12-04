import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "107Studio",
  description: 'A VitePress site',
  base: "/",
  lang: 'zh-CN',
  head: [['link', { rel: 'icon', href: 'icon/logo.png' }]],
  markdown: {
    math: true
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/.vitepress/dist/**']
      }
    }
  },
  themeConfig: {
    logo: 'icon/logo.png',
    nav: [
      { text: '首页', link: '/' },
      {
        text: 'WB专区', items: [
          { text: 'WB首页', link: 'docs/wangbin/index' },
          { text: '圣言录', link: 'docs/wangbin/essay' },
          { text: '小说', link: 'docs/wangbin/novel' },
          { text: '学士学位论文', link: 'docs/wangbin/thesis' }
        ]
      },
      {
        text: '呕心沥血集', items: [
          { text: '全集', link: 'docs/dedication/total' },
          { text: '注释全集', link: 'docs/dedication/annotation' },
          { text: '语文试卷', link: 'docs/dedication/exam-chinese' },
          { text: '数学题目', link: 'docs/dedication/exam-math' },
          { text: '英语试卷', link: 'docs/dedication/exam-english' },
          {
            text: '人物', items: [
              { text: '蔡师', link: 'docs/dedication/cai' },
              { text: '田师', link: 'docs/dedication/tian' },
              { text: '炜师', link: 'docs/dedication/wei' },
              { text: '燕师', link: 'docs/dedication/yan' },
              { text: '斌师', link: 'docs/dedication/bin' },
              { text: '学生专辑', link: 'docs/dedication/students' }
            ]
          },
          {
            text: '文体', items: [
              { text: '诗词', link: 'docs/dedication/shici' },
              { text: '文言文', link: 'docs/dedication/wenyan' },
              { text: '现代文', link: 'docs/dedication/xiandai' },
              { text: '杂', link: 'docs/dedication/za' }
            ]
          }
        ]
      },
      {
        text: '将军专区', items: [
          { text: '将军首页', link: 'docs/general/index' },
          { text: '将军作文纸条', link: 'docs/general/zhitiao' },
          { text: '心理课纪念', link: 'docs/general/psychology' }
        ]
      },
      {
        text: '抽象人物志', items: [
          { text: '抽象人物志：将军', link: 'docs/biography/general' },
          { text: '抽象人物志：田师', link: 'docs/biography/tianshi' },
          { text: '抽象人物志：海客', link: 'docs/biography/haike' },
          { text: '抽象人物志：蔡师', link: 'docs/biography/caishi' }
        ]
      },
      { text: '其他', link: 'docs/other' },
      { text: '关于', link: 'docs/about' }
    ],

    sidebar: false,

    aside: "left",

    socialLinks: [
      { icon: 'github', link: 'https://github.com/a107studio/a107studio.github.io' }
    ],

    footer: {
      copyright: "Copyright @ 2021-Present 107Studio"
    },

    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索",
            buttonAriaLabel: "搜索文档",
          },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "重置搜索",
            footer: {
              selectText: "选择",
              navigateText: "切换",
            },
          },
        },
      }
    },

    outlineTitle: "文章目录",
    outline: [2, 5]
  }
})

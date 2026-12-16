import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
// .vitepress/config.mts
import { defineConfig } from 'vitepress'
import v10 from './sidebars/v1.0'
import v20 from './sidebars/v2.0'
import v21 from './sidebars/v2.1'
import v30 from './sidebars/v3.0'

export default defineConfig({
  base: '/',
  lang: 'en-US',
  title: 'User Guide',
  description:
    'Unlock the full potential of UnoPim with our comprehensive user guide. Master data enrichment and streamline your information management effortlessly.',

  vite: {
    server: {
      host: '0.0.0.0',
      port: 8080
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "./src/styles/variables.scss";`
        }
      }
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.ico' }],
    [
      'script',
      {},
      `
        (function() {
            var script = document.createElement('script');
            script.innerHTML = 'window.chatbotConfig = { url: "https://ask.unopim.com:5001/chat", logoUrl: "https://docs.unopim.com/logoBot.png" };';
            document.head.appendChild(script);
        })();
      `
    ]
  ],

  srcDir: './src',

  async transformPageData(page, { siteConfig }) {
    if (!page.frontmatter.pageActions) return

    const source = await readFile(join(siteConfig.srcDir, page.relativePath), 'utf8')
    page.frontmatter.articleMarkdown = source
      .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
      .replace(/^<PageActions \/>$/gm, '')
      .replace(/<ImagePopup src="([^"]+)" alt="([^"]+)" \/>/g, '![$2]($1)')
      .replace(/ \{#[\w-]+\}$/gm, '')
      .replace(/^::: warning\r?\n(.+)\r?\n:::$/gm, '> $1')
      .trim()
  },

  themeConfig: {
    pageActions: {
      copy: 'Copy for LLM', copied: 'Copied', failed: 'Copy manually from Markdown',
      view: 'View Markdown', print: 'Print / PDF', close: 'Close'
    },
    siteTitle: false,
    logo: {
      light: '/logo.svg',
      dark: '/dark_logo.svg'
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Dev Doc', link: 'https://devdocs.unopim.com/' },
      { text: 'Extensions Doc', link: 'https://docs-extensions.unopim.com/' },
      { text: 'Contact Us', link: 'https://unopim.com/en/contacts/' },
      { text: 'Contribute', link: 'https://github.com/unopim/unopim' },
    ],

    sidebar: {
      '/1.0/': v10,
      '/2.0/': v20,
      '/2.1/': v21,
      '/3.0/': v30
    },

    editLink: {
      pattern: 'https://github.com/unopim/user-guide/edit/main/src/:path',
      text: 'Help us improve this page on Github.'
    },

    lastUpdated: {
      text: 'Last Updated',
      formatOptions: { dateStyle: 'full' }
    },

    socialLinks: [],

    footer: {
      message:
        'Released under the <a href="https://opensource.org/licenses/mit" target="_blank">MIT License</a>.',
      copyright: `Copyright © ${new Date().getFullYear()} UnoPim`
    },

    outline: {
      level: 'deep'
    },

    search: {
      provider: 'local'
    }
  },

  markdown: {
    lineNumbers: false
  }
})

import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Member Count",
  description: "The official website for the Member Count Discord bot.",
  head: [["link", { rel: "icon", href: "/favicon.ico" }]],
  cleanUrls: true,
  themeConfig: {
    externalLinkIcon: false,
    logo: "/img/logo256.png",
    nav: [
      {
        text: "Guide",
        items: [
          { text: "Getting Started", link: "/docs/getting-started" },
          { text: "Counters", link: "/docs/counters/" },
          { text: "Commands", link: "/docs/commands" },
        ]
      },
      { text: "Add to Discord", link: "https://discord.com/oauth2/authorize?client_id=432533456807919639&scope=bot&permissions=2150943768", noIcon: true },
      { text: "<span style='color: gold'>Premium</span>", link: "https://www.patreon.com/member_count", noIcon: true },
      { text: "Support Server", link: "https://discord.gg/dWMgWWw", noIcon: true },
    ],
    socialLinks: [
      { "icon": "discord", link: "https://discord.gg/dWMgWWw" }
    ],
    sidebar: [
      {
        text: "Guides",
        items: [
          { text: "Getting Started", link: "/docs/getting-started" },
          { text: "Creating Counters", link: "/docs/creating-counters" },
          { text: "Counter Options", link: "/docs/counter-options" },
          { text: "Premium", link: "/docs/premium" },
        ]
      },
      {
        text: "Counters",
        link: "/",
        base: "/docs/counters/",
        items: [
          { text: "Bots", link: "bots" },
          { text: "Channels", link: "channels" },
          { text: "Member Status", link: "member-status" },
          { text: "Members", link: "members" },
          { text: "Minecraft", link: "minecraft" },
          { text: "Roles", link: "roles" },
          { text: "Threads", link: "threads" },
          { text: "Users", link: "users" },
        ]
      },
      {
        text: "Commands",
        link: "/",
        base: "/docs/commands/",
        items: [
          { text: "/setup", link: "setup" },
          { text: "/counter", link: "counter" },
          { text: "/help", link: "help" },
          { text: "/category", link: "category" },
          { text: "/premium", link: "premium" },
          { text: "/ping", link: "ping" },
        ]
      }
    ],
    outline: {
      level: [2, 3]
    },
    search: {
      provider: 'local'
    },
    footer: {
      copyright: "2018 - 2026 © lieuwe_berg"
    }
  }
})

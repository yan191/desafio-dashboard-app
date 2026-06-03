import { House, Ticket } from "@gravity-ui/icons";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Gestão inteligente de chamados",
  description: "Controle, agilidade e transparência na gestão de chamados.",
  navItems: [
    {name: 'Início', icon: House, link: ''},
    {name: 'Chamados', icon: Ticket, link: '/chamados'},
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};

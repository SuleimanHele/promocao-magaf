/**
 * ============================================================
 * SITE CONFIG — Magaf Base Template
 * ------------------------------------------------------------
 * Centralize AQUI todas as informações do projeto:
 * nome, contatos, redes sociais, links de checkout, etc.
 * Assim você não precisa caçar essas strings pelo código.
 * ============================================================
 */

export const siteConfig = {
  /* ===================== IDENTIDADE ===================== */
  name: 'Nome do Projeto',
  shortName: 'Projeto',
  description: 'Descrição curta do projeto para SEO e compartilhamento.',
  url: 'https://seusite.com',
  logo: '/logo.svg',
  favicon: '/favicon.ico',
  locale: 'pt-BR',

  /* ===================== CONTATO ===================== */
  contact: {
    email: 'contato@seusite.com',
    phone: '+244 900 000 000',
    whatsapp: '244900000000', // sem + e sem espaços
    whatsappMessage: 'Olá! Vim pelo site e gostaria de mais informações.',
    address: 'Luanda, Angola',
  },

  /* ===================== REDES SOCIAIS ===================== */
  social: {
    instagram: 'https://instagram.com/seuperfil',
    facebook: 'https://facebook.com/suapagina',
    linkedin: 'https://linkedin.com/in/seuperfil',
    youtube: 'https://youtube.com/@seucanal',
    tiktok: 'https://tiktok.com/@seuperfil',
    twitter: 'https://twitter.com/seuperfil',
  },

  /* ===================== LINKS EXTERNOS ===================== */
  links: {
    checkout: 'https://pay.exemplo.com/checkout',
    registration: 'https://forms.exemplo.com/inscricao',
    calendar: 'https://calendly.com/seuperfil',
  },

  /* ===================== NAVEGAÇÃO ===================== */
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Contato', href: '#contato' },
  ],

  /* ===================== SEO ===================== */
  seo: {
    title: 'Nome do Projeto | Slogan',
    description: 'Descrição otimizada para SEO com palavras-chave.',
    keywords: ['palavra1', 'palavra2', 'palavra3'],
    ogImage: '/og-image.jpg',
    twitterHandle: '@seuperfil',
  },

  /* ===================== ANALYTICS ===================== */
  analytics: {
    googleAnalyticsId: '', // G-XXXXXXXXXX
    metaPixelId: '',       // XXXXXXXXXXXXXXX
  },
} as const;

/* ===================== HELPERS ===================== */

export function getWhatsAppLink(
  message: string = siteConfig.contact.whatsappMessage
): string {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getInstagramLink(): string {
  return siteConfig.social.instagram;
}

export type SiteConfig = typeof siteConfig;
// Site-wide settings. Everything optional stays off until a real value is filled in.

export const site = {
  /**
   * Public URL of the site. When you move to your own domain (e.g. https://jeerasak.com/),
   * change this AND `site` / `base` in astro.config.mjs (base becomes "/").
   */
  url: "https://girasak77.github.io/Portfolio/",

  /**
   * Visitor analytics (privacy-friendly, no cookies). Fill in ONE of these; scripts load only in production builds.
   * - Cloudflare Web Analytics: dash.cloudflare.com → Analytics & Logs → Web Analytics → Add site → copy the token
   * - GoatCounter: goatcounter.com → sign up → your code is the subdomain, e.g. "jeerasak" for jeerasak.goatcounter.com
   *   GoatCounter also powers the public visitor counter (eye icon) in the header. For it to work, open
   *   Settings → "Allow adding visitor counts on your website" in GoatCounter and save.
   *   (Cloudflare has no public count, so the header counter only appears with GoatCounter.)
   */
  analytics: {
    cloudflareToken: undefined as string | undefined,
    goatcounterCode: "jeerasak" as string | undefined,
  },

  /**
   * Google Search Console ownership check (HTML tag method): paste only the content="..." value
   * from the <meta name="google-site-verification"> tag Google gives you.
   */
  googleSiteVerification: "giqEO1U0hyM8q4Psh3uGF-UBbMQsTFh1GlwQ5GNsvWs" as string | undefined,

  /**
   * Contact form delivery. Without a key the form opens the visitor's email app (mailto) as before.
   * Web3Forms: web3forms.com → enter your email → copy the Access Key it sends you.
   * The access key is designed to be public (it only allows sending mail to your own address).
   */
  contactForm: {
    web3formsAccessKey: "1881cad5-1b1e-400c-9af8-552b59f8e123" as string | undefined,
  },
};

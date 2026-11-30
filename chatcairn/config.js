/* ChatCairn page: store/checkout links and prices. The page HTML already carries the live checkout links
   statically (buy state is the default, also without JS); index.html overrides them from here when set.
   Live checkout: Polar (org lgd-ventures) since 2026-11-30; Lemon Squeezy store 499728 only serves older keys. Never put sandbox/test checkout links here: this file is deployed.
   (Test-mode links live only in the extension's src/config.js for local testing.) */
window.CHATCAIRN = {
  PRO_LIVE: true,  // Pro is on sale (since 2026-10-26)
  // Polar checkout links (2026-11-30): ChatCairn Pro monthly $4.99 and one-time $69. Older LS product 1475011 only serves existing keys.
  CHECKOUT_MONTHLY: 'https://buy.polar.sh/polar_cl_IAX9dFm2hHkIQ06WGYC9MrhLrWcKEvV0xofd82dXJeR',
  CHECKOUT_LIFETIME: 'https://buy.polar.sh/polar_cl_MK6TkxcuPSZfUKPZ9IDyMRLJ6fDdUV2GQlW8i2VztrB',
  PRICE_MONTHLY: '$4.99',
  PRICE_LIFETIME: '$69',
  STORE_URL: 'https://chromewebstore.google.com/detail/mnpjimmmommjcaoblccngodapolhamlc',  // Chrome Web Store (0.3.1 live 2026-10-20)
  EDGE_URL: 'https://microsoftedge.microsoft.com/addons/detail/hgaggannjdbhnbmaffgeiiajopmedkhi'  // Edge Add-ons (0.3.2 live 2026-10-19)
};

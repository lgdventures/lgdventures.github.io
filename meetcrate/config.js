/* MeetCrate page: the ONLY place the site reads store/checkout links from.
   The Pro buy link is also rendered as a static href in index.html (scripts/site_gen.py). Store install links are static in index.html (per-placement UTM, rendered by scripts/site_gen.py).
   Live checkout: Polar since 2026-11-30. Never put sandbox/test checkout links here: this file is deployed. */
window.MEETCRATE = {
  CHECKOUT_LIFETIME: 'https://buy.polar.sh/polar_cl_EP84jsu49AGsuBzcA3HFNTTVdjqkiTiWk7C7n0iyuQ8',  // Polar checkout link (live since 2026-11-30), MeetCrate Pro ($29 one-time)
  PRICE_LIFETIME: '$29',
  STORE_URL: 'https://chromewebstore.google.com/detail/adpkgbamjibcfecamldpopjpgbhgjchh',  // Chrome Web Store listing, live since 2026-10-27
  STORE_URL_EDGE: 'https://microsoftedge.microsoft.com/addons/detail/cloojflpimbjgnfhohjmiblmgkmfggcj'  // live since 2026-10-19
};

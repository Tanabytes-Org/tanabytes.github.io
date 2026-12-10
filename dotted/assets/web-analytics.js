(() => {
  const production = ['tanabytes.it', 'www.tanabytes.it'].includes(location.hostname);
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (!production && !local) return;

  const sources = {
    instagram: ['instagram.com'],
    tiktok: ['tiktok.com'],
    facebook: ['facebook.com', 'fb.com'],
    google: ['google.com', 'google.it'],
    youtube: ['youtube.com', 'youtu.be'],
    reddit: ['reddit.com'],
    linkedin: ['linkedin.com', 'lnkd.in'],
    x: ['x.com', 'twitter.com', 't.co'],
    bing: ['bing.com'],
    duckduckgo: ['duckduckgo.com'],
    tanabytes: ['tanabytes.it'],
    newsletter: [],
  };

  function trafficSource() {
    const campaign = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
    if (campaign && Object.hasOwn(sources, campaign)) return campaign;
    if (!document.referrer) return campaign ? 'other_campaign' : 'direct';

    try {
      const { hostname } = new URL(document.referrer);
      for (const [source, domains] of Object.entries(sources)) {
        if (domains.some((domain) => hostname === domain || hostname.endsWith('.' + domain))) {
          return source;
        }
      }
    } catch {
      return 'direct';
    }
    return 'other_referral';
  }

  function record(event) {
    const endpoint = '/api/dotted/web-analytics';
    // Send at the time of the action, including clicks that immediately open the store.
    void fetch(endpoint, {
      method: 'POST',
      body: event,
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {});
  }

  function recordView() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', recordView);
    record('view:' + trafficSource());
  }
  document.addEventListener('visibilitychange', recordView);
  recordView();

  function recordStoreClick(event) {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const link = event.target.closest('a.store, a[data-smart-store]');
    if (link?.hostname === 'apps.apple.com') record('app_store');
    if (link?.hostname === 'play.google.com') record('google_play');
  }
  document.addEventListener('click', recordStoreClick);
  document.addEventListener('auxclick', (event) => {
    if (event.button === 1) recordStoreClick(event);
  });
})();

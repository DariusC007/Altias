(function() {
  var d = document, w = window;
  var script = d.currentScript || d.querySelector('script[data-site]');
  if (!script) return;
  var siteId = script.getAttribute('data-site');
  var apiUrl = script.getAttribute('data-api');

  if (!apiUrl) {
    var src = script.getAttribute('src');
    if (src) {
      var url = new URL(src, w.location.href);
      apiUrl = url.origin + '/api/track';
    } else {
      apiUrl = '/api/track';
    }
  }

  if (!siteId) return;

  if (w.location.hostname === 'localhost' || w.location.hostname === '127.0.0.1') return;
  var ua = navigator.userAgent;
  if (/bot|crawler|spider|crawling|prerender|lighthouse/i.test(ua)) return;

  var eventApiUrl = apiUrl.replace('/api/track', '/api/event');
  var durationApiUrl = apiUrl.replace('/api/track', '/api/duration');

  var payload = {
    siteId: siteId,
    url: w.location.href,
    referrer: d.referrer || null,
    userAgent: ua,
    language: navigator.language,
    screenWidth: w.screen.width
  };

  // Use fetch so we can get the pageview ID back for duration tracking
  var pvId = null;
  var startTime = Date.now();

  try {
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload)
    }).then(function(res) {
      return res.json();
    }).then(function(data) {
      pvId = data.id || null;
    }).catch(function() {});
  } catch(e) {}

  // Send duration on page unload
  w.addEventListener('pagehide', function() {
    if (!pvId) return;
    var duration = Math.round((Date.now() - startTime) / 1000);
    if (duration < 1) return;
    var blob = new Blob([JSON.stringify({ id: pvId, duration: duration })], { type: 'text/plain' });
    try { navigator.sendBeacon(durationApiUrl, blob); } catch(e) {}
  });

  // Custom event tracking API
  // Usage: altias('event', 'signup')
  //        altias('event', 'purchase', { plan: 'pro', value: 29 })
  w.altias = function(type, name, metadata) {
    if (type !== 'event' || !name) return;
    var eventPayload = {
      siteId: siteId,
      name: name,
      metadata: metadata || null,
      userAgent: ua,
      url: w.location.href
    };
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(eventApiUrl, JSON.stringify(eventPayload));
      } else {
        var xhr2 = new XMLHttpRequest();
        xhr2.open('POST', eventApiUrl, true);
        xhr2.setRequestHeader('Content-Type', 'text/plain');
        xhr2.send(JSON.stringify(eventPayload));
      }
    } catch (e) {}
  };
})();

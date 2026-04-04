(function() {
  var d = document, w = window;
  var script = d.currentScript || d.querySelector('script[data-site]');
  if (!script) return;
  var siteId = script.getAttribute('data-site');
  var apiUrl = script.getAttribute('data-api');
  
  if (!apiUrl) {
    // If no explicit API url provided, infer from the script source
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

  var payload = {
    siteId: siteId,
    url: w.location.href,
    referrer: d.referrer || null,
    userAgent: ua,
    language: navigator.language,
    screenWidth: w.screen.width
  };

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(apiUrl, JSON.stringify(payload));
    } else {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', apiUrl, true);
      // use text/plain to avoid CORS preflight if cross-origin
      xhr.setRequestHeader('Content-Type', 'text/plain');
      xhr.send(JSON.stringify(payload));
    }
  } catch (e) {}
})();

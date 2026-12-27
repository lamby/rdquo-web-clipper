function openGraph(property) {
  var tag = document.querySelector('meta[property="og:' + property + '"]');
  return tag ? tag.content.trim() : '';
}

function openGraphUrl() {
  var value = openGraph('url');
  if (!value) {
    return;
  }

  try {
    var url = new URL(value);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return url.href;
    }
  } catch (error) {
    // Malformed metadata. Fall back to the tab URL.
  }
}

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.type !== "quote-metadata") {
    return;
  }

  var original;
  if (window.location.hostname.indexOf('archive.') === 0) {
    var input = document.querySelector("input[name=q]");
    original = input && input.getAttribute("value");
  }

  sendResponse({
    source: openGraph('site_name'),
    title: openGraph('title'),
    url: original || openGraphUrl()
  });
});

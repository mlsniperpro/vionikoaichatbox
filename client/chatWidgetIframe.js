// Bridge. The widget now lives in vionikoai/vionikoaichatbox and is served
// from chatvioniko.com. Snippets pasted before the move still load this file,
// so it hands over to the new address. If that can't load (blocked by the
// site's Content Security Policy, or an outage), it starts the last version
// published here, which keeps using the files next to it.
//
// Everything stays inside the function: the widget declares its own top-level
// names, and a clash would stop it from starting.
(function () {
  function load(src, onerror) {
    var script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.onerror = onerror;
    (document.head || document.documentElement).appendChild(script);
  }

  load("https://www.chatvioniko.com/widget/v1/chatWidgetIframe.js", function () {
    load(
      "https://mlsniperpro.github.io/vionikoaichatbox/client/legacy/chatWidgetIframe.js",
      null
    );
  });
})();

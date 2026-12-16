/* Zendesk Chat (Zopim) listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnZopimListener) return; // tag fired twice: keep one copy
  window.__mdnZopimListener = true;

  var EVENT = 'zendesk_chat';
  var KEY = 'mdn_zopim_chat_on';
  var last = {};

  function push(action) {
    var now = new Date().getTime();
    if (last[action] && now - last[action] < 1000) return; // same action twice in a row
    last[action] = now;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: EVENT, chat_action: action, page_path: location.pathname });
  }

  function bind() {
    window.$zopim(function () {
      try {
        var lc = window.$zopim.livechat;
        lc.setOnChatStart(function () {
          // one start per chat in this tab, also when the visitor changes page mid-chat
          try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
          push('chat_started');
        });
        lc.setOnChatEnd(function () {
          try { sessionStorage.removeItem(KEY); } catch (e) {}
          push('chat_ended');
        });
        lc.window.onShow(function () { push('chat_opened'); });
        lc.window.onHide(function () { push('chat_closed'); });
      } catch (e) {}
    });
  }

  // Wait for the Zendesk widget. With the ze-snippet install, $zopim only
  // exists after the widget has loaded, so calling it at once throws
  // "$zopim is not defined". Never create $zopim here: the old Zopim
  // snippet skips loading the chat when it already exists.
  (function wait(tries) {
    if (typeof window.$zopim === 'function') return bind();
    if (tries < 240) setTimeout(function () { wait(tries + 1); }, 250); // up to 60 seconds
  })(0);
})();

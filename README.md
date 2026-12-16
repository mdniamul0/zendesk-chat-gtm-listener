# Zendesk Chat (Zopim) GTM Event Listener

**Free Google Tag Manager listener for Zendesk Chat (Zopim) tracking.** It fires a `zendesk_chat` event when the chat window opens, a chat starts, a chat ends and the window closes, so you can track Zendesk Chat leads in GA4, Google Ads and Meta.

![Zendesk Chat (Zopim) GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/

---

## What it does

Zendesk Chat (formerly Zopim) gives your page the `$zopim.livechat` API, and Zendesk keeps it working in live chat in Web Widget (Classic). This listener uses `setOnChatStart`, `setOnChatEnd`, `window.onShow` and `window.onHide`.

```js
{
  event: 'zendesk_chat',
  chat_action: 'chat_started', // chat_opened, chat_started, chat_ended, chat_closed
  page_path: '/pricing/'
}
```

Built-in safety:

- Works when GTM loads before the chat. With the newer Zendesk install code, a script that calls `$zopim` right away fails with "$zopim is not defined"
- Never creates `$zopim` itself, so the old Zopim install code still loads the chat
- One chat_started per chat, also when the visitor moves to another page mid-chat
- One copy only when the tag fires twice (Zendesk adds every listener to a list)
- Never sends what people type

Not for the newer **Zendesk Messaging** widget: it does not support `$zopim`.

## Install in 6 steps

1. Check the site uses the Zopim chat code or live chat in Zendesk Web Widget (Classic).
2. **GTM → Tags → New → Custom HTML.** Paste [`zendesk-chat-gtm-listener.html`](zendesk-chat-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `zendesk_chat`. For leads add `chat_action equals chat_started`.
4. **Variables → New → Data Layer Variable**: `chat_action`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Contact` event on the chat start trigger.
6. **Preview**, open the chat, start and end a test chat, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `zendesk-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `zendesk-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/#advanced

## Need more data? Advanced version

The free code tells you when a chat starts. The **advanced version** also tracks the pre-chat form, an agent picking up the chat, offline messages and the contact form, and picks up the email, name and phone typed in the widget (SHA-256 hashed), plus department, agent name, chat length, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Using another chat tool? See the [Smartsupp listener](https://mdniamul.com/gtm-event-listeners/smartsupp-gtm-listener/) and the [Zoho SalesIQ listener](https://mdniamul.com/gtm-event-listeners/zoho-salesiq-gtm-listener/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the site uses Zendesk Messaging (no `$zopim`), GTM or the chat does not load, or the chat loads more than a minute after GTM. Check `typeof $zopim` in the console.
- **See what Zendesk sends:** run `$zopim.livechat.setOnChatStart(()=>console.log('start'))` in the console, then start a chat.
- **Two events:** an older `zopimChat` script is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Zendesk and Zopim are trademarks of Zendesk, Inc. This project is not made by Zendesk.

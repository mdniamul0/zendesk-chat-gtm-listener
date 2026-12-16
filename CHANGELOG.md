# Changelog

## v1.0.0 (2026-11-23)

- First release of the free Zendesk Chat (Zopim) GTM listener (checked against Zendesk Web Widget (Classic) code, November 2026).
- Fires `zendesk_chat` with `chat_action` = chat_opened, chat_started, chat_ended or chat_closed.
- Waits for the chat widget, so it works when GTM loads first. Never creates `$zopim` itself.
- One chat_started per chat, also when the visitor changes page. One copy when the tag fires twice.
- Never sends what people type.

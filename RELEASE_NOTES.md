# MCP Bridge 0.3.1 — Persistent cursor and manual handoff

- Keep the independent AI cursor visible at its last position throughout ordinary managed-tab work, including idle time and normal navigation.
- Amber stationary cursor during manual takeover or pause; no input interception. Remove overlay when owner revokes access or closes the tab.
- Restore the active cursor on explicit release. During owner-controlled navigation, avoid injecting the cursor into the new page until release; the optional extension retains its native control badge.
- Human verification remains manual. Clear instructions for takeover and explicit release; no automatic retry, reload, verification submission, or action replay. Stop Web MCP if the site's verification loop persists.
- Check owner control again after an action, before collecting follow-up browser data. Skip implicit DevTools data collection in managed mode. An already running action may finish; subsequent actions remain blocked until release.

Browser Companion remains opt-in. No new extension permissions. Normal browser mode remains available.

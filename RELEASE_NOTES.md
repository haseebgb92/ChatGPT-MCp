# MCP Bridge 0.3.0 — Browser Companion

This release introduces opt-in managed browser tabs, designed to let you keep using Chrome while an AI works in the same browser.

- Independent purple cursor, smooth distance-based movement and click feedback.
- Background agent tabs, explicit approval for existing tabs, per-tab human takeover and release.
- Optional Chrome companion extension with native AI tab groups, badges and pause controls. In the desktop Bridge, choose **Browser → Set up Chrome extension**, then load the provided folder in Chrome's Extensions page. No Chrome Web Store listing is required.
- Fair per-tab action scheduling with bounded queues. Actions remain serialized by the underlying browser engine.
- Automatic recovery for desired services, capped retry delays, sustained local tunnel-health monitoring and no automatic replay of browser actions.
- Preserve encrypted runtime key data if the OS keyring is temporarily unavailable.
- Linux DEB and AppImage, and Windows NSIS installer with SHA-256 checksums.

**Compatibility:** Browser Companion remains off by default. Enable it in Settings, save, and restart Web MCP. The extension is optional; its debugger permission is used to match exact native tab IDs, not to attach a debugger. Chrome remote debugging must already be authorized.

**Important:** Managed tabs share the signed-in Chrome profile. This is an operational tab-control feature, not a security sandbox. Takeover is best effort between actions; explicitly pause before sensitive interactions. A pause does not cancel an already running action. Restart invalidates tab ownership until reapproved. Individual agent identities and concurrent underlying browser actions are not implemented.

Linux live-profile testing and isolated browser, desktop and recovery tests informed this release. Platform CI must build both installers and pass the platform-specific release checks before publication.

# MCP Bridge 0.3.2 — Refined cursor motion

- Gentle, curved visual cursor paths with distance-based 170–680ms travel and smooth acceleration and deceleration.
- No decorative click ripples, bouncing or idle fading. The cursor stays visible at its last position.
- Visible movement finishes before ordinary pointer actions when the overlay is available; cosmetic work is bounded so unavailable overlays do not block automation indefinitely.
- Manual takeover freezes the displayed cursor during movement and retains explicit owner control. Reduced-motion preferences and inactive-tab behavior remain supported.
- Motion is presentation-only. No synthetic intermediate pointer events, input randomization, changes to actual click coordinates, or verification automation.

All existing Browser Companion ownership, pause and recovery controls remain in place. The feature remains opt-in, and no extension permission changes are required. Linux and Windows release checks must pass before publication.

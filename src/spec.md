# Specification

## Summary
**Goal:** Prevent the SAYCHEESE in-app header from being overlapped by the iOS status bar/notch by adding top safe-area padding.

**Planned changes:**
- Apply top-only safe-area inset padding at the shared layout/header wrapper level so it consistently affects Order/Menu/Sales tabs.
- Implement the padding so it has no visual impact on browsers/devices that don’t support safe-area insets (no extra blank space beyond existing padding).
- Ensure no edits are made to immutable/read-only frontend paths, and ship a successful build/deploy containing the fix.

**User-visible outcome:** On iPhones (including PWA standalone), the SAYCHEESE title/subtitle header is fully visible and no longer clipped under the status bar/notch, while other devices remain visually unchanged.

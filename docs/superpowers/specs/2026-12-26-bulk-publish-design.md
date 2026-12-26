# Bulk publish in the course builder

Approved 2026-12-26.

**Why:** a teacher can build a whole course and release it without opening every item.

## Behaviour

- **Publish all (n)**, at the top of the builder: publishes everything pending: items never published, items someone unpublished, and newer edits on live lessons.
- **Select** turns on tick boxes. Ticking an item ticks everything under it, quizzes included; single items can be unticked again, and the parent then shows a partial tick. **Publish selected (n)** and **Cancel** replace the two buttons.
- Publishing an item also publishes the chapter and sections above it, because students can't see it otherwise.
- A confirmation shows the counts first: new items, edits to live lessons, items that were unpublished.
- Items that can't go live (no content, video still processing, invalid quiz) are skipped. The rest are published, and the skipped ones are listed with the reason.
- Only people with the existing publish permission on the course see or can use it.

## Approaches

1. **One bulk request; the server publishes each item in its own transaction and reports skips (chosen).** One bad lesson can't block the rest, and the existing publish rules are reused.
2. The browser calls the existing publish request once per item. No server work, but a large course can hit the limit of 300 requests a minute, and closing the tab stops it halfway.
3. One transaction for everything. All or nothing, which contradicts skipping items that can't go live.

## Not included

Bulk unpublish, bulk delete, scheduled publishing.

## Release

Staging, with the redesign. Not production.

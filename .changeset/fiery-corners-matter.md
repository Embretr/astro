---
'@astrojs/rss': patch
---

Fixes relative item `link`, `commentsUrl`, and `enclosure.url` values that contain a query string or fragment. The trailing slash is now added (or removed with `trailingSlash: false`) on the path only, and the query string and fragment are kept unchanged.

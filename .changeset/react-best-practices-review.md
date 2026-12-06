---
'antd-multi-dashboard': patch
---

Apply React best-practices review fixes: type query hooks against domain types matching mock data and remove unsafe casts, add a React error boundary wired into route layouts, replace hard 401 `window.location` redirects with react-router `navigate` preserving `from`, initialize ReactGA once in an effect, memoize layout style computations, centralize mutation error surfacing via `App.useApp()`, add regression tests, and fix explicit extension imports

# ZeroVex Privacy

ZeroVex is designed as a local-first browser shell.

## What ZeroVex does not collect

- No analytics events.
- No telemetry SDK.
- No account system.
- No sync service.
- No project server requests on startup.
- No upload of browsing history.
- No bundled crash reporting service.

## Local storage

ZeroVex stores settings, bookmarks and first-run state locally through Electron's app data storage. This data stays on the user's machine unless the user manually copies or backs it up.

## External websites

External websites can still see normal browser/network information such as:

- IP address.
- User agent and browser fingerprinting signals.
- Cookies and local storage they set.
- Requests made while visiting their pages.

ZeroVex does not claim Tor-like anonymity. For network anonymity, use a trusted VPN or Tor-based browser. ZeroVex's privacy promise is limited and honest: the app itself does not add telemetry, accounts or sync.

## Clearing data

Settings → Privacy → Clear browsing data clears cookies, cache and local browsing storage from the Electron session.

# Site Focus Blocker

A minimalist and aggressive Chrome Extension designed to keep you focused. It blocks distracting websites and feeds while retaining the ability to open direct, productive links.

## Features
- **Feed Blocking**: Blocks main feeds of sites like Reddit, LinkedIn, X/Twitter, and YouTube Shorts.
- **Direct Links Allowed**: Still allows direct links to posts, profiles, and job listings (e.g., `reddit.com/r/subreddit/comments/...` works!).
- **Dynamic UI**: Easily add or remove sites to completely block straight from the extension popup.
- **SPA Support**: Seamlessly detects and blocks navigations on Single Page Applications (like YouTube Shorts) using `onHistoryStateUpdated`.

## Installation
1. Download or clone this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the folder containing this extension.

## Usage
Click the extension icon to view your currently blocked sites. You can type in any domain (e.g., `facebook.com`) and click **Block** to instantly prevent access to that site. 

To remove a block, simply click the **x** next to the site in the list.

## Disclaimer
The block screen is intentionally aggressive to snap you out of mindless scrolling. Use at your own risk!

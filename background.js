const DEFAULT_RULES = [
  {
    name: "Reddit",
    domain: "reddit.com",
    enabled: true,
    allowPatterns: [
      "^\\/r\\/[a-zA-Z0-9_]+\\/comments\\/.+"
    ]
  },
  {
    name: "LinkedIn",
    domain: "linkedin.com",
    enabled: true,
    allowPatterns: [
      "^\\/in\\/",
      "^\\/jobs\\/",
      "^\\/posts\\/",
      "^\\/pulse\\/"
    ]
  },
  {
    name: "YouTube Shorts",
    domain: "youtube.com",
    enabled: true,
    blockPatterns: [
      "^\\/shorts"
    ]
  },
  {
    name: "X (Twitter)",
    domain: "x.com",
    enabled: true,
    allowPatterns: [
      "^\\/[a-zA-Z0-9_]+\\/status\\/"
    ]
  },
  {
    name: "Twitter",
    domain: "twitter.com",
    enabled: true,
    allowPatterns: [
      "^\\/[a-zA-Z0-9_]+\\/status\\/"
    ]
  },
  {
    name: "Gmail",
    domain: "mail.google.com",
    enabled: true,
    allowPatterns: [] 
  }
];

// Initialize default rules on installation or update if missing
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(['rules'], (result) => {
    let currentRules = result.rules || [];
    let updated = false;

    // Ensure all default rules exist in storage
    DEFAULT_RULES.forEach(defaultRule => {
      if (!currentRules.some(r => r.domain === defaultRule.domain)) {
        currentRules.push(defaultRule);
        updated = true;
      }
    });

    if (updated || currentRules.length === 0) {
      chrome.storage.sync.set({ rules: currentRules });
    }
  });
});

// Memory store for temporarily unlocked domains
// Format: { "domain.com": expirationTimestampMs }
let temporaryAllows = {};

// Listen for unlock messages from blocked.html
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'unlock') {
    // Unlock for 15 minutes
    temporaryAllows[message.domain] = Date.now() + 15 * 60 * 1000;
    sendResponse({ success: true });
  }
});

async function handleNavigation(details) {
  // Only intercept main frame navigation (ignore iframes)
  if (details.frameId !== 0) return;

  try {
    const urlObj = new URL(details.url);
    
    // Ignore internal extension pages and empty URLs
    if (!urlObj.hostname || urlObj.protocol === 'chrome-extension:') return;

    const { rules } = await chrome.storage.sync.get('rules');
    const activeRules = rules || DEFAULT_RULES;

    for (const rule of activeRules) {
      if (rule.enabled === false) continue; // Skip disabled rules
      
      if (urlObj.hostname.endsWith(rule.domain)) {
        
        // Check if this domain is temporarily unlocked
        const unlockExpiry = temporaryAllows[rule.domain];
        if (unlockExpiry && Date.now() < unlockExpiry) {
          continue; // Domain is unlocked, skip blocking
        }

        let isAllowed = true;
        
        // Note: patterns are stored as strings in storage to survive JSON serialization
        if (rule.allowPatterns) {
          isAllowed = rule.allowPatterns.some(patternStr => new RegExp(patternStr).test(urlObj.pathname));
        } else if (rule.blockPatterns) {
          isAllowed = !rule.blockPatterns.some(patternStr => new RegExp(patternStr).test(urlObj.pathname));
        }
        
        if (!isAllowed) {
          const blockedUrl = chrome.runtime.getURL("blocked.html") + 
            "?url=" + encodeURIComponent(details.url) + 
            "&site=" + encodeURIComponent(rule.name) +
            "&domain=" + encodeURIComponent(rule.domain);
            
          chrome.tabs.update(details.tabId, { url: blockedUrl });
          break; // Stop checking rules once blocked
        }
      }
    }
  } catch (e) {
    console.error("Error evaluating URL:", e);
  }
}

chrome.webNavigation.onBeforeNavigate.addListener(handleNavigation);
chrome.webNavigation.onHistoryStateUpdated.addListener(handleNavigation);

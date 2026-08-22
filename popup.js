document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addSiteForm');
  const input = document.getElementById('siteInput');
  const rulesList = document.getElementById('rulesList');

  // Load existing rules and render
  function loadRules() {
    chrome.storage.sync.get('rules', (result) => {
      const rules = result.rules || [];
      renderRules(rules);
    });
  }

  // Render the list of rules to the DOM
  function renderRules(rules) {
    rulesList.innerHTML = '';
    
    if (rules.length === 0) {
      rulesList.innerHTML = '<li style="text-align:center; color:#a0a0a0; padding: 20px 0;">No sites blocked</li>';
      return;
    }

    rules.forEach((rule, index) => {
      const li = document.createElement('li');
      li.className = 'rule-item';

      const infoDiv = document.createElement('div');
      infoDiv.className = 'rule-info';
      
      const nameSpan = document.createElement('span');
      nameSpan.className = 'rule-name';
      nameSpan.textContent = rule.name;

      const domainSpan = document.createElement('span');
      domainSpan.className = 'rule-domain';
      domainSpan.textContent = rule.domain;

      infoDiv.appendChild(nameSpan);
      infoDiv.appendChild(domainSpan);

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '&times;';
      deleteBtn.title = 'Remove';
      deleteBtn.onclick = () => removeRule(index);

      li.appendChild(infoDiv);
      li.appendChild(deleteBtn);
      rulesList.appendChild(li);
    });
  }

  // Add a new rule
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const domainValue = input.value.trim().toLowerCase();
    
    if (!domainValue) return;

    // Basic domain cleanup (e.g. if they enter https://www.facebook.com)
    let domain = domainValue;
    try {
      if (domain.startsWith('http')) {
        domain = new URL(domain).hostname;
      }
      domain = domain.replace(/^www\./, '');
    } catch (e) {
      // Ignore URL parse errors and just use the raw input
    }

    // Name formatting (capitalize first letter)
    const name = domain.split('.')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

    chrome.storage.sync.get('rules', (result) => {
      const rules = result.rules || [];
      
      // Prevent duplicates
      if (rules.some(r => r.domain === domain)) {
        input.value = '';
        return;
      }

      const newRule = {
        name: formattedName,
        domain: domain,
        allowPatterns: [] // Block everything by default
      };

      rules.push(newRule);
      chrome.storage.sync.set({ rules: rules }, () => {
        input.value = '';
        loadRules();
      });
    });
  });

  // Remove a rule
  function removeRule(index) {
    chrome.storage.sync.get('rules', (result) => {
      const rules = result.rules || [];
      rules.splice(index, 1);
      chrome.storage.sync.set({ rules: rules }, () => {
        loadRules();
      });
    });
  }

  loadRules();
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addSiteForm');
  const input = document.getElementById('siteInput');
  const rulesList = document.getElementById('rulesList');
  const searchInput = document.getElementById('searchInput');

  let currentRules = [];

  // Load existing rules and render
  function loadRules() {
    chrome.storage.sync.get('rules', (result) => {
      currentRules = result.rules || [];
      renderRules(currentRules);
    });
  }

  // Render the list of rules to the DOM
  function renderRules(rulesToRender) {
    rulesList.innerHTML = '';
    
    if (rulesToRender.length === 0) {
      rulesList.innerHTML = '<li style="text-align:center; color:#a0a0a0; padding: 20px 0;">No sites found</li>';
      return;
    }

    rulesToRender.forEach((rule, index) => {
      // Find the actual index in the currentRules array for mutations
      const originalIndex = currentRules.indexOf(rule);

      const li = document.createElement('li');
      li.className = 'rule-item';
      if (rule.enabled === false) {
        li.classList.add('disabled');
      }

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

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'rule-actions';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'rule-checkbox';
      checkbox.title = 'Enable/Disable';
      checkbox.checked = rule.enabled !== false; // true by default
      checkbox.onchange = () => toggleRule(originalIndex, checkbox.checked);

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '&times;';
      deleteBtn.title = 'Remove';
      deleteBtn.onclick = () => removeRule(originalIndex);

      actionsDiv.appendChild(checkbox);
      actionsDiv.appendChild(deleteBtn);

      li.appendChild(infoDiv);
      li.appendChild(actionsDiv);
      rulesList.appendChild(li);
    });
  }

  // Search filter
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (!query) {
      renderRules(currentRules);
      return;
    }

    const filtered = currentRules.filter(rule => 
      rule.name.toLowerCase().includes(query) || 
      rule.domain.toLowerCase().includes(query)
    );
    renderRules(filtered);
  });

  // Toggle rule enabled state
  function toggleRule(index, isEnabled) {
    currentRules[index].enabled = isEnabled;
    chrome.storage.sync.set({ rules: currentRules }, () => {
      // Re-render with the current search query filter if active
      searchInput.dispatchEvent(new Event('input'));
    });
  }

  // Add a new rule
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const domainValue = input.value.trim().toLowerCase();
    
    if (!domainValue) return;

    // Basic domain cleanup
    let domain = domainValue;
    try {
      if (domain.startsWith('http')) {
        domain = new URL(domain).hostname;
      }
      domain = domain.replace(/^www\./, '');
    } catch (err) {
      // Ignore URL parse errors
    }

    const name = domain.split('.')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

    // Prevent duplicates
    if (currentRules.some(r => r.domain === domain)) {
      input.value = '';
      return;
    }

    const newRule = {
      name: formattedName,
      domain: domain,
      enabled: true,
      allowPatterns: [] // Block everything by default
    };

    currentRules.push(newRule);
    chrome.storage.sync.set({ rules: currentRules }, () => {
      input.value = '';
      // Reset search and reload
      searchInput.value = '';
      loadRules();
    });
  });

  // Remove a rule
  function removeRule(index) {
    currentRules.splice(index, 1);
    chrome.storage.sync.set({ rules: currentRules }, () => {
      searchInput.dispatchEvent(new Event('input')); // Re-render with current filter
    });
  }

  loadRules();
});

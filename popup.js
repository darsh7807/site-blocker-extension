// Questions are now loaded from questions.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addSiteForm');
  const input = document.getElementById('siteInput');
  const rulesList = document.getElementById('rulesList');
  const searchInput = document.getElementById('searchInput');

  const rulesSection = document.getElementById('rulesSection');
  const triviaSection = document.getElementById('triviaSection');
  const triviaDomainText = document.getElementById('triviaDomain');
  const questionText = document.getElementById('questionText');
  const triviaForm = document.getElementById('triviaForm');
  const answerInput = document.getElementById('answerInput');
  const errorMsg = document.getElementById('errorMsg');
  const cancelTriviaBtn = document.getElementById('cancelTriviaBtn');

  let currentRules = [];
  let temporaryAllows = {};
  let pendingUnlockIndex = -1;
  let currentTriviaAnswer = "";

  // Load existing rules and render
  function loadRules() {
    chrome.storage.sync.get('rules', (syncResult) => {
      chrome.storage.local.get('temporaryAllows', (localResult) => {
        currentRules = syncResult.rules || [];
        temporaryAllows = localResult.temporaryAllows || {};
        renderRules(currentRules);
      });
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
      
      const isTemporarilyAllowed = temporaryAllows[rule.domain] && Date.now() < temporaryAllows[rule.domain];
      
      // If the rule is explicitly disabled, or it's temporarily allowed, it shows as unticked.
      checkbox.checked = rule.enabled !== false && !isTemporarilyAllowed; 

      checkbox.onchange = (e) => {
        e.preventDefault();
        
        // If they are checking it (enabling), do it instantly and clear any temp allow
        if (checkbox.checked) {
          if (isTemporarilyAllowed) {
            delete temporaryAllows[rule.domain];
            chrome.storage.local.set({ temporaryAllows }, () => {
              toggleRule(originalIndex, true);
            });
          } else {
            toggleRule(originalIndex, true);
          }
        } else {
          // If they are unchecking it (disabling), challenge them
          checkbox.checked = true; // revert UI instantly
          startTriviaChallenge(originalIndex, rule.domain);
        }
      };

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

  function startTriviaChallenge(index, domain) {
    pendingUnlockIndex = index;
    rulesSection.style.display = 'none';
    triviaSection.style.display = 'block';
    
    triviaDomainText.textContent = `To disable blocking for ${domain}, answer this:`;
    
    const randomQuestion = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    questionText.textContent = randomQuestion.q;
    currentTriviaAnswer = randomQuestion.a.toLowerCase();
    
    answerInput.value = '';
    errorMsg.style.display = 'none';
    answerInput.focus();
  }

  function endTriviaChallenge() {
    pendingUnlockIndex = -1;
    triviaSection.style.display = 'none';
    rulesSection.style.display = 'block';
  }

  cancelTriviaBtn.onclick = endTriviaChallenge;

  triviaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userAnswer = answerInput.value.trim().toLowerCase();

    if (userAnswer === currentTriviaAnswer) {
      // Correct!
      const duration = parseInt(document.getElementById('unlockDuration').value, 10);
      
      if (duration === 0) {
        // Disable permanently
        toggleRule(pendingUnlockIndex, false);
        endTriviaChallenge();
      } else {
        // Disable temporarily
        const domain = currentRules[pendingUnlockIndex].domain;
        temporaryAllows[domain] = Date.now() + (duration * 60 * 1000);
        chrome.storage.local.set({ temporaryAllows }, () => {
          // Keep rule enabled (so it resumes later), but re-render so it shows as unticked
          searchInput.dispatchEvent(new Event('input'));
          endTriviaChallenge();
        });
      }
    } else {
      // Incorrect
      errorMsg.style.display = 'block';
      // Shake effect
      triviaSection.style.transform = 'translateX(5px)';
      setTimeout(() => triviaSection.style.transform = 'translateX(-5px)', 50);
      setTimeout(() => triviaSection.style.transform = 'translateX(5px)', 100);
      setTimeout(() => triviaSection.style.transform = 'translateX(0)', 150);
    }
  });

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

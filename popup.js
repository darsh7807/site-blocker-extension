const QUESTIONS = [
  { q: "What is the 100th prime number?", a: "541" },
  { q: "Who was the second person to walk on the moon?", a: "Buzz Aldrin" },
  { q: "What is the capital of Burkina Faso?", a: "Ouagadougou" },
  { q: "In what year did the Byzantine Empire fall?", a: "1453" },
  { q: "What is the time complexity of building a binary heap from an array of n elements?", a: "O(n)" },
  { q: "What is the largest moon in the Solar System?", a: "Ganymede" },
  { q: "Who is the author of the 1992 cyberpunk novel 'Snow Crash'?", a: "Neal Stephenson" },
  { q: "What is the rarest naturally occurring element in the Earth's crust?", a: "Astatine" },
  { q: "How many bones are in the human adult body?", a: "206" },
  { q: "What is the term for a word that is spelled the same forwards and backwards?", a: "Palindrome" },
  { q: "What protocol is commonly used by the ping command?", a: "ICMP" },
  { q: "What is the value of 2 to the power of 12?", a: "4096" }
];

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
  let pendingUnlockIndex = -1;
  let currentTriviaAnswer = "";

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
      checkbox.onchange = (e) => {
        e.preventDefault();
        
        // If they are checking it (enabling), do it instantly
        if (checkbox.checked) {
          toggleRule(originalIndex, true);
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
      // Correct! Disable the rule permanently
      toggleRule(pendingUnlockIndex, false);
      endTriviaChallenge();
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

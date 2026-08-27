// DOM Elements
const viewToggle = document.getElementById('view-toggle');
const guestNavLinks = document.getElementById('guest-nav-links');
const dashboardNavLinks = document.getElementById('dashboard-nav-links');
const guestAuth = document.getElementById('guest-auth');
const userProfile = document.getElementById('user-profile');
const guestHero = document.getElementById('guest-hero');
const dashboardHero = document.getElementById('dashboard-hero');
const heroBanner = document.getElementById('hero-banner');
const card1Guest = document.getElementById('card-1-guest');
const card1Dashboard = document.getElementById('card-1-dashboard');

// Mobile Navigation Elements
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileNavPanel = document.getElementById('mobile-nav-panel');
const mobileGuestLinks = document.getElementById('mobile-guest-links');
const mobileDashboardLinks = document.getElementById('mobile-dashboard-links');
const mobileGuestAuth = document.getElementById('mobile-guest-auth');
const mobileUserProfile = document.getElementById('mobile-user-profile');

// Mobile Tabs
const mobileTabMyCourses = document.getElementById('mobile-tab-my-courses');
const mobileTabProjects = document.getElementById('mobile-tab-projects');
const mobileTabCommunity = document.getElementById('mobile-tab-community');

// Tab Panels
const panelMyCourses = document.getElementById('panel-my-courses');
const panelProjects = document.getElementById('panel-projects');
const panelCommunity = document.getElementById('panel-community');

// Tab Trigger Buttons
const tabMyCoursesBtn = document.getElementById('tab-my-courses');
const tabProjectsBtn = document.getElementById('tab-projects');
const tabCommunityBtn = document.getElementById('tab-community');
const brandLogo = document.getElementById('brand-logo');

// Hero Title / Subtitle updates for tabs
const dashboardHeroTitle = document.getElementById('dashboard-hero-title');
const dashboardHeroSubtitle = document.getElementById('dashboard-hero-subtitle');

// Layout adjustment wrappers
const mockupGridWrapper = document.getElementById('mockup-grid-wrapper');
const actionCardsWrapper = document.getElementById('action-cards-wrapper');

// Dropdown Elements
const profileDropdownBtn = document.getElementById('profile-dropdown-btn');
const profileDropdownMenu = document.getElementById('profile-dropdown-menu');
const logoutBtn = document.getElementById('logout-btn');

// Chatbot Elements
const chatbotTrigger = document.getElementById('chatbot-trigger');
const chatDrawer = document.getElementById('chat-drawer');
const closeChat = document.getElementById('close-chat');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const aiTooltip = document.getElementById('ai-tooltip');
const quickPromptBtns = document.querySelectorAll('.quick-prompt-btn');

// Interactive Overlays / Modals Elements
const interactiveModal = document.getElementById('interactive-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalWindowTitle = document.getElementById('modal-window-title');

// Action trigger buttons
const btnActionSolve = document.getElementById('btn-action-solve');
const btnActionRead = document.getElementById('btn-action-read');
const btnActionReview = document.getElementById('btn-action-review');

// Modal specific sub-panels
const modalContentSolve = document.getElementById('modal-content-solve');
const modalContentRead = document.getElementById('modal-content-read');
const modalContentReview = document.getElementById('modal-content-review');

// IDE Interactive Elements
const ideRunBtn = document.getElementById('ide-run-btn');
const ideConsoleOutput = document.getElementById('ide-console-output');

// Bug Review Interactive Elements
const btnFixBug = document.getElementById('btn-fix-bug');
const reviewCodeDisplay = document.getElementById('review-code-display');
const reviewStatusTxt = document.getElementById('review-status-txt');

// Navigation states
let isDashboardMode = false;
let activeTab = 'my-courses'; // default active dashboard panel

// ==========================================
// Navigation & Layout Logic
// ==========================================
function hideAllPanels() {
  panelMyCourses.classList.add('hidden');
  panelProjects.classList.add('hidden');
  panelCommunity.classList.add('hidden');
  
  tabMyCoursesBtn.classList.remove('active-tab');
  tabProjectsBtn.classList.remove('active-tab');
  tabCommunityBtn.classList.remove('active-tab');
  
  // Mobile tab styling reset
  mobileTabMyCourses.classList.remove('mobile-active');
  mobileTabProjects.classList.remove('mobile-active');
  mobileTabCommunity.classList.remove('mobile-active');
}

function showPanel(tabName) {
  if (!isDashboardMode) return;
  hideAllPanels();
  activeTab = tabName;
  
  if (tabName === 'my-courses') {
    panelMyCourses.classList.remove('hidden');
    tabMyCoursesBtn.classList.add('active-tab');
    mobileTabMyCourses.classList.add('mobile-active');
    dashboardHeroTitle.innerHTML = `⚡ Welcome back, <span class="highlight-text">John Doe</span>!`;
    dashboardHeroSubtitle.textContent = `Your Personal Dashboard for Coding Mastery`;
  } else if (tabName === 'projects') {
    panelProjects.classList.remove('hidden');
    tabProjectsBtn.classList.add('active-tab');
    mobileTabProjects.classList.add('mobile-active');
    dashboardHeroTitle.innerHTML = `🛠&nbsp; BOLT Interactive Projects`;
    dashboardHeroSubtitle.textContent = `Build real-world apps, parse data structures, and compiler code locally.`;
  } else if (tabName === 'community') {
    panelCommunity.classList.remove('hidden');
    tabCommunityBtn.classList.add('active-tab');
    mobileTabCommunity.classList.add('mobile-active');
    dashboardHeroTitle.innerHTML = `👥 BOLT Global Community`;
    dashboardHeroSubtitle.textContent = `Check daily streak rankings, join events, and pair-program with peers.`;
  }
}

function updateViewMode() {
  if (isDashboardMode) {
    guestNavLinks.classList.add('hidden');
    dashboardNavLinks.classList.remove('hidden');
    guestAuth.classList.add('hidden');
    userProfile.classList.remove('hidden');
    guestHero.classList.add('hidden');
    dashboardHero.classList.remove('hidden');
    card1Guest.classList.add('hidden');
    card1Dashboard.classList.remove('hidden');
    
    // Update Mobile Nav views
    mobileGuestLinks.classList.add('hidden');
    mobileDashboardLinks.classList.remove('hidden');
    mobileGuestAuth.classList.add('hidden');
    mobileUserProfile.classList.remove('hidden');
    
    heroBanner.classList.remove('guest-mode');
    heroBanner.style.backgroundColor = 'var(--bolt-blue)';
    
    showPanel(activeTab);
    
    mockupGridWrapper.className = 'mockup-wrapper-split';
    actionCardsWrapper.classList.remove('hidden');
    
    viewToggle.textContent = 'Demo View: User Dashboard';
    viewToggle.style.color = 'var(--emerald-600)';
    viewToggle.style.backgroundColor = 'var(--emerald-50)';
    viewToggle.style.borderColor = 'var(--emerald-100)';
  } else {
    hideAllPanels();
    panelMyCourses.classList.remove('hidden');
    
    guestNavLinks.classList.remove('hidden');
    dashboardNavLinks.classList.add('hidden');
    guestAuth.classList.remove('hidden');
    userProfile.classList.add('hidden');
    guestHero.classList.remove('hidden');
    dashboardHero.classList.add('hidden');
    card1Guest.classList.remove('hidden');
    card1Dashboard.classList.add('hidden');
    
    // Update Mobile Nav views
    mobileGuestLinks.classList.remove('hidden');
    mobileDashboardLinks.classList.add('hidden');
    mobileGuestAuth.classList.remove('hidden');
    mobileUserProfile.classList.add('hidden');
    
    heroBanner.classList.add('guest-mode');
    heroBanner.style.backgroundColor = 'var(--bolt-darkblue)';
    
    mockupGridWrapper.className = 'mockup-wrapper-full';
    actionCardsWrapper.classList.add('hidden');
    
    viewToggle.textContent = 'Demo View: Guest';
    viewToggle.style.color = 'var(--bolt-darkblue)';
    viewToggle.style.backgroundColor = 'var(--slate-100)';
    viewToggle.style.borderColor = 'var(--slate-200)';
  }
}

// Bind Navigation Trigger Click events
tabMyCoursesBtn.addEventListener('click', () => showPanel('my-courses'));
tabProjectsBtn.addEventListener('click', () => showPanel('projects'));
tabCommunityBtn.addEventListener('click', () => showPanel('community'));

// Bind Mobile Navigation click events
mobileTabMyCourses.addEventListener('click', () => {
  showPanel('my-courses');
  mobileNavPanel.classList.add('hidden');
});
mobileTabProjects.addEventListener('click', () => {
  showPanel('projects');
  mobileNavPanel.classList.add('hidden');
});
mobileTabCommunity.addEventListener('click', () => {
  showPanel('community');
  mobileNavPanel.classList.add('hidden');
});

// Toggle Mobile menu drawer
mobileMenuToggle.addEventListener('click', () => {
  mobileNavPanel.classList.toggle('hidden');
});

brandLogo.addEventListener('click', (e) => {
  e.preventDefault();
  if (isDashboardMode) {
    showPanel('my-courses');
  }
});

viewToggle.addEventListener('click', () => {
  isDashboardMode = !isDashboardMode;
  if (isDashboardMode) {
    activeTab = 'my-courses';
  }
  updateViewMode();
});

// Mock Auth buttons to simulate view switch (Desktop & Mobile)
const triggerLogin = () => {
  isDashboardMode = true;
  activeTab = 'my-courses';
  updateViewMode();
  mobileNavPanel.classList.add('hidden');
};

const triggerLogout = (e) => {
  e.preventDefault();
  isDashboardMode = false;
  updateViewMode();
  profileDropdownMenu.classList.add('hidden');
  mobileNavPanel.classList.add('hidden');
};

document.getElementById('login-btn-guest').addEventListener('click', triggerLogin);
document.getElementById('signup-btn-guest').addEventListener('click', triggerLogin);
document.getElementById('get-started-btn').addEventListener('click', triggerLogin);
document.getElementById('mobile-login-btn').addEventListener('click', triggerLogin);
document.getElementById('mobile-signup-btn').addEventListener('click', triggerLogin);

logoutBtn.addEventListener('click', triggerLogout);
document.getElementById('mobile-logout-btn').addEventListener('click', triggerLogout);

profileDropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  profileDropdownMenu.classList.toggle('hidden');
});

document.addEventListener('click', () => {
  profileDropdownMenu.classList.add('hidden');
});

// ==========================================
// Interactive Actions Popup overlay Logic
// ==========================================
function closeActiveModal() {
  interactiveModal.classList.add('hidden');
  modalContentSolve.classList.add('hidden');
  modalContentRead.classList.add('hidden');
  modalContentReview.classList.add('hidden');
}

function openModal(panelId, title) {
  closeActiveModal();
  interactiveModal.classList.remove('hidden');
  modalWindowTitle.textContent = title;
  
  if (panelId === 'solve') {
    modalContentSolve.classList.remove('hidden');
    // Reset IDE Console state
    ideConsoleOutput.textContent = 'Ready to execute tests.';
    ideConsoleOutput.className = 'console-output';
  } else if (panelId === 'read') {
    modalContentRead.classList.remove('hidden');
  } else if (panelId === 'review') {
    modalContentReview.classList.remove('hidden');
    // Reset Bug fixed code block
    reviewCodeDisplay.innerHTML = `function dfsGraphSearch(node, target) {
  if (node.value === target) return node;
  
  // ERROR: Will infinite loop on cycle paths
  for (let neighbor of node.neighbors) {
    let result = dfsGraphSearch(neighbor, target);
    if (result) return result;
  }
  return null;
}`;
    reviewStatusTxt.textContent = 'Lint: Infinite cycle recursion possible.';
    reviewStatusTxt.className = 'review-status';
    btnFixBug.style.display = 'block';
  }
}

// Bind trigger buttons clicks
btnActionSolve.addEventListener('click', () => openModal('solve', 'Interactive Code IDE - Solve Two Sum'));
btnActionRead.addEventListener('click', () => openModal('read', 'Deep Dive Article - Two-Pointer Technique'));
btnActionReview.addEventListener('click', () => openModal('review', 'Code Review Desk - Graph Traversal DFS'));

modalCloseBtn.addEventListener('click', closeActiveModal);
interactiveModal.addEventListener('click', (e) => {
  if (e.target === interactiveModal) closeActiveModal();
});

// IDE Runner animation simulation
ideRunBtn.addEventListener('click', () => {
  ideConsoleOutput.textContent = 'Running tests...';
  ideConsoleOutput.className = 'console-output';
  
  setTimeout(() => {
    ideConsoleOutput.innerHTML = '✔ Success: 3/3 Test Cases Passed! [0.08ms]';
    ideConsoleOutput.className = 'console-output console-success';
  }, 850);
});

// Bug fixer click action
btnFixBug.addEventListener('click', () => {
  reviewStatusTxt.textContent = 'Fixing...';
  
  setTimeout(() => {
    // Show correct recursive solution with visited array track
    reviewCodeDisplay.innerHTML = `function dfsGraphSearch(node, target, visited = new Set()) {
  if (node.value === target) return node;
  if (visited.has(node.id)) return null; // FIX: Base Case Cycle Track
  
  visited.add(node.id);
  
  for (let neighbor of node.neighbors) {
    let result = dfsGraphSearch(neighbor, target, visited);
    if (result) return result;
  }
  return null;
}`;
    reviewStatusTxt.textContent = '✔ Bug Fixed: Base case tracker added to DFS path.';
    reviewStatusTxt.className = 'review-status review-success console-success';
    btnFixBug.style.display = 'none'; // hide trigger
  }, 600);
});

// Bind projects cards trigger clicks
document.querySelectorAll('.btn-action-proj').forEach(btn => {
  btn.addEventListener('click', () => {
    const projName = btn.getAttribute('data-proj');
    alert(`🚀 Initializing development container for: "${projName}"...\nLoading compiler, setting up mock environment in BOLT cloud container... done!\n\nOpen up the terminal or ask AI Mentor for hints on this project!`);
  });
});

// ==========================================
// AI Chatbot Logic
// ==========================================
chatbotTrigger.addEventListener('click', () => {
  chatDrawer.classList.toggle('drawer-open');
  aiTooltip.style.opacity = '0';
  aiTooltip.style.pointerEvents = 'none';
});

closeChat.addEventListener('click', () => {
  chatDrawer.classList.remove('drawer-open');
});

quickPromptBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const text = btn.textContent.replace('Hint: ', '').replace('Explain: ', '');
    chatInput.value = text;
    chatForm.dispatchEvent(new Event('submit'));
  });
});

function appendMessage(sender, text, isAi = false) {
  const messageEl = document.createElement('div');
  
  if (isAi) {
    messageEl.className = 'chat-message-row';
    messageEl.innerHTML = `
      <div class="msg-avatar msg-avatar-ai">AI</div>
      <div class="msg-bubble msg-bubble-ai">${text}</div>
    `;
  } else {
    messageEl.className = 'chat-message-row user-row';
    messageEl.innerHTML = `
      <div class="msg-bubble msg-bubble-user">${text}</div>
      <div class="msg-avatar msg-avatar-user">U</div>
    `;
  }
  
  chatMessages.appendChild(messageEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAiResponse(input) {
  const query = input.toLowerCase();
  if (query.includes('binary tree') || query.includes('tree')) {
    return "🌲 **Binary Trees:** A Binary Tree is a hierarchical structure where each node has at most 2 children (left and right). <br><br>*Traversal tip:* Pre-order is Root-Left-Right, In-order is Left-Root-Right, and Post-order is Left-Right-Root.";
  } else if (query.includes('search') || query.includes('binary search')) {
    return "⚡ **Binary Search:** Binary Search only works on *sorted* arrays! Keep track of your `low` and `high` pointers, and update `mid = low + Math.floor((high - low) / 2)` to avoid integer overflow.";
  } else if (query.includes('two-pointer') || query.includes('pointer')) {
    return "👉👈 **Two-Pointer Technique:** Extremely useful for searching pairs in sorted arrays or reversing sequences. Start one pointer at the beginning, one at the end, and adjust based on the comparison.";
  } else if (query.includes('complexity') || query.includes('time')) {
    return "⏱️ **Complexity Guide:** O(1) is constant time, O(log N) is binary splitting, O(N) is linear scan, and O(N log N) is standard sorting (like Merge/Quick sort). Try to optimize O(N²) solutions!";
  } else if (query.includes('recursion') || query.includes('recursive')) {
    return "🔄 **Recursion:** Make sure you define a solid **base case** first! Otherwise, you'll hit a stack overflow. Each recursive step should reduce the problem size toward that base case.";
  } else {
    return "💡 That's a great question! On BOLT, you can learn to solve this efficiently. Try writing down the brute-force solution first, then look for repeating sub-problems or sorted properties to optimize.";
  }
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msgText = chatInput.value.trim();
  if (!msgText) return;
  
  appendMessage('user', msgText, false);
  chatInput.value = '';
  
  setTimeout(() => {
    const aiResponse = getAiResponse(msgText);
    appendMessage('ai', aiResponse, true);
  }, 600);
});

// Run view initialization
updateViewMode();

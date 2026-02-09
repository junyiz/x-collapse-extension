// Store the original height of collapsed posts
const collapsedHeights = new Map();

// Create collapse button
function createCollapseButton(postElement) {
  const button = document.createElement('button');
  button.textContent = '收起';
  button.className = 'x-collapse-button';
  button.setAttribute('aria-label', 'Collapse post');
  
  button.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    collapsePost(postElement);
  });
  
  return button;
}

// Collapse the post
function collapsePost(postElement) {
  const tweetId = getTweetId(postElement);
  
  // Try to find and click the "show less" or collapse button if it exists
  const showLessBtn = postElement.querySelector('[data-testid="tweet"][role="article"] [role="button"]');
  if (showLessBtn) {
    showLessBtn.click();
  } else {
    // If we can't find the native button, restore from our stored height
    const originalHeight = collapsedHeights.get(tweetId);
    if (originalHeight) {
      const tweetText = postElement.querySelector('[data-testid="tweetText"]');
      if (tweetText) {
        // Find and click the show less button
        const buttons = tweetText.parentElement?.querySelectorAll('[role="button"]');
        for (const btn of buttons) {
          const text = btn.textContent.toLowerCase();
          if (text.includes('show less') || text.includes('收起')) {
            btn.click();
            break;
          }
        }
      }
    }
  }
  
  // Remove the collapse button
  const collapseBtn = postElement.querySelector('.x-collapse-button');
  if (collapseBtn) {
    collapseBtn.remove();
  }
}

// Get tweet ID from post element
function getTweetId(postElement) {
  const article = postElement.querySelector('[data-testid="tweet"]');
  if (!article) return null;
  
  const link = article.querySelector('a[href*="/status/"]');
  if (!link) return null;
  
  const match = link.href.match(/\/status\/(\d+)/);
  return match ? match[1] : null;
}

// Check if post is expanded
function isPostExpanded(postElement) {
  const article = postElement.querySelector('[data-testid="tweet"]');
  if (!article) return false;
  
  // Look for "Show less" button which indicates post is expanded
  const buttons = article.querySelectorAll('[role="button"]');
  for (const btn of buttons) {
    const text = btn.textContent.toLowerCase();
    if (text.includes('show less') || text.includes('收起')) {
      return true;
    }
  }
  
  return false;
}

// Add collapse button to expanded posts
function addCollapseButtons() {
  const posts = document.querySelectorAll('[data-testid="tweet"]');
  
  posts.forEach(post => {
    const tweetId = getTweetId(post);
    if (!tweetId) return;
    
    // Skip if already has our collapse button
    if (post.querySelector('.x-collapse-button')) return;
    
    // Only add if post is expanded
    if (isPostExpanded(post)) {
      const collapseBtn = createCollapseButton(post);
      
      // Add button to the bottom of the post
      const article = post.querySelector('[data-testid="tweet"]');
      if (article) {
        article.appendChild(collapseBtn);
      }
    }
  });
}

// Watch for changes in the DOM
const observer = new MutationObserver((mutations) => {
  addCollapseButtons();
});

// Start observing
function startObserving() {
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  addCollapseButtons();
}

// Initial load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startObserving);
} else {
  startObserving();
}

// Also listen for click events to detect when "Show more" is clicked
document.addEventListener('click', (e) => {
  // Check if clicked on or near a "Show more" button
  const target = e.target;
  const text = target.textContent?.toLowerCase() || '';
  
  if (text.includes('show more') || text.includes('更多')) {
    // Wait a bit for the post to expand, then add collapse button
    setTimeout(addCollapseButtons, 500);
  }
}, true);

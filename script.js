// ── Tab switching ──
const viewBtns = document.querySelectorAll('.view-btn');
const views = document.querySelectorAll('.view');

viewBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.view;
    viewBtns.forEach(b => b.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`${target}-view`).classList.add('active');
    // Animate progress bars on tab switch
    animateProgressBars();
  });
});

// ── Animate progress fills ──
function animateProgressBars() {
  document.querySelectorAll('.progress-fill, .mini-fill, .mood-bar-fill').forEach(el => {
    const target = el.style.width || el.style.height;
    if (el.classList.contains('mood-bar-fill')) {
      el.style.height = '0%';
      requestAnimationFrame(() => {
        el.style.transition = 'height 0.8s cubic-bezier(0.4,0,0.2,1)';
        el.style.height = target;
      });
    } else {
      el.style.width = '0%';
      requestAnimationFrame(() => {
        el.style.transition = 'width 1s cubic-bezier(0.4,0,0.2,1)';
        el.style.width = target;
      });
    }
  });
}

window.addEventListener('load', () => {
  setTimeout(animateProgressBars, 300);
});

// ── Chat send ──
const sendBtn = document.querySelector('.send-btn');
const chatInput = document.querySelector('.chat-input');
const chatMessages = document.getElementById('chatMessages');

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  const msg = document.createElement('div');
  msg.className = 'message user';
    msg.innerHTML = `
      <div class="msg-avatar" style="background:linear-gradient(135deg,#ff6b8a,#c0394f);color:#fff;font-size:0.72rem;font-weight:700;">SS</div>
      <div class="msg-body">
        <div class="msg-bubble">${text}</div>
        <div class="msg-time" style="text-align:right">Just now</div>
      </div>`;
  chatMessages.appendChild(msg);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn?.addEventListener('click', sendMessage);
chatInput?.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

// ── Filter tabs ──
document.querySelectorAll('.ftab').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.closest('.filter-tabs').querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── Theme toggle ──
const themeToggle = document.querySelector('.theme-toggle');
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});

// ── Connect with AI Therapy ──
const connectBtn = document.querySelector('.connect-btn');
connectBtn?.addEventListener('click', () => {
  // Simulate connecting to AI therapy
  connectBtn.textContent = 'Connecting...';
  connectBtn.disabled = true;

  setTimeout(() => {
    connectBtn.textContent = 'Connected to AI Therapy Chat Bot';
    connectBtn.style.background = 'var(--green)';
    connectBtn.disabled = false;

    // Add a welcome message from AI
    const aiMsg = document.createElement('div');
    aiMsg.className = 'message ai';
    aiMsg.innerHTML = `
      <div class="msg-avatar" style="background:linear-gradient(135deg,var(--teal),#0a8f84);color:#fff;font-size:0.72rem;font-weight:700;">AI</div>
      <div class="msg-body">
        <div class="msg-bubble">Hello! I'm your AI therapy assistant. How are you feeling today? Feel free to share what's on your mind.</div>
        <div class="msg-time">Just now</div>
      </div>`;
    chatMessages.appendChild(aiMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 2000);
});

// ── Stagger entrance animations on scroll ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.stat-card, .insight-card, .patient-row, .alert-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  observer.observe(el);
});

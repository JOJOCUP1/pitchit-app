// PitchIt Feed Interaction Logic

document.addEventListener('DOMContentLoaded', () => {

    // 1. Tab Switching Logic (Elevator vs Quick vs Full)
    const tabs = document.querySelectorAll('.tab-btn');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            tab.classList.add('active');

            // In a real app we would load new data, for now we just animate
            const container = document.getElementById('video-feed');
            container.style.opacity = 0;
            setTimeout(() => {
                container.style.opacity = 1;
                // Add a visual indicator of tab switch
                console.log(`Switched to: ${tab.dataset.target} pitch`);
            }, 300);
        });
    });

    // 2. Action Buttons (Like, Save) Micro-animations
    const actionBtns = document.querySelectorAll('.action-btn');

    actionBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const icon = this.querySelector('i');
            const counter = this.querySelector('span');

            // Like animation
            if (icon.classList.contains('fa-heart')) {
                if (icon.style.color === 'var(--accent-red)') {
                    icon.style.color = 'white';
                } else {
                    icon.style.color = 'var(--accent-red)';
                    icon.style.transform = 'scale(1.3)';
                    setTimeout(() => icon.style.transform = 'scale(1)', 200);
                    // Fake increment
                    let val = parseFloat(counter.innerText);
                    counter.innerText = (val + 0.1).toFixed(1) + 'k';
                }
            }

            // Bookmark animation
            if (icon.classList.contains('fa-bookmark')) {
                if (icon.style.color === 'var(--accent-teal)') {
                    icon.style.color = 'white';
                } else {
                    icon.style.color = 'var(--accent-teal)';
                    icon.style.transform = 'scale(1.2) translateY(-2px)';
                    setTimeout(() => icon.style.transform = 'scale(1) translateY(0)', 200);
                }
            }
        });
    });

    // 3. Follow Button Logic
    const followBtns = document.querySelectorAll('.follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            if (this.innerHTML.includes('fa-plus')) {
                this.innerHTML = '<i class="fa-solid fa-check"></i>';
                this.style.background = 'var(--accent-teal)';
            } else {
                this.innerHTML = '<i class="fa-solid fa-plus"></i>';
                this.style.background = 'var(--accent-red)';
            }
        });
    });

    // 4. Generate some mock feed data to make it scrolly
    generateMockFeedItems();

});

function generateMockFeedItems() {
    const feed = document.getElementById('video-feed');

    const mockData = [
        {
            id: 2,
            name: "EcoLogistics",
            match: "82%",
            verified: false,
            desc: "B2B SaaS optimizing supply chain routes to reduce carbon emissions by 40%. Seeking $1M Series A.",
            tags: "#Cleantech #SaaS",
            bgClass: "valerian-bg",
            bgColors: "linear-gradient(45deg, #0d324d, #7f5a83)",
            likes: "4.2k",
            comments: "120",
            shares: "43",
            score: "7.9",
            logoBg: "4f8eff"
        },
        {
            id: 3,
            name: "FinFlow",
            match: "98%",
            verified: true,
            desc: "Cross-border payments infrastructure for gig economy workers. Grew 300% MoM. 📈",
            tags: "#FinTech #Payments",
            bgClass: "valerian-bg",
            bgColors: "linear-gradient(45deg, #11998e, #38ef7d)",
            likes: "21.5k",
            comments: "842",
            shares: "3.1k",
            score: "9.4",
            logoBg: "9b5cff"
        }
    ];

    mockData.forEach(data => {
        // Create duplicate structural elements for the TikTok scroll effect
        const itemHtml = `
            <div class="video-container" id="video-${data.id}">
                <div class="video-wrapper">
                    <div class="video-placeholder valerian-bg" style="background: ${data.bgColors}">
                        <i class="fa-solid fa-play play-icon"></i>
                    </div>
                    
                    <div class="video-info">
                        <div class="startup-header">
                            <h3 class="startup-name">${data.name} ${data.verified ? '<span class="badge verified"><i class="fa-solid fa-check"></i></span>' : ''}</h3>
                            <div class="match-score">${data.match} Match</div>
                        </div>
                        <p class="pitch-description">${data.desc} <br>${data.tags}</p>
                        <div class="music-ticker">
                            <i class="fa-solid fa-music"></i> <span>Original Audio - ${data.name} CEO</span>
                        </div>
                    </div>

                    <div class="video-actions">
                        <div class="profile-pic-action">
                            <img src="https://ui-avatars.com/api/?name=${data.name.substring(0, 2)}&background=${data.logoBg}&color=fff" alt="Logo">
                            <button class="follow-btn"><i class="fa-solid fa-plus"></i></button>
                        </div>
                        <button class="action-btn"><i class="fa-solid fa-heart"></i><span>${data.likes}</span></button>
                        <button class="action-btn"><i class="fa-solid fa-comment-dots"></i><span>${data.comments}</span></button>
                        <button class="action-btn"><i class="fa-solid fa-bookmark"></i><span>${data.shares}</span></button>
                        <button class="action-btn"><i class="fa-solid fa-share"></i><span>Share</span></button>
                        <div class="algorithm-score-circle">
                            <svg viewBox="0 0 36 36" class="circular-chart teal">
                              <path class="circle-bg"
                                d="M18 2.0845
                                  a 15.9155 15.9155 0 0 1 0 31.831
                                  a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path class="circle"
                                stroke-dasharray="${parseFloat(data.score) * 10}, 100"
                                d="M18 2.0845
                                  a 15.9155 15.9155 0 0 1 0 31.831
                                  a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <text x="18" y="20.35" class="percentage">${data.score}</text>
                            </svg>
                            <span class="score-label">Alg. Score</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        feed.insertAdjacentHTML('beforeend', itemHtml);
    });

    // Re-bind click events for newly loaded elements
    bindDynamicEvents();
}

function bindDynamicEvents() {
    // Advanced Follow Logic & Profile Opening
    const wrappers = document.querySelectorAll('.video-wrapper');
    const profileModal = document.getElementById('profile-modal');
    const chatModal = document.getElementById('chat-modal');

    // Profile Modal Openers
    const profileTriggers = document.querySelectorAll('.profile-pic-action img, .startup-name');
    profileTriggers.forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation(); // don't play/pause video or open overlay

            // In real app, we'd fetch data. Here we just take name from closest card
            const container = el.closest('.video-container');
            if (container) {
                const name = container.querySelector('.startup-name').innerText.split(' ')[0]; // rough extraction
                document.getElementById('modal-startup-name').innerHTML = `${name} <span class="badge verified"><i class="fa-solid fa-check"></i></span>`;
            }
            profileModal.classList.remove('hidden');
        });
    });

    // In-Video Overlay Openers
    wrappers.forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            // If clicking action buttons, don't open overlay
            if (e.target.closest('.video-actions, .overlay-close-btn, .info-overlay')) return;

            const overlay = wrapper.querySelector('.info-overlay');
            if (overlay) {
                overlay.classList.add('active');
                // Optional: pause video here if actual video element exists
                // wrapper.querySelector('video')?.pause();
            }
        });
    });

    // Overlay Close and Card Navigation Logic
    const overlays = document.querySelectorAll('.info-overlay');
    overlays.forEach(overlay => {
        const closeBtn = overlay.querySelector('.overlay-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                overlay.classList.remove('active');
            });
        }

        // Card pagination logic
        const cards = overlay.querySelectorAll('.info-card');
        const nextBtns = overlay.querySelectorAll('.next-card-btn');
        const startChatBtns = overlay.querySelectorAll('.start-chat-btn');

        nextBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const currentCard = btn.closest('.info-card');
                const currentIndex = parseInt(currentCard.dataset.index);
                const nextIndex = currentIndex + 1;

                if (nextIndex < cards.length) {
                    currentCard.classList.remove('active');
                    currentCard.classList.add('prev');

                    const nextCard = overlay.querySelector(`.info-card[data-index="${nextIndex}"]`);
                    if (nextCard) {
                        nextCard.classList.remove('prev'); // just in case
                        nextCard.classList.add('active');
                    }
                }
            });
        });

        startChatBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                overlay.classList.remove('active');
                chatModal.classList.remove('hidden');
            });
        });
    });

    // Message Openers
    const msgTriggers = document.querySelectorAll('.message-trigger-btn');
    msgTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            profileModal.classList.add('hidden'); // Close profile if open
            chatModal.classList.remove('hidden');
        });
    });

    // Follow Logic with Toasts
    const followBtns = document.querySelectorAll('.follow-btn, .profile-follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const isProfileBtn = this.classList.contains('profile-follow-btn');

            if (this.innerHTML.includes('fa-plus')) {
                // Follow action
                if (!isProfileBtn) {
                    this.innerHTML = '<i class="fa-solid fa-check"></i>';
                    this.style.background = 'var(--accent-teal)';
                } else {
                    this.innerHTML = '<i class="fa-solid fa-check"></i> Following';
                    this.classList.remove('btn-outline-small');
                    this.style.background = 'rgba(0, 229, 192, 0.2)';
                    this.style.color = 'var(--accent-teal)';
                    this.style.border = '1px solid var(--accent-teal)';
                }
                showToast('You are now following this startup.', 'success');
            } else {
                // Unfollow action
                if (!isProfileBtn) {
                    this.innerHTML = '<i class="fa-solid fa-plus"></i>';
                    this.style.background = 'var(--accent-red)';
                } else {
                    this.innerHTML = '<i class="fa-solid fa-user-plus"></i> Follow';
                    this.classList.add('btn-outline-small');
                    this.style.background = 'transparent';
                    this.style.color = 'var(--text-secondary)';
                    this.style.border = '1px solid var(--text-muted)';
                }
                showToast('Startup unfollowed.', 'success');
            }
        });
    });
}

// Global Modal Closes
document.querySelectorAll('.close-modal, .close-chat').forEach(btn => {
    btn.addEventListener('click', function () {
        this.closest('.modal-overlay').classList.add('hidden');
    });
});

// Close modal when clicking outside content
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
        if (e.target === this) {
            this.classList.add('hidden');
        }
    });
});

// Profile Modal Tab Switching
const pTabs = document.querySelectorAll('.p-tab');
pTabs.forEach(tab => {
    tab.addEventListener('click', function () {
        pTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        document.querySelectorAll('.profile-tab-content').forEach(content => {
            content.classList.add('hidden');
            content.classList.remove('active');
        });

        const target = document.getElementById(`tab-${this.dataset.target}`);
        target.classList.remove('hidden');
        target.classList.add('active');
    });
});

// Navigation Bar Interaction Logic
const navLinks = document.querySelectorAll('.nav-links li');
const chatModalEx = document.getElementById('chat-modal');
const profileModalEx = document.getElementById('profile-modal');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');

        const text = this.innerText.trim();

        if (text === 'Messages') {
            chatModalEx.classList.remove('hidden');
        } else if (text === 'Investor Dashboard') {
            showToast('Investor Dashboard mode activated', 'success');
        } else if (text === 'Profile') {
            // Reusing the modal logic, but we could populate it with current user info
            const userName = document.querySelector('.user-info h4').innerText;
            document.getElementById('modal-startup-name').innerHTML = `${userName} <span class="badge verified"><i class="fa-solid fa-check"></i></span>`;
            profileModalEx.classList.remove('hidden');
        } else {
            // For You, Explore, Network
            const feedContainer = document.getElementById('video-feed');
            feedContainer.style.opacity = 0;
            setTimeout(() => {
                feedContainer.style.opacity = 1;
                showToast(`Loading ${text} feed...`, 'success');
            }, 300);
        }
    });
});

// Upload Button
const uploadBtn = document.querySelector('.upload-btn');
if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
        showToast('Opening Pitch Creator Studio...', 'success');
    });
}

// Right Panel Widgets Interactions
const connectBtns = document.querySelectorAll('.btn-outline-small');
connectBtns.forEach(btn => {
    if (!btn.classList.contains('profile-follow-btn')) { // filter out the one in modal
        btn.addEventListener('click', function () {
            if (this.innerText === 'Connect') {
                this.innerText = 'Pending...';
                this.style.background = 'rgba(255,255,255,0.1)';
                showToast('Connection request sent to investor.', 'success');
            }
        });
    }
});

const trendingItems = document.querySelectorAll('.trending-item');
trendingItems.forEach(item => {
    item.addEventListener('click', function () {
        const name = this.querySelector('h5').innerText;
        showToast(`Loading pitch for ${name}...`, 'success');
    });
});

const filterChips = document.querySelectorAll('.chip');
filterChips.forEach(chip => {
    chip.addEventListener('click', function () {
        this.classList.toggle('active');
        const isActive = this.classList.contains('active');
        showToast(`Filter '${this.innerText}' ${isActive ? 'applied' : 'removed'}.`, 'success');
    });
});

// Chat Send Message Mock
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatBody = document.getElementById('chat-body');

function sendMessage() {
    const text = chatInput.value.trim();
    if (text) {
        const msgHtml = `
            <div class="chat-message sent">
                <p>${text}</p>
                <span class="time">Just now</span>
            </div>
        `;
        chatBody.insertAdjacentHTML('beforeend', msgHtml);
        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}
sendBtn?.addEventListener('click', sendMessage);
chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Toast System
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

    container.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideUpFade 0.3s backwards reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

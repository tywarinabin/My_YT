// Playback state
let ytApiReady = Boolean(window.YT && window.YT.Player);
let players = [];
let currentPlayingIndex = -1;
let pendingPlayIndex = -1;
let autoPlayEnabled = true;

// Escape HTML to prevent injection from titles/categories
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Extract title from iframe string
function extractTitle(iframe) {
    const titleMatch = iframe.match(/title="([^"]*)"/);
    return titleMatch ? titleMatch[1] : 'Untitled Video';
}

// Extract validated 11-char YouTube video ID from embed URL
function extractVideoId(iframe) {
    const match = iframe.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
}

// Build standardized iframe with enablejsapi=1 (eager load so YT.Player binds reliably)
function buildApiIframe(iframeStr, index, title) {
    const videoId = extractVideoId(iframeStr);
    if (!videoId) {
        return iframeStr;
    }

    const params = new URLSearchParams({
        enablejsapi: '1',
        rel: '0',
        playsinline: '1'
    });
    if (window.location.protocol.startsWith('http')) {
        params.set('origin', window.location.origin);
    }

    return `<iframe id="yt-player-${index}" src="https://www.youtube.com/embed/${videoId}?${params.toString()}" title="${escapeHtml(title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}

// Destroy existing YT.Player instances before re-rendering
function destroyPlayers() {
    players.forEach(entry => {
        if (entry && entry.player && typeof entry.player.destroy === 'function') {
            try {
                entry.player.destroy();
            } catch (_) {
                // Ignore teardown errors on detached frames
            }
        }
    });
    players = [];
    currentPlayingIndex = -1;
    pendingPlayIndex = -1;
    updateNowPlayingUI(-1);
}

// Update Play/Pause button icon state
function updatePlayPauseButton(isPlaying) {
    const btn = document.getElementById('playPauseBtn');
    const icon = document.getElementById('playPauseIcon');
    const disc = document.getElementById('nowPlayingIcon');
    if (!btn || !icon) return;

    icon.classList.toggle('fa-pause', isPlaying);
    icon.classList.toggle('fa-play', !isPlaying);
    btn.title = isPlaying ? 'Pause' : 'Play';
    if (disc) {
        disc.classList.toggle('spin-slow', isPlaying);
    }
}

// Update Now Playing bar & card highlight
function updateNowPlayingUI(activeIndex, isPlaying = false) {
    const cards = document.querySelectorAll('.video-card');
    cards.forEach((card, idx) => {
        card.classList.toggle('playing', idx === activeIndex);
    });

    const titleEl = document.getElementById('nowPlayingTitle');

    if (activeIndex >= 0 && players[activeIndex]) {
        titleEl.textContent = players[activeIndex].title;
    } else {
        titleEl.textContent = 'Select any song to start';
    }
    updatePlayPauseButton(isPlaying);
}

// Pause all players except the given index
function pauseOtherPlayers(activeIndex) {
    players.forEach((entry, idx) => {
        if (idx !== activeIndex && entry.ready && entry.player && typeof entry.player.pauseVideo === 'function') {
            try {
                if (entry.player.getPlayerState() === YT.PlayerState.PLAYING) {
                    entry.player.pauseVideo();
                }
            } catch (_) {}
        }
    });
}

// Play a specific index in the current filtered playlist
function playIndex(targetIndex) {
    if (players.length === 0) return;
    const normalizedIndex = ((targetIndex % players.length) + players.length) % players.length;

    pauseOtherPlayers(normalizedIndex);

    const target = players[normalizedIndex];
    if (!target) return;

    currentPlayingIndex = normalizedIndex;
    updateNowPlayingUI(normalizedIndex);

    const card = document.querySelectorAll('.video-card')[normalizedIndex];
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (target.ready && target.player && typeof target.player.playVideo === 'function') {
        pendingPlayIndex = -1;
        target.player.playVideo();
    } else {
        pendingPlayIndex = normalizedIndex;
    }
}

// Initialize YT.Player instances for all rendered iframes
function initYouTubePlayers() {
    if (window.YT && window.YT.Player) {
        ytApiReady = true;
    }
    if (!ytApiReady) return;

    const cards = document.querySelectorAll('.video-card');
    players = [];

    cards.forEach((card, index) => {
        const iframeEl = card.querySelector('iframe[id^="yt-player-"]');
        const title = card.dataset.title || 'Untitled Video';
        if (!iframeEl) {
            players.push({ player: null, ready: false, title });
            return;
        }

        const entry = { player: null, ready: false, title };
        players.push(entry);

        entry.player = new YT.Player(iframeEl.id, {
            events: {
                onReady: () => {
                    entry.ready = true;
                    if (pendingPlayIndex === index) {
                        pendingPlayIndex = -1;
                        entry.player.playVideo();
                    }
                },
                onStateChange: (event) => {
                    if (event.data === YT.PlayerState.PLAYING) {
                        currentPlayingIndex = index;
                        updateNowPlayingUI(index, true);
                        pauseOtherPlayers(index);
                    } else if (event.data === YT.PlayerState.PAUSED && currentPlayingIndex === index) {
                        updatePlayPauseButton(false);
                    } else if (event.data === YT.PlayerState.ENDED && currentPlayingIndex === index) {
                        updatePlayPauseButton(false);
                        if (autoPlayEnabled) {
                            playIndex(index + 1);
                        }
                    }
                },
                onError: () => {
                    if (autoPlayEnabled && currentPlayingIndex === index && players.length > 1) {
                        playIndex(index + 1);
                    }
                }
            }
        });
    });
}

// Global callback invoked by YouTube IFrame Player API script
window.onYouTubeIframeAPIReady = function () {
    ytApiReady = true;
    initYouTubePlayers();
};

// Create video card HTML with staggered animation and compact purple-red liquidmorphism styling
function createVideoCard(video, index) {
    const title = extractTitle(video.iframe);
    const safeTitle = escapeHtml(title);
    const safeCategory = escapeHtml(video.category);
    const apiIframe = buildApiIframe(video.iframe, index, title);

    const icons = {
        music: 'fa-music',
        bhajan: 'fa-pray',
        sports: 'fa-football-ball',
        entertainment: 'fa-film',
        education: 'fa-graduation-cap'
    };
    const iconClass = icons[video.category] || 'fa-video';
    const delay = (index % 6) * 70;

    return `
        <div class="video-card animate-fade-in-up" style="animation-delay: ${delay}ms;" data-tag="${safeCategory}" data-title="${safeTitle}">
            <div class="thumbnail-container">
                ${apiIframe}
            </div>
            <div class="p-2.5 sm:p-3.5 flex flex-col justify-between h-[86px] sm:h-[104px]">
                <div class="text-xs sm:text-sm font-medium text-purple-50/95 line-clamp-2 leading-snug hover:text-rose-300 transition-colors duration-200" title="${safeTitle}">
                    ${safeTitle}
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-purple-400/15">
                    <span class="tag-badge gap-1">
                        <i class="fas ${iconClass}"></i>
                        <span>${safeCategory}</span>
                    </span>
                    <span class="text-[10px] text-purple-300/50 font-mono">#${index + 1}</span>
                </div>
            </div>
        </div>
    `;
}

// Load videos based on category
function loadVideos(filter = 'all') {
    const videoContainer = document.getElementById('videoContainer');
    destroyPlayers();

    const validVideos = videoData.filter(video => video.iframe && video.iframe.trim() !== '');
    const filteredVideos = filter === 'all'
        ? validVideos
        : validVideos.filter(video => video.category === filter);

    videoContainer.innerHTML = '';

    if (filteredVideos.length === 0) {
        videoContainer.innerHTML = `
            <div class="col-span-full py-16 text-center">
                <i class="fas fa-video-slash text-4xl text-purple-400/30 mb-4 block animate-pulse"></i>
                <p class="text-purple-300/60 font-light">No videos found in this category.</p>
            </div>
        `;
        return;
    }

    videoContainer.innerHTML = filteredVideos
        .map((video, index) => createVideoCard(video, index))
        .join('');

    if (ytApiReady || (window.YT && window.YT.Player)) {
        initYouTubePlayers();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadVideos('all');

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            loadVideos(filter);
        });
    });

    const autoPlayToggle = document.getElementById('autoPlayToggle');
    autoPlayToggle.addEventListener('click', () => {
        autoPlayEnabled = !autoPlayEnabled;
        autoPlayToggle.classList.toggle('active', autoPlayEnabled);
        autoPlayToggle.setAttribute('aria-pressed', String(autoPlayEnabled));
        autoPlayToggle.querySelector('span').textContent = autoPlayEnabled ? 'Auto-Play: ON' : 'Auto-Play: OFF';
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        const target = currentPlayingIndex <= 0 ? players.length - 1 : currentPlayingIndex - 1;
        playIndex(target);
    });

    document.getElementById('playPauseBtn').addEventListener('click', () => {
        if (currentPlayingIndex < 0 || !players[currentPlayingIndex]) {
            playIndex(0);
            return;
        }
        const entry = players[currentPlayingIndex];
        if (!entry.ready || !entry.player) {
            playIndex(currentPlayingIndex);
            return;
        }
        try {
            if (entry.player.getPlayerState() === YT.PlayerState.PLAYING) {
                entry.player.pauseVideo();
            } else {
                entry.player.playVideo();
            }
        } catch (_) {
            playIndex(currentPlayingIndex);
        }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        const target = currentPlayingIndex < 0 ? 0 : currentPlayingIndex + 1;
        playIndex(target);
    });
});

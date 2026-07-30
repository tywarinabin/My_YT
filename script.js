// Function to extract title from iframe
function extractTitle(iframe) {
    const titleMatch = iframe.match(/title="([^"]*)"/);
    return titleMatch ? titleMatch[1] : "Untitled Video";
}

// Function to add lazy loading and format iframe securely
function optimizeIframe(iframeStr) {
    if (iframeStr && !iframeStr.includes('loading=')) {
        return iframeStr.replace('<iframe', '<iframe loading="lazy"');
    }
    return iframeStr;
}

// Function to create video card HTML with animation delay and custom categories
function createVideoCard(video, index) {
    const title = extractTitle(video.iframe);
    const optimizedIFrame = optimizeIframe(video.iframe);
    
    // Icon map for categories
    const icons = {
        music: 'fa-music',
        bhajan: 'fa-pray',
        sports: 'fa-football-ball',
        entertainment: 'fa-film',
        education: 'fa-graduation-cap'
    };
    const iconClass = icons[video.category] || 'fa-video';
    const delay = (index % 6) * 75; // Staggered delays

    return `
        <div class="video-card animate-fade-in-up" style="animation-delay: ${delay}ms;" data-tag="${video.category}">
            <div class="thumbnail-container">
                ${optimizedIFrame}
            </div>
            <div class="p-5 flex flex-col justify-between h-[135px]">
                <div class="text-sm font-semibold text-emerald-100/90 line-clamp-2 leading-snug hover:text-amber-400 transition-colors duration-200" title="${title}">
                    ${title}
                </div>
                <div class="flex items-center justify-between pt-3 border-t border-emerald-500/10">
                    <span class="tag-badge flex items-center gap-1.5">
                        <i class="fas ${iconClass}"></i>
                        <span>${video.category}</span>
                    </span>
                    <span class="text-[10px] text-emerald-500/40 font-mono">#${index + 1}</span>
                </div>
            </div>
        </div>
    `;
}

// Function to load videos based on category
function loadVideos(filter = 'all') {
    const videoContainer = document.getElementById('videoContainer');
    
    // Filter videos (ignoring empty templates or placeholders)
    const validVideos = videoData.filter(video => video.iframe && video.iframe.trim() !== "");
    
    const filteredVideos = filter === 'all' 
        ? validVideos 
        : validVideos.filter(video => video.category === filter);
    
    videoContainer.innerHTML = '';
    
    if (filteredVideos.length === 0) {
        videoContainer.innerHTML = `
            <div class="col-span-full py-16 text-center">
                <i class="fas fa-video-slash text-4xl text-emerald-500/20 mb-4 block animate-pulse"></i>
                <p class="text-emerald-500/60 font-light">No videos found in this category.</p>
            </div>
        `;
        return;
    }
    
    // Render and append video cards
    filteredVideos.forEach((video, index) => {
        videoContainer.innerHTML += createVideoCard(video, index);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load all videos initially
    loadVideos('all');
    
    // Add event listeners to filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update button states
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter videos
            loadVideos(filter);
        });
    });
});
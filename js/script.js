document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation & Header Logic ---
    const profileIcon = document.getElementById('profile-icon');
    const profileDropdown = document.getElementById('profile-dropdown');

    if (profileIcon && profileDropdown) {
        profileIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }

    // --- Feed Logic ---
    const feedContainer = document.getElementById('feed-container');
    const loadingIndicator = document.getElementById('loading-indicator');
    
    // Mock data for new feed items
    const mockFeedItems = [
        {
            author: "Sarah Jenkins",
            time: "3 hours ago",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
            tag: "Interest",
            tagColor: "rgba(163, 113, 247, 0.1)",
            tagText: "#a371f7",
            title: "Exploring Rust for WebAssembly",
            content: "Just started diving into Rust and how it compiles to WASM. The memory safety guarantees without a garbage collector are mind-blowing. Planning to rewrite my physics simulation engine in it.",
            likes: 45,
            image: null
        },
        {
            author: "David Chen",
            time: "5 hours ago",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
            tag: "Achievement",
            tagColor: "rgba(88, 166, 255, 0.1)",
            tagText: "var(--accent-color)",
            title: "Reached 10K Stars on GitHub! 🎉",
            content: "I can't believe my open-source UI library just crossed 10,000 stars! Thank you to all the contributors and the amazing community.",
            likes: 892,
            image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2670&auto=format&fit=crop"
        },
        {
            author: "Elena Rodriguez",
            time: "1 day ago",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
            tag: "Current Project",
            tagColor: "rgba(46, 160, 67, 0.1)",
            tagText: "#3fb950",
            title: "Designing a new Design System",
            content: "Working on consolidating our scattered UI components into a cohesive design system. Focusing on accessibility and dark mode support from day one.",
            likes: 120,
            image: null
        }
    ];

    let isLoading = false;

    // Function to create a feed card element
    const createFeedCard = (item) => {
        const article = document.createElement('article');
        article.className = 'feed-card';
        
        let imageHtml = item.image ? `<img src="${item.image}" alt="Feed Image" class="feed-image">` : '';

        article.innerHTML = `
            <div class="feed-card-header">
                <img src="${item.avatar}" alt="Author Avatar" class="feed-avatar">
                <div class="feed-meta">
                    <span class="feed-author">${item.author}</span>
                    <span class="feed-time">${item.time}</span>
                </div>
            </div>
            <div class="feed-card-tag" style="background-color: ${item.tagColor}; color: ${item.tagText};">${item.tag}</div>
            <div class="feed-content">
                <h3>${item.title}</h3>
                <p>${item.content}</p>
                ${imageHtml}
            </div>
            <div class="feed-actions">
                <button class="action-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                    ${item.likes}
                </button>
                <button class="action-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    Reply
                </button>
                <button class="action-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                    Share
                </button>
            </div>
        `;
        return article;
    };

    // Load more items function
    const loadMoreItems = () => {
        if (isLoading) return;
        isLoading = true;
        
        // Show loading spinner
        loadingIndicator.style.display = 'block';

        // Simulate network delay
        setTimeout(() => {
            // Pick a random mock item
            const randomItem = mockFeedItems[Math.floor(Math.random() * mockFeedItems.length)];
            const newCard = createFeedCard(randomItem);
            
            // Insert before the loading indicator
            feedContainer.insertBefore(newCard, loadingIndicator);
            
            // Hide loading indicator (or keep it if you want constant loading visual at bottom until next scroll)
            // For true infinite scroll effect, we keep the observer active.
            isLoading = false;
        }, 800);
    };

    // Intersection Observer for infinite scrolling
    const observerOptions = {
        root: null,
        rootMargin: '100px', // Trigger before it comes fully into view
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadMoreItems();
            }
        });
    }, observerOptions);

    // Start observing the loading indicator
    if (loadingIndicator) {
        observer.observe(loadingIndicator);
    }
});

// --- CENTRALIZED ANIME DATA (Unified, with IDs, Video URLs, and Episodes) ---
const ALL_ANIME_DATA = [{
        id: 1,
        title: "Jujutsu Kaisen",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        synopsis: "A boy eats a cursed object and fights spirits to protect others, becoming a vessel for a powerful curse.",
        episodes: [{
            number: 1,
            title: "Ryomen Sukuna",
            videoUrl: "https://www.youtube.com/embed/SiTpu7a3Fvg?si=YH2bC3v8BCn4OxMM"
        }, {
            number: 2,
            title: "For Myself",
            videoUrl: "https://www.youtube.com/embed/9EPyVXzzkQU?si=PUOEmMQbcuxAuqoT"
        }, {
            number: 3,
            title: "Iron Maiden",
            videoUrl: "https://www.youtube.com/embed/LjfRsMu3JwA?si=b39n0W4AjzyrKaHO"
        }, {
            number: 4,
            title: "Ryomen Sukuna",
            videoUrl: "https://www.youtube.com/embed/oVvRfV4k04o?si=eTdVM2fORKjUGnym"
        }, ]
    },
    {
        id: 2,
        title: "Demon Slayer",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        synopsis: "After his family is slaughtered by a demon, a young boy joins the Demon Slayer Corps to turn his sister, who was turned into a demon, back into a human.",
        episodes: [{
            number: 1,
            title: "Cruelty",
            videoUrl: "https://www.youtube.com/embed/m-sZVdW4afs?si=2eTQ4e_GdZ1QZ38u"
        }, {
            number: 2,
            title: "The Cult",
            videoUrl: "https://www.youtube.com/embed/m-sZVdW4afs?si=2eTQ4e_GdZ1QZ38u"
        }, ]
    },
    {
        id: 3,
        title: "Attack on Titan",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        synopsis: "Humans fight gigantic man-eating Titans behind massive walls. The story follows Eren Yeager, whose life is changed forever when the Titans breach the wall.",
        episodes: [{
            number: 1,
            title: "To You, After 2000 Years",
            videoUrl: "https://www.youtube.com/embed/pQPtuJu8soE?si=7LG5rGLlYDdLBm1O"
        }]
    },
    {
        id: 4,
        title: "One Piece",
        image: "https://cdn.myanimelist.net/images/anime/6/4267.jpg",
        synopsis: "Monkey D. Luffy seeks to become the Pirate King by finding the legendary treasure, One Piece, gathering a colorful crew along the way.",
        episodes: [{
            number: 1,
            title: "I'm Luffy! The Man Who's Gonna Be King of the Pirates!",
            videoUrl: "https://www.youtube.com/embed/L_GvL2D_qG0?autoplay=1&controls=0"
        }]
    },
    {
        id: 5,
        title: "Chainsaw Man",
        image: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg",
        synopsis: "A boy with chainsaw powers hunts devils to pay off debt, working for a government agency while navigating a bizarre and violent world.",
        episodes: [{
            number: 1,
            title: "Dog & Chainsaw",
            videoUrl: "https://www.youtube.com/embed/v4yJ6vA8E3s?autoplay=1&controls=0"
        }]
    },
    {
        id: 6,
        title: "Spy x Family",
        image: "https://cdn.myanimelist.net/images/anime/1200/122795.jpg",
        synopsis: "A spy creates a fake family for a critical mission—unaware that his 'daughter' is a telepath and his 'wife' is a deadly assassin.",
        episodes: [{
            number: 1,
            title: "Operation Strix",
            videoUrl: "https://www.youtube.com/embed/gL1c1G9P1i8?autoplay=1&controls=0"
        }]
    },
    {
        id: 7,
        title: "Solo Leveling",
        image: "https://cdn.myanimelist.net/images/anime/1988/143525.jpg",
        synopsis: "A weak hunter gains a unique ability to 'level up' after a deadly encounter, fighting monsters and solving the mysteries of the dungeons.",
        episodes: [{
            number: 1,
            title: "I'm Used to It",
            videoUrl: "https://www.youtube.com/embed/N_j1-d8Hl78?autoplay=1&controls=0"
        }]
    },
    // Fictional data for genre/A-Z popups
    {
        id: 8,
        title: "Naruto",
        image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
        synopsis: "A ninja seeks recognition from his peers.",
        episodes: [{
            number: 1,
            title: "Enter Naruto Uzumaki!",
            videoUrl: "https://www.youtube.com/embed/gX7_c_V3sP4?autoplay=1&controls=0"
        }]
    },
    {
        id: 9,
        title: "Gintama",
        image: "https://cdn.myanimelist.net/images/anime/3/72078.jpg",
        synopsis: "A samurai and friends do odd jobs in Edo.",
        episodes: [{
            number: 1,
            title: "You Do What Your Mama Tells You!",
            videoUrl: "https://www.youtube.com/embed/3t_oV9G-dM0?autoplay=1&controls=0"
        }]
    },
];

// Define sections and popups using the main data source
const trending = ALL_ANIME_DATA.filter(a => [2, 1, 3, 4].includes(a.id));
const newOn = ALL_ANIME_DATA.filter(a => [5, 6, 7].includes(a.id));
const azData = ALL_ANIME_DATA.slice().sort((a, b) => a.title.localeCompare(b.title));

const genreData = {
    Action: ALL_ANIME_DATA.filter(a => [1, 2, 3, 8].includes(a.id)),
    Comedy: ALL_ANIME_DATA.filter(a => [6, 9].includes(a.id)),
    Romance: ALL_ANIME_DATA.filter(a => [6].includes(a.id)), // Spy x Family fits
};

// Helper to create card - ALL CARDS ARE NOW DYNAMIC
function createCard(anime) {
    const card = document.createElement("div");
    card.classList.add("anime-card");

    // CRITICAL: Link to watch.html and pass the anime ID and default episode (ep=1)
    const watchUrl = `watch.html?id=${anime.id}&ep=1`;

    card.innerHTML = `
    <a href="${watchUrl}" title="Watch ${anime.title}">
        <img src="${anime.image}" alt="${anime.title}">
        <div class="info">
          <h3>${anime.title}</h3>
          <p>${anime.synopsis.substring(0, 50)}...</p>
        </div>
    </a>
  `;
    return card;
}

// Load sections on index.html
function loadSection(id, data) {
    const container = document.getElementById(id);
    if (container) {
        container.innerHTML = ''; // Clear container before loading
        data.forEach(item => {
            container.appendChild(createCard(item));
        });
    }
}

// --- Watch History Tracking (NEW) ---
function trackWatchHistory(animeId, episodeNumber) {
    if (!animeId || !episodeNumber) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    // Only track if a user is logged in
    if (!currentUser || !currentUser.username) return;

    const historyKey = `watchHistory_${currentUser.username}`;
    let history = JSON.parse(localStorage.getItem(historyKey)) || [];

    const anime = ALL_ANIME_DATA.find(a => a.id === animeId);
    if (!anime) return;

    // Create a new history entry
    const newEntry = {
        id: animeId,
        title: anime.title,
        image: anime.image,
        episode: episodeNumber,
        timestamp: Date.now()
    };

    // Remove existing entry for the same anime/episode if it exists (to prevent duplicates)
    history = history.filter(item => !(item.id === animeId && item.episode === episodeNumber));

    // Add the new entry to the front and keep only the latest 10
    history.unshift(newEntry);
    history = history.slice(0, 10);

    localStorage.setItem(historyKey, JSON.stringify(history));
}

// --- NEW: Comment Posting Logic ---
function setupCommentPosting() {
    const commentBox = document.querySelector('.comment-box');
    if (!commentBox) return;

    // Select the button and the input field within the comment box
    const postButton = commentBox.querySelector('button');
    const commentInput = commentBox.querySelector('input[type="text"]');

    if (postButton && commentInput) {
        postButton.addEventListener('click', () => {
            const commentText = commentInput.value.trim();

            if (commentText) {
                // Determine the username - fall back to 'Guest' if no one is logged in
                const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                const username = currentUser && currentUser.username ? `@${currentUser.username}` : '@Guest';

                // 1. Create the new comment paragraph element
                const newComment = document.createElement('p');
                newComment.innerHTML = `<strong>${username}:</strong> ${commentText}`;

                // 2. Insert the new comment into the comment box.
                // Insert it *before* the input field to show newer comments at the bottom of the existing list.
                commentBox.insertBefore(newComment, commentInput);

                // 3. Clear the input field
                commentInput.value = '';
            }
        });

        // Optional: Allow posting with Enter key in the input field
        commentInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                postButton.click(); // Trigger the click event on the button
            }
        });
    }
}


// --- Watch Page Logic (UPDATED) ---
function loadWatchPage() {
    // 1. Get the anime ID and episode number from the URL
    const params = new URLSearchParams(window.location.search);
    const animeId = parseInt(params.get('id'));
    const episodeNumber = parseInt(params.get('ep')) || 1; // Default to Ep 1

    // 2. Find the corresponding anime data
    const currentAnime = ALL_ANIME_DATA.find(a => a.id === animeId);

    // If no anime found or not on watch page, exit gracefully
    const videoFrame = document.getElementById('video-player-iframe');
    if (!videoFrame || !currentAnime) return;

    const currentEpisode = currentAnime.episodes.find(e => e.number === episodeNumber) || currentAnime.episodes[0];
    if (!currentEpisode) return;

    // 3. Update Video Player
    videoFrame.src = currentEpisode.videoUrl;

    // 4. Update Info
    document.getElementById('anime-title').textContent = `${currentAnime.title}: Episode ${currentEpisode.number} - ${currentEpisode.title} (Sub)`;
    document.getElementById('page-title').textContent = `Watch: ${currentAnime.title} — Cineverse`;
    document.getElementById('anime-synopsis').textContent = currentAnime.synopsis;

    // 5. Load Episode List (NEW FEATURE)
    const episodesContainer = document.getElementById('episode-list-container');
    if (episodesContainer) {
        episodesContainer.innerHTML = '<h3>Episodes</h3>';
        currentAnime.episodes.forEach(episode => {
            const epLink = document.createElement('a');
            epLink.href = `watch.html?id=${currentAnime.id}&ep=${episode.number}`;
            epLink.textContent = `EP ${episode.number}: ${episode.title}`;
            epLink.classList.add('episode-link');
            if (episode.number === currentEpisode.number) {
                epLink.classList.add('active'); // Highlight active episode
            }
            episodesContainer.appendChild(epLink);
        });
    }

    // 6. Track History (NEW FEATURE)
    trackWatchHistory(currentAnime.id, currentEpisode.number);


    // 7. Load Related Content
    const relatedContainer = document.getElementById('related-cards');
    if (relatedContainer) {
        // Filter out the current anime and load the rest
        const related = trending.filter(a => a.id !== currentAnime.id).slice(0, 5); // Limit to 5 related
        loadSection('related-cards', related);
    }

    // 8. Setup Comment Posting (NEW CALL)
    setupCommentPosting();
}


// --- Dashboard Logic (NEW FEATURE) ---
function loadDashboard() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const dashboardMain = document.querySelector('.dashboard-main');

    if (!dashboardMain) return;

    if (!currentUser || !currentUser.username) {
        // Should be caught by inline script, but good check
        window.location.href = "login.html";
        return;
    }

    // Update profile info
    const userDisplay1 = document.getElementById("user-display");
    const userDisplay2 = document.getElementById("user-display-2");
    if (userDisplay1) userDisplay1.textContent = currentUser.username;
    if (userDisplay2) userDisplay2.textContent = currentUser.username; // For second display
    document.getElementById("plan-display").textContent = currentUser.plan || "Free";

    // Load Watch History
    const historyContainer = document.getElementById('history-table-body');
    const historyKey = `watchHistory_${currentUser.username}`;
    const history = JSON.parse(localStorage.getItem(historyKey)) || [];

    if (historyContainer) {
        historyContainer.innerHTML = '';
        if (history.length === 0) {
            historyContainer.innerHTML = '<tr><td colspan="3" style="text-align:center;">No watch history yet. Start watching!</td></tr>';
        } else {
            history.forEach(item => {
                const row = document.createElement('tr');
                // const timeStr = new Date(item.timestamp).toLocaleString(); // Not used but available
                row.innerHTML = `
                    <td>${item.title}</td>
                    <td>Episode ${item.episode}</td>
                    <td><a href="watch.html?id=${item.id}&ep=${item.episode}" class="continue-btn">Continue Watching</a></td>
                `;
                historyContainer.appendChild(row);
            });
        }
    }
}

// --- Utility Functions for Popups ---

function setupPopup(linkSelector, popupId, closeId, contentLoader = null) {
    const link = document.querySelector(linkSelector);
    const popup = document.getElementById(popupId);
    const closeBtn = document.getElementById(closeId);

    if (link && popup) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (contentLoader) contentLoader(); // Load content before showing
            popup.style.display = 'flex';
        });

        closeBtn.addEventListener('click', () => {
            popup.style.display = 'none';
        });

        popup.addEventListener('click', (e) => {
            if (e.target === popup) popup.style.display = 'none';
        });
    }
}

// Loads A-Z content dynamically
function loadAZPopup() {
    const azCards = document.getElementById('az-cards');
    const azLetters = document.getElementById('az-letters');

    // Create letters only once
    if (azLetters.children.length === 0) {
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        letters.forEach(letter => {
            const btn = document.createElement("button");
            btn.textContent = letter;
            btn.addEventListener("click", () => {
                azCards.innerHTML = "";
                const filtered = azData.filter(anime => anime.title.toUpperCase().startsWith(letter));
                if (filtered.length === 0) {
                    azCards.innerHTML = `<p style="color:#bbb; text-align:center; width:100%;">No anime found for "${letter}"</p>`;
                } else {
                    filtered.forEach(item => azCards.appendChild(createCard(item)));
                }
            });
            azLetters.appendChild(btn);
        });
    }
    // Default load: show all A-Z
    azCards.innerHTML = '';
    azData.forEach(item => azCards.appendChild(createCard(item)));
}

// Loads Genre content dynamically
function loadGenrePopup() {
    const genreList = document.getElementById('genre-list');
    const genreCards = document.getElementById('genre-cards');

    // Load genre buttons only once
    if (genreList.children.length === 0) {
        Object.keys(genreData).forEach(genre => {
            const btn = document.createElement('button');
            btn.textContent = genre;
            btn.addEventListener('click', () => {
                // Remove active state from all buttons
                document.querySelectorAll('#genre-list button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active'); // Add active state to clicked button

                genreCards.innerHTML = '';
                genreData[genre].forEach(item => genreCards.appendChild(createCard(item)));
            });
            genreList.appendChild(btn);
        });
    }

    // Default load: show Action genre
    genreCards.innerHTML = '';
    genreData.Action.forEach(item => genreCards.appendChild(createCard(item)));
}

// Loads New releases content dynamically
function loadNewPopup() {
    const newPopupCards = document.getElementById('new-popup-cards');
    newPopupCards.innerHTML = '';
    newOn.forEach(item => newPopupCards.appendChild(createCard(item)));
}

// Loads trending content dynamically
function loadTrendingPopup() {
    const popupCards = document.getElementById('trending-popup-cards');
    popupCards.innerHTML = '';
    trending.forEach(item => popupCards.appendChild(createCard(item)));
}


// --- Main Execution Block ---
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split('/').pop();

    // --- Page Specific Loaders ---
    if (currentPath === 'index.html' || currentPath === '') {
        loadSection("trending-cards", trending);
        loadSection("new-cards", newOn);

        // Setup popups with content loaders (Fixed error: now using correct selectors)
        setupPopup('.nav-links a:nth-child(2)', 'trending-popup', 'close-popup', loadTrendingPopup);
        setupPopup('.nav-links a:nth-child(3)', 'genres-popup', 'close-genres', loadGenrePopup);
        setupPopup('.nav-links a:nth-child(4)', 'new-popup', 'close-new', loadNewPopup);
        setupPopup('.nav-links a:nth-child(5)', 'az-popup', 'close-az', loadAZPopup);

    } else if (currentPath === 'watch.html') {
        loadWatchPage();
    } else if (currentPath === 'dashboard.html') {
        loadDashboard();
    }


    // --- Global Functions ---
    // Function to swap Login link for Profile Icon
    function updateAuthLink() {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const authLink = document.getElementById("auth-link");

        if (!authLink || !currentUser || !currentUser.username) {
            return;
        }

        const usernameInitial = currentUser.username.charAt(0).toUpperCase();
        const profileImageUrl = currentUser.profilePicUrl || null;
        let profileElementHtml;

        if (profileImageUrl) {
            profileElementHtml = `<img src="${profileImageUrl}" alt="Profile" class="profile-icon">`;
        } else {
            profileElementHtml = `<div class="profile-placeholder">${usernameInitial}</div>`;
        }

        const newLink = document.createElement('a');
        newLink.setAttribute('href', 'dashboard.html'); // Links to the dashboard
        newLink.setAttribute('title', 'My Profile: ' + currentUser.username);
        newLink.setAttribute('class', 'profile-link');
        newLink.innerHTML = profileElementHtml;

        authLink.replaceWith(newLink);
    }

    // Call the function on DOMContentLoaded
    updateAuthLink();


    // --- Live Search (Jikan API) (RETAINED) ---
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    const searchPopup = document.getElementById("search-popup");
    const closeSearch = document.getElementById("close-search");
    const searchResults = document.getElementById("search-results");

    async function performLiveSearch(query) {
        searchResults.innerHTML = `<p style="color:#bbb; text-align:center; width:100%;">Searching for "${query}"...</p>`;
        if (searchPopup) searchPopup.style.display = "flex"; // Ensure popup exists before showing

        try {
            const response = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=12`);
            const data = await response.json();

            searchResults.innerHTML = "";

            if (!data.data || data.data.length === 0) {
                searchResults.innerHTML = `<p style="color:#bbb; text-align:center; width:100%;">No anime found for "${query}".</p>`;
                return;
            }

            // Create result cards
            data.data.forEach(anime => {
                const card = document.createElement("div");
                card.classList.add("anime-card");

                // Create a basic link for external results
                const externalLink = document.createElement('a');
                externalLink.href = anime.url;
                externalLink.target = '_blank';
                externalLink.title = `View ${anime.title} on MyAnimeList`;

                externalLink.innerHTML = `
                  <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
                  <div class="info">
                    <h3>${anime.title}</h3>
                    <p>${anime.synopsis ? anime.synopsis.substring(0, 60) + "..." : "No synopsis available."}</p>
                    <button class="details-btn">View Details (External)</button>
                  </div>
                `;
                card.appendChild(externalLink);
                searchResults.appendChild(card);
            });

        } catch (error) {
            searchResults.innerHTML = `<p style="color:red; text-align:center;">Error fetching results. Try again later.</p>`;
            console.error("Search error:", error);
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const query = searchInput.value.trim();
            if (query) performLiveSearch(query);
        });
    }

    if (searchInput) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const query = searchInput.value.trim();
                if (query) performLiveSearch(query);
            }
        });
    }

    if (closeSearch && searchPopup) {
        closeSearch.addEventListener("click", () => {
            searchPopup.style.display = "none";
        });

        searchPopup.addEventListener("click", (e) => {
            if (e.target === searchPopup) searchPopup.style.display = 'none';
        });
    }
}); // End of DOMContentLoaded

// ==== SIDEBAR NAVIGATION LOGIC (WORKS FOR ALL PAGES) ====
document.addEventListener("DOMContentLoaded", () => {
    const sidebarItems = document.querySelectorAll(".nav-item");

    sidebarItems.forEach(item => {
        item.addEventListener("click", () => {
            const link = item.getAttribute("data-link");
            const action = item.getAttribute("data-action");

            if (link && link !== "#") {
                // Navigate to linked page
                window.location.href = link;
            } else if (action === "search") {
                // Focus search box if exists
                const searchBox = document.getElementById("search-input");
                if (searchBox) {
                    searchBox.focus();
                    searchBox.placeholder = "Type to search...";
                } else {
                    alert("Search feature coming soon!");
                }
            } else {
                alert(`${item.getAttribute("data-label")} feature is not available yet.`);
            }
        });
    });
});

// ==== SIDEBAR SEARCH POPUP ====
document.addEventListener("DOMContentLoaded", () => {
    const searchOverlay = document.getElementById("search-overlay");
    const closeSearch = document.getElementById("close-search-popup");
    const searchInput = document.getElementById("global-search-input");

    if (!searchOverlay || !closeSearch || !searchInput) return; // prevents errors on pages without search popup

    // Show popup when clicking sidebar Search icon
    document.querySelectorAll('.nav-item[data-action="search"]').forEach(item => {
        item.addEventListener('click', () => {
            searchOverlay.style.display = "flex";
            setTimeout(() => searchInput.focus(), 100);
        });
    });

    // Close popup
    closeSearch.addEventListener("click", () => {
        searchOverlay.style.display = "none";
    });

    // Close when ESC key is pressed
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") searchOverlay.style.display = "none";
    });
});
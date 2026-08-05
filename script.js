/* ==========================================================================
   CINESTREAM - Modern OTT Streaming Platform Core JavaScript Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. Comprehensive Movie Dataset
     ------------------------------------------------------------------------ */
  const movies = [
    {
      id: "m1",
      title: "CyberPulse 2099",
      type: "movie",
      genres: ["Sci-Fi", "Action", "Thriller"],
      rating: 9.4,
      matchPercent: 98,
      year: 2026,
      duration: "2h 24m",
      description: "In a sprawling neon-lit megacity, a rogue cybernetic detective uncovers a conspiracy that threatens to rewrite human consciousness.",
      backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: ["Marcus Vance", "Elena Rostova", "Kaelen Chen"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m2",
      title: "Shadows of Eldoria",
      type: "tv",
      genres: ["Sci-Fi", "Drama", "Action"],
      rating: 9.2,
      matchPercent: 96,
      year: 2025,
      duration: "3 Seasons",
      description: "When an ancient realm's rift opens over a modern kingdom, a band of unlikely heroes must master forgotten elements to save their world.",
      backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      cast: ["Aria Thorne", "Dominic Sterling", "Sora Takahashi"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m3",
      title: "Velocity Shift",
      type: "movie",
      genres: ["Action", "Thriller"],
      rating: 8.9,
      matchPercent: 95,
      year: 2026,
      duration: "1h 58m",
      description: "An elite getaway driver takes on a dangerous final heist through the high-stakes underground racing circuits of Tokyo and Berlin.",
      backdrop: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      cast: ["Jaxson Cross", "Mia Khalifa", "Leo Rodriguez"],
      isOriginal: false,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m4",
      title: "Echoes from the Abyss",
      type: "movie",
      genres: ["Horror", "Thriller", "Sci-Fi"],
      rating: 8.7,
      matchPercent: 92,
      year: 2025,
      duration: "2h 05m",
      description: "A deep-sea research expedition encounters an unearthly intelligence beneath the Mariana Trench that feeds on human paranoia.",
      backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      cast: ["Dr. Sarah Palmer", "Cmdr. Ben Vance", "Liam Hayes"],
      isOriginal: true,
      isTrending: true,
      isPopular: false
    },
    {
      id: "m5",
      title: "The Laugh Protocol",
      type: "movie",
      genres: ["Comedy", "Romance"],
      rating: 8.5,
      matchPercent: 90,
      year: 2026,
      duration: "1h 42m",
      description: "Two rival AI programmers accidentally code an algorithm that predicts their own chaotic romantic mishaps.",
      backdrop: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      cast: ["Chloe Bennett", "Ethan Hunt", "Zoe Saldana"],
      isOriginal: false,
      isTrending: false,
      isPopular: true
    },
    {
      id: "m6",
      title: "Quantum Horizon",
      type: "movie",
      genres: ["Sci-Fi", "Action"],
      rating: 9.3,
      matchPercent: 97,
      year: 2026,
      duration: "2h 35m",
      description: "Humanity's first faster-than-light starship drops out of warp into an uncharted galaxy ruled by ancient celestial titans.",
      backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: ["David Bowie Jr.", "Natasha Romanov", "Christopher Nolan"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m7",
      title: "Haunted Manor: Reborn",
      type: "movie",
      genres: ["Horror", "Drama"],
      rating: 8.4,
      matchPercent: 88,
      year: 2024,
      duration: "1h 55m",
      description: "An architect restoring a 19th-century Victorian estate discovers secret passages trapped in a time loop of tragic events.",
      backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      cast: ["Clara Morgan", "Julian Croft"],
      isOriginal: false,
      isTrending: false,
      isPopular: true
    },
    {
      id: "m8",
      title: "Midnight in Paris: Reloaded",
      type: "movie",
      genres: ["Romance", "Comedy"],
      rating: 8.8,
      matchPercent: 94,
      year: 2025,
      duration: "1h 48m",
      description: "A chance encounter on a rainy bridge in Paris leads two strangers on an unforgettable overnight journey through secret jazz clubs.",
      backdrop: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      cast: ["Camille Dupont", "Lucas Moreau"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m9",
      title: "Apex Predators",
      type: "tv",
      genres: ["Action", "Thriller"],
      rating: 9.1,
      matchPercent: 96,
      year: 2026,
      duration: "2 Seasons",
      description: "An elite tactical squad tracks international mercenaries through dense South American rain forests and frozen arctic tundras.",
      backdrop: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: ["Sgt. Brody", "Agent Vance", "Tanya Novak"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m10",
      title: "Starlight Academy",
      type: "tv",
      genres: ["Comedy", "Drama"],
      rating: 8.6,
      matchPercent: 91,
      year: 2025,
      duration: "4 Seasons",
      description: "Behind the scenes of the world's most prestigious performing arts conservatory, ambitious prodigies compete for fame.",
      backdrop: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      cast: ["Maya Lin", "Oliver Thorne"],
      isOriginal: true,
      isTrending: false,
      isPopular: true
    },
    {
      id: "m11",
      title: "The Silent Warning",
      type: "movie",
      genres: ["Horror", "Sci-Fi"],
      rating: 8.3,
      matchPercent: 87,
      year: 2025,
      duration: "1h 50m",
      description: "Radio astronomers intercept a signal from distant space containing a countdown sequence that alters earth's magnetic poles.",
      backdrop: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      cast: ["Dr. Evelyn Reed", "Professor Hayes"],
      isOriginal: false,
      isTrending: false,
      isPopular: true
    },
    {
      id: "m12",
      title: "Beyond the Sunset",
      type: "movie",
      genres: ["Drama", "Romance"],
      rating: 9.0,
      matchPercent: 95,
      year: 2026,
      duration: "2h 10m",
      description: "An emotional journey of two childhood friends reuniting after thirty years to fulfill a pact made on a coastal lighthouse.",
      backdrop: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      cast: ["Hannah Abbott", "Noah Miller"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m13",
      title: "Neon Outlaws",
      type: "movie",
      genres: ["Action", "Sci-Fi"],
      rating: 8.9,
      matchPercent: 93,
      year: 2026,
      duration: "2h 08m",
      description: "In an orbital space colony, a gang of hoverbike couriers become accidental guardians of the galaxy's last neural seed.",
      backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: ["Riku Sato", "Vesper Lynd"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m14",
      title: "Crazy Family Reunion",
      type: "movie",
      genres: ["Comedy"],
      rating: 8.2,
      matchPercent: 85,
      year: 2024,
      duration: "1h 38m",
      description: "Three estranged siblings buy a dilapidated lakeside resort together, triggering hilarious rivalry and heart-warming moments.",
      backdrop: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      cast: ["Jim Parsons", "Steve Martin", "Tina Fey"],
      isOriginal: false,
      isTrending: false,
      isPopular: true
    },
    {
      id: "m15",
      title: "Night Terrors",
      type: "tv",
      genres: ["Horror", "Thriller"],
      rating: 8.9,
      matchPercent: 94,
      year: 2026,
      duration: "1 Season",
      description: "An anthology series exploring urban legends and paranormal phenomena occurring precisely at 3:33 AM.",
      backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      cast: ["Vera Farmiga", "Patrick Wilson"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    },
    {
      id: "m16",
      title: "Galactic Frontiers",
      type: "tv",
      genres: ["Sci-Fi", "Action"],
      rating: 9.5,
      matchPercent: 99,
      year: 2026,
      duration: "5 Seasons",
      description: "The epic saga of space explorers forging trade networks across hostile alien planetary systems while escaping a tyrannical empire.",
      backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
      poster: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: ["Capt. James Vance", "Lt. Uhura", "Dr. Spock"],
      isOriginal: true,
      isTrending: true,
      isPopular: true
    }
  ];

  /* ------------------------------------------------------------------------
     2. Application State
     ------------------------------------------------------------------------ */
  let activeCategory = 'all'; // 'all', 'movie', 'tv', 'originals', 'mylist'
  let activeGenre = 'all';
  let searchQuery = '';
  let heroIndex = 0;
  let heroTimer = null;
  let myList = JSON.parse(localStorage.getItem('cinestream_mylist')) || ['m1', 'm3', 'm6'];

  // Top Hero Movies (Originals & High Rated)
  const heroMovies = movies.filter(m => m.rating >= 9.0).slice(0, 5);

  /* ------------------------------------------------------------------------
     3. DOM Element References
     ------------------------------------------------------------------------ */
  const pageLoader = document.getElementById('page-loader');
  const siteHeader = document.getElementById('site-header');
  const logoBtn = document.getElementById('logo-btn');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const navListCount = document.getElementById('nav-list-count');
  
  // Search
  const searchBox = document.getElementById('search-box');
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchInput = document.getElementById('search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchView = document.getElementById('search-view');
  const searchTitle = document.getElementById('search-title');
  const resultsCount = document.getElementById('results-count');
  const searchMoviesGrid = document.getElementById('search-movies-grid');
  const noResults = document.getElementById('no-results');
  const resetSearchBtn = document.getElementById('reset-search-btn');

  // User Profile
  const userProfileWrapper = document.getElementById('user-profile');

  // Mobile Drawer
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerOverlay = document.getElementById('mobile-drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');

  // Hero Elements
  const heroBanner = document.getElementById('hero-banner');
  const heroBackdrop = document.getElementById('hero-backdrop');
  const heroTag = document.getElementById('hero-tag');
  const heroTitle = document.getElementById('hero-title');
  const heroRating = document.getElementById('hero-rating');
  const heroMatch = document.getElementById('hero-match');
  const heroYear = document.getElementById('hero-year');
  const heroDuration = document.getElementById('hero-duration');
  const heroGenres = document.getElementById('hero-genres');
  const heroDescription = document.getElementById('hero-description');
  const heroPlayBtn = document.getElementById('hero-play-btn');
  const heroInfoBtn = document.getElementById('hero-info-btn');
  const heroListBtn = document.getElementById('hero-list-btn');
  const heroIndicators = document.getElementById('hero-indicators');

  // Genre Bar
  const genreChips = document.querySelectorAll('.genre-chip');
  const rowsContainer = document.getElementById('rows-container');

  // Rows DOM
  const rowTrending = document.getElementById('row-trending');
  const rowOriginals = document.getElementById('row-originals');
  const rowPopular = document.getElementById('row-popular');
  const rowAction = document.getElementById('row-action');
  const rowScifi = document.getElementById('row-scifi');
  const rowComedy = document.getElementById('row-comedy');
  const rowHorror = document.getElementById('row-horror');
  const rowRomance = document.getElementById('row-romance');
  const rowMylist = document.getElementById('row-mylist');
  const mylistEmptyMsg = document.getElementById('mylist-empty');

  // Details Modal
  const movieModalOverlay = document.getElementById('movie-modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalTypeBadge = document.getElementById('modal-type-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalRating = document.getElementById('modal-rating');
  const modalMatch = document.getElementById('modal-match');
  const modalYear = document.getElementById('modal-year');
  const modalDuration = document.getElementById('modal-duration');
  const modalDescription = document.getElementById('modal-description');
  const modalCast = document.getElementById('modal-cast');
  const modalGenres = document.getElementById('modal-genres');
  const modalPlayBtn = document.getElementById('modal-play-btn');
  const modalBookmarkBtn = document.getElementById('modal-bookmark-btn');
  const modalRelatedGrid = document.getElementById('modal-related-grid');

  // Video Player Modal
  const videoPlayerOverlay = document.getElementById('video-player-overlay');
  const playerCloseBtn = document.getElementById('player-close-btn');
  const mainVideoElement = document.getElementById('main-video-element');
  const videoSource = document.getElementById('video-source');
  const playerMovieTitle = document.getElementById('player-movie-title');
  const playerPlayPauseBtn = document.getElementById('player-play-pause-btn');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const playerRewindBtn = document.getElementById('player-rewind-btn');
  const playerForwardBtn = document.getElementById('player-forward-btn');
  const playerMuteBtn = document.getElementById('player-mute-btn');
  const iconVolumeHigh = document.getElementById('icon-volume-high');
  const iconVolumeMuted = document.getElementById('icon-volume-muted');
  const volumeSlider = document.getElementById('volume-slider');
  const timelineContainer = document.getElementById('timeline-container');
  const timelineProgress = document.getElementById('timeline-progress');
  const currentTimeSpan = document.getElementById('current-time');
  const durationTimeSpan = document.getElementById('duration-time');
  const playerFullscreenBtn = document.getElementById('player-fullscreen-btn');

  let activeModalMovieId = null;

  /* ------------------------------------------------------------------------
     4. Page Initialization & Loader
     ------------------------------------------------------------------------ */
  function initPage() {
    updateMyListCount();
    renderHeroIndicators();
    loadHeroSlide(0);
    startHeroTimer();
    renderAllRows();
    setupEventListeners();

    // Hide Page Loader with smooth fade out
    setTimeout(() => {
      if (pageLoader) {
        pageLoader.classList.add('fade-out');
        setTimeout(() => pageLoader.style.display = 'none', 600);
      }
    }, 400);
  }

  /* ------------------------------------------------------------------------
     5. Hero Banner Logic & Auto-Rotation (5 Seconds)
     ------------------------------------------------------------------------ */
  function renderHeroIndicators() {
    heroIndicators.innerHTML = '';
    heroMovies.forEach((m, idx) => {
      const dot = document.createElement('div');
      dot.className = `indicator-dot ${idx === 0 ? 'active' : ''}`;
      dot.title = m.title;
      dot.addEventListener('click', () => {
        heroIndex = idx;
        loadHeroSlide(heroIndex);
        resetHeroTimer();
      });
      heroIndicators.appendChild(dot);
    });
  }

  function loadHeroSlide(index) {
    const movie = heroMovies[index];
    if (!movie) return;

    // Crossfade backdrop effect
    heroBackdrop.classList.add('cross-fade');
    setTimeout(() => {
      heroBackdrop.style.backgroundImage = `url('${movie.backdrop}')`;
      heroBackdrop.classList.remove('cross-fade');
    }, 200);

    heroTag.textContent = movie.isOriginal ? 'CINESTREAM ORIGINAL' : 'TOP 10 TODAY';
    heroTitle.textContent = movie.title;
    heroRating.textContent = `★ ${movie.rating}`;
    heroMatch.textContent = `${movie.matchPercent}% Match`;
    heroYear.textContent = movie.year;
    heroDuration.textContent = movie.duration;
    heroDescription.textContent = movie.description;

    // Genres Tags
    heroGenres.innerHTML = movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join('');

    // Update indicator dots
    const dots = heroIndicators.querySelectorAll('.indicator-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    // Update My List button status
    updateHeroListBtnState(movie.id);

    // Bind Hero Actions
    heroPlayBtn.onclick = () => openVideoPlayer(movie);
    heroInfoBtn.onclick = () => openMovieModal(movie.id);
    heroListBtn.onclick = () => {
      toggleWatchlist(movie.id);
      updateHeroListBtnState(movie.id);
    };
  }

  function updateHeroListBtnState(movieId) {
    const isAdded = myList.includes(movieId);
    const plusIcon = heroListBtn.querySelector('.plus-icon');
    const checkIcon = heroListBtn.querySelector('.check-icon');
    if (isAdded) {
      plusIcon.classList.add('hidden');
      checkIcon.classList.remove('hidden');
      heroListBtn.style.background = 'var(--primary-red)';
    } else {
      plusIcon.classList.remove('hidden');
      checkIcon.classList.add('hidden');
      heroListBtn.style.background = 'rgba(255, 255, 255, 0.12)';
    }
  }

  function startHeroTimer() {
    stopHeroTimer();
    heroTimer = setInterval(() => {
      heroIndex = (heroIndex + 1) % heroMovies.length;
      loadHeroSlide(heroIndex);
    }, 5000); // 5 Seconds auto-change
  }

  function stopHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
  }

  function resetHeroTimer() {
    stopHeroTimer();
    startHeroTimer();
  }

  // Pause on Hero Banner Hover
  heroBanner.addEventListener('mouseenter', stopHeroTimer);
  heroBanner.addEventListener('mouseleave', startHeroTimer);

  /* ------------------------------------------------------------------------
     6. Rendering Movie Rows & Cards
     ------------------------------------------------------------------------ */
  function createMovieCardHTML(movie, isTall = false) {
    const isBookmarked = myList.includes(movie.id);
    const imageSrc = isTall ? movie.poster : movie.backdrop;

    return `
      <div class="movie-card" data-id="${movie.id}">
        <div class="poster-wrapper">
          <img src="${imageSrc}" alt="${movie.title}" class="card-poster" loading="lazy">
          <div class="card-overlay">
            <div class="card-play-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <h4 class="card-title">${movie.title}</h4>
            <div class="card-meta">
              <span class="card-rating">★ ${movie.rating}</span>
              <span class="card-year">${movie.year}</span>
            </div>
            <div class="card-actions-row">
              <span class="card-genres-str">${movie.genres.slice(0, 2).join(' • ')}</span>
              <button class="bookmark-quick-btn" title="Watchlist Toggle" onclick="event.stopPropagation(); window.appToggleList('${movie.id}')">
                ${isBookmarked ? '✓' : '+'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Global helper bound for inline onclick
  window.appToggleList = function(id) {
    toggleWatchlist(id);
  };

  function renderAllRows() {
    // Trending Row
    const trendingList = movies.filter(m => m.isTrending);
    rowTrending.innerHTML = trendingList.map(m => createMovieCardHTML(m)).join('');

    // Originals Row (Tall cards)
    const originalsList = movies.filter(m => m.isOriginal);
    rowOriginals.innerHTML = originalsList.map(m => createMovieCardHTML(m, true)).join('');

    // Popular Row
    const popularList = movies.filter(m => m.isPopular);
    rowPopular.innerHTML = popularList.map(m => createMovieCardHTML(m)).join('');

    // Genre specific rows
    rowAction.innerHTML = movies.filter(m => m.genres.includes('Action')).map(m => createMovieCardHTML(m)).join('');
    rowScifi.innerHTML = movies.filter(m => m.genres.includes('Sci-Fi')).map(m => createMovieCardHTML(m)).join('');
    rowComedy.innerHTML = movies.filter(m => m.genres.includes('Comedy')).map(m => createMovieCardHTML(m)).join('');
    rowHorror.innerHTML = movies.filter(m => m.genres.includes('Horror')).map(m => createMovieCardHTML(m)).join('');
    rowRomance.innerHTML = movies.filter(m => m.genres.includes('Romance')).map(m => createMovieCardHTML(m)).join('');

    // Watchlist Row
    renderWatchlistRow();

    // Attach card click handlers
    document.querySelectorAll('.movie-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        if (id) openMovieModal(id);
      });
    });
  }

  function renderWatchlistRow() {
    const listMovies = movies.filter(m => myList.includes(m.id));
    if (listMovies.length === 0) {
      rowMylist.innerHTML = '';
      mylistEmptyMsg.classList.remove('hidden');
    } else {
      mylistEmptyMsg.classList.add('hidden');
      rowMylist.innerHTML = listMovies.map(m => createMovieCardHTML(m)).join('');
      rowMylist.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => {
          openMovieModal(card.getAttribute('data-id'));
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Watchlist (My List) Management
     ------------------------------------------------------------------------ */
  function toggleWatchlist(movieId) {
    const index = myList.indexOf(movieId);
    const movie = movies.find(m => m.id === movieId);
    const title = movie ? movie.title : 'Movie';

    if (index > -1) {
      myList.splice(index, 1);
      showToast(`Removed "${title}" from My List`);
    } else {
      myList.push(movieId);
      showToast(`Added "${title}" to My List`);
    }

    localStorage.setItem('cinestream_mylist', JSON.stringify(myList));
    updateMyListCount();
    renderAllRows();

    // If modal is open for this movie, update modal bookmark button
    if (activeModalMovieId === movieId) {
      updateModalBookmarkBtnState(movieId);
    }

    // Update Hero list button if matches current hero
    if (heroMovies[heroIndex].id === movieId) {
      updateHeroListBtnState(movieId);
    }
  }

  function updateMyListCount() {
    if (navListCount) navListCount.textContent = myList.length;
  }

  /* ------------------------------------------------------------------------
     8. Horizontal Scroll Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    const row = wrapper.querySelector('.movies-row');
    const leftBtn = wrapper.querySelector('.left-btn');
    const rightBtn = wrapper.querySelector('.right-btn');

    if (!row || !leftBtn || !rightBtn) return;

    leftBtn.addEventListener('click', () => {
      row.scrollBy({ left: -row.clientWidth * 0.75, behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
      row.scrollBy({ left: row.clientWidth * 0.75, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------------
     9. Live Real-Time Search & Grid Filtering
     ------------------------------------------------------------------------ */
  searchToggleBtn.addEventListener('click', () => {
    searchBox.classList.toggle('expanded');
    if (searchBox.classList.contains('expanded')) {
      searchInput.focus();
    }
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    searchBox.classList.toggle('has-text', searchQuery.length > 0);

    if (searchQuery.length > 0) {
      performSearch(searchQuery);
    } else {
      closeSearchView();
    }
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchBox.classList.remove('has-text');
    closeSearchView();
  });

  if (resetSearchBtn) {
    resetSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchBox.classList.remove('has-text');
      closeSearchView();
    });
  }

  function performSearch(query) {
    searchView.classList.remove('hidden');
    rowsContainer.classList.add('hidden');
    searchTitle.textContent = `Search Results for "${query}"`;

    const filtered = movies.filter(m => {
      const matchTitle = m.title.toLowerCase().includes(query);
      const matchDesc = m.description.toLowerCase().includes(query);
      const matchGenre = m.genres.some(g => g.toLowerCase().includes(query));
      const matchCast = m.cast.some(c => c.toLowerCase().includes(query));
      return matchTitle || matchDesc || matchGenre || matchCast;
    });

    resultsCount.textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'} found`;

    if (filtered.length === 0) {
      searchMoviesGrid.innerHTML = '';
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
      searchMoviesGrid.innerHTML = filtered.map(m => createMovieCardHTML(m)).join('');
      searchMoviesGrid.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => openMovieModal(card.getAttribute('data-id')));
      });
    }
  }

  function closeSearchView() {
    searchView.classList.add('hidden');
    rowsContainer.classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     10. Category Navbar & Genre Chips Filtering
     ------------------------------------------------------------------------ */
  // Nav Links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.getAttribute('data-category');

      navLinks.forEach(l => l.classList.remove('active'));
      document.querySelectorAll(`[data-category="${category}"]`).forEach(l => l.classList.add('active'));

      // Close mobile drawer if open
      closeMobileDrawer();

      if (category === 'all') {
        closeSearchView();
        showAllSections();
      } else if (category === 'movie') {
        filterCategoryType('movie', 'Movies');
      } else if (category === 'tv') {
        filterCategoryType('tv', 'TV Shows');
      } else if (category === 'originals') {
        filterCategoryType('originals', 'CineStream Originals');
      } else if (category === 'mylist') {
        filterCategoryType('mylist', 'My Watchlist');
      }
    });
  });

  function showAllSections() {
    document.querySelectorAll('.movie-row-section').forEach(sec => sec.classList.remove('hidden'));
  }

  function filterCategoryType(typeKey, titleName) {
    searchView.classList.remove('hidden');
    rowsContainer.classList.add('hidden');
    searchTitle.textContent = titleName;

    let filtered = [];
    if (typeKey === 'movie') filtered = movies.filter(m => m.type === 'movie');
    else if (typeKey === 'tv') filtered = movies.filter(m => m.type === 'tv');
    else if (typeKey === 'originals') filtered = movies.filter(m => m.isOriginal);
    else if (typeKey === 'mylist') filtered = movies.filter(m => myList.includes(m.id));

    resultsCount.textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      searchMoviesGrid.innerHTML = '';
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
      searchMoviesGrid.innerHTML = filtered.map(m => createMovieCardHTML(m)).join('');
      searchMoviesGrid.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => openMovieModal(card.getAttribute('data-id')));
      });
    }
  }

  // Genre Chips
  genreChips.forEach(chip => {
    chip.addEventListener('click', () => {
      genreChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const genre = chip.getAttribute('data-genre');
      if (genre === 'all') {
        closeSearchView();
        showAllSections();
      } else {
        filterCategoryByGenre(genre);
      }
    });
  });

  function filterCategoryByGenre(genreName) {
    searchView.classList.remove('hidden');
    rowsContainer.classList.add('hidden');
    searchTitle.textContent = `${genreName} Titles`;

    const filtered = movies.filter(m => m.genres.includes(genreName));
    resultsCount.textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      searchMoviesGrid.innerHTML = '';
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
      searchMoviesGrid.innerHTML = filtered.map(m => createMovieCardHTML(m)).join('');
      searchMoviesGrid.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => openMovieModal(card.getAttribute('data-id')));
      });
    }
  }

  // "See All" buttons on row headers
  document.querySelectorAll('.row-see-all').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetGenre = btn.getAttribute('data-target-genre');
      if (targetGenre === 'Trending') filterCategoryType('all', 'Trending Now');
      else if (targetGenre === 'Originals') filterCategoryType('originals', 'CineStream Originals');
      else if (targetGenre === 'Popular') filterCategoryType('all', 'Popular Pick Recommendations');
      else filterCategoryByGenre(targetGenre);
    });
  });

  /* ------------------------------------------------------------------------
     11. Movie Details Modal
     ------------------------------------------------------------------------ */
  function openMovieModal(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;

    activeModalMovieId = movieId;
    modalBackdrop.src = movie.backdrop;
    modalTypeBadge.textContent = movie.isOriginal ? 'CINESTREAM ORIGINAL' : movie.type.toUpperCase();
    modalTitle.textContent = movie.title;
    modalRating.textContent = `★ ${movie.rating}`;
    modalMatch.textContent = `${movie.matchPercent}% Match`;
    modalYear.textContent = movie.year;
    modalDuration.textContent = movie.duration;
    modalDescription.textContent = movie.description;
    modalCast.textContent = movie.cast.join(', ');
    modalGenres.textContent = movie.genres.join(', ');

    updateModalBookmarkBtnState(movieId);

    // Modal Play Button
    modalPlayBtn.onclick = () => {
      closeMovieModal();
      openVideoPlayer(movie);
    };

    // Modal Bookmark Button
    modalBookmarkBtn.onclick = () => {
      toggleWatchlist(movieId);
      updateModalBookmarkBtnState(movieId);
    };

    // Render "More Like This" Grid inside Modal
    const related = movies.filter(m => m.id !== movieId && m.genres.some(g => movie.genres.includes(g))).slice(0, 4);
    modalRelatedGrid.innerHTML = related.map(m => createMovieCardHTML(m)).join('');
    modalRelatedGrid.querySelectorAll('.movie-card').forEach(card => {
      card.addEventListener('click', () => openMovieModal(card.getAttribute('data-id')));
    });

    movieModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateModalBookmarkBtnState(movieId) {
    const isBookmarked = myList.includes(movieId);
    const btnText = modalBookmarkBtn.querySelector('.btn-text');
    if (isBookmarked) {
      btnText.textContent = 'In Watchlist';
      modalBookmarkBtn.style.background = 'var(--primary-red)';
    } else {
      btnText.textContent = 'Add to My List';
      modalBookmarkBtn.style.background = 'rgba(255, 255, 255, 0.15)';
    }
  }

  function closeMovieModal() {
    movieModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    activeModalMovieId = null;
  }

  modalCloseBtn.addEventListener('click', closeMovieModal);
  movieModalOverlay.addEventListener('click', (e) => {
    if (e.target === movieModalOverlay) closeMovieModal();
  });

  /* ------------------------------------------------------------------------
     12. Video Trailer Player Modal & Custom Controls
     ------------------------------------------------------------------------ */
  function openVideoPlayer(movie) {
    playerMovieTitle.textContent = movie.title;
    videoSource.src = movie.trailerUrl;
    mainVideoElement.load();
    videoPlayerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    mainVideoElement.play().then(() => {
      updatePlayPauseUI(true);
    }).catch(err => {
      console.log('Autoplay prevented:', err);
      updatePlayPauseUI(false);
    });
  }

  function closeVideoPlayer() {
    mainVideoElement.pause();
    videoPlayerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  playerCloseBtn.addEventListener('click', closeVideoPlayer);

  function updatePlayPauseUI(isPlaying) {
    if (isPlaying) {
      iconPlay.classList.add('hidden');
      iconPause.classList.remove('hidden');
    } else {
      iconPlay.classList.remove('hidden');
      iconPause.classList.add('hidden');
    }
  }

  playerPlayPauseBtn.addEventListener('click', () => {
    if (mainVideoElement.paused) {
      mainVideoElement.play();
      updatePlayPauseUI(true);
    } else {
      mainVideoElement.pause();
      updatePlayPauseUI(false);
    }
  });

  playerRewindBtn.addEventListener('click', () => {
    mainVideoElement.currentTime = Math.max(0, mainVideoElement.currentTime - 10);
  });

  playerForwardBtn.addEventListener('click', () => {
    mainVideoElement.currentTime = Math.min(mainVideoElement.duration, mainVideoElement.currentTime + 10);
  });

  // Volume Slider
  volumeSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    mainVideoElement.volume = val;
    mainVideoElement.muted = (val === 0);
    updateVolumeUI(val === 0);
  });

  playerMuteBtn.addEventListener('click', () => {
    mainVideoElement.muted = !mainVideoElement.muted;
    updateVolumeUI(mainVideoElement.muted);
    if (!mainVideoElement.muted && mainVideoElement.volume === 0) {
      mainVideoElement.volume = 0.5;
      volumeSlider.value = 0.5;
    }
  });

  function updateVolumeUI(isMuted) {
    if (isMuted) {
      iconVolumeHigh.classList.add('hidden');
      iconVolumeMuted.classList.remove('hidden');
    } else {
      iconVolumeHigh.classList.remove('hidden');
      iconVolumeMuted.classList.add('hidden');
    }
  }

  // Time & Timeline Updates
  mainVideoElement.addEventListener('timeupdate', () => {
    if (!mainVideoElement.duration) return;
    const pct = (mainVideoElement.currentTime / mainVideoElement.duration) * 100;
    timelineProgress.style.width = `${pct}%`;
    currentTimeSpan.textContent = formatTime(mainVideoElement.currentTime);
    durationTimeSpan.textContent = formatTime(mainVideoElement.duration);
  });

  timelineContainer.addEventListener('click', (e) => {
    const rect = timelineContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    mainVideoElement.currentTime = pos * mainVideoElement.duration;
  });

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // Fullscreen
  playerFullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      videoPlayerOverlay.requestFullscreen().catch(err => console.log(err));
    } else {
      document.exitFullscreen().catch(err => console.log(err));
    }
  });

  /* ------------------------------------------------------------------------
     13. Header & Mobile Navigation Event Listeners
     ------------------------------------------------------------------------ */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });

  // User Profile Dropdown Toggle
  userProfileWrapper.addEventListener('click', (e) => {
    e.stopPropagation();
    userProfileWrapper.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    userProfileWrapper.classList.remove('active');
  });

  // Logo Button Click
  logoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeSearchView();
    showAllSections();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Hamburger Drawer
  hamburgerBtn.addEventListener('click', openMobileDrawer);
  drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  mobileDrawerOverlay.addEventListener('click', closeMobileDrawer);

  function openMobileDrawer() {
    mobileDrawer.classList.add('open');
    mobileDrawerOverlay.classList.add('active');
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    mobileDrawerOverlay.classList.remove('active');
  }

  // Global Keydown (Escape to close modals/search)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (videoPlayerOverlay.classList.contains('active')) closeVideoPlayer();
      else if (movieModalOverlay.classList.contains('active')) closeMovieModal();
      else if (searchBox.classList.contains('expanded')) {
        searchInput.value = '';
        searchBox.classList.remove('expanded', 'has-text');
        closeSearchView();
      }
    }
  });

  /* ------------------------------------------------------------------------
     14. Toast Notification Utility
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3000);
  }

  function setupEventListeners() {
    // Supplementary event listeners if needed
  }

  // Kick off application
  initPage();

});

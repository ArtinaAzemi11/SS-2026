/* ==========================================================================
   CINEVAULT - Enhanced Movie Database JavaScript
   Created with 10 Senior Devs & UI/UX Designers
   ========================================================================== */

(function() {
    'use strict';

    // =======================================================================
    // Movie Data
    // =======================================================================
    const moviesData = [
        {
            id: 1,
            title: "The Godfather",
            year: 1972,
            rating: 9.2,
            genres: ["Crime", "Drama"],
            director: "Francis Ford Coppola",
            duration: "2h 55m",
            plot: "The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant son. A sweeping saga of crime, family, and power that defined a genre.",
            cast: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall"],
            poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/UaVTIH8mujA"
        },
        {
            id: 2,
            title: "Inception",
            year: 2010,
            rating: 8.8,
            genres: ["Sci-Fi", "Action"],
            director: "Christopher Nolan",
            duration: "2h 28m",
            plot: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. A mind-bending journey through layered dreams.",
            cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
            poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
        },
        {
            id: 3,
            title: "Pulp Fiction",
            year: 1994,
            rating: 8.9,
            genres: ["Crime", "Drama"],
            director: "Quentin Tarantino",
            duration: "2h 34m",
            plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. A masterpiece of nonlinear storytelling.",
            cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"],
            poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY"
        },
        {
            id: 4,
            title: "The Dark Knight",
            year: 2008,
            rating: 9.0,
            genres: ["Action", "Drama"],
            director: "Christopher Nolan",
            duration: "2h 32m",
            plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
            cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
            poster: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
        },
        {
            id: 5,
            title: "Fight Club",
            year: 1999,
            rating: 8.8,
            genres: ["Drama", "Thriller"],
            director: "David Fincher",
            duration: "2h 19m",
            plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more. A shocking exploration of masculinity and identity.",
            cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter", "Meat Loaf"],
            poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/SUXWAEX2jlg"
        },
        {
            id: 6,
            title: "The Matrix",
            year: 1999,
            rating: 8.7,
            genres: ["Sci-Fi", "Action"],
            director: "The Wachowskis",
            duration: "2h 16m",
            plot: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers. A groundbreaking vision of simulated reality.",
            cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
            poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/vKQi3bBA1y8"
        },
        {
            id: 7,
            title: "Interstellar",
            year: 2014,
            rating: 8.6,
            genres: ["Sci-Fi", "Drama"],
            director: "Christopher Nolan",
            duration: "2h 49m",
            plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. An epic journey across time and space that explores love, sacrifice, and the nature of reality.",
            cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
            poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
        },
        {
            id: 8,
            title: "Parasite",
            year: 2019,
            rating: 8.5,
            genres: ["Thriller", "Drama"],
            director: "Bong Joon-ho",
            duration: "2h 12m",
            plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan. A masterfully crafted tale of deception and social commentary.",
            cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
            poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/5xH0HfJHsaY"
        },
        {
            id: 9,
            title: "The Shawshank Redemption",
            year: 1994,
            rating: 9.3,
            genres: ["Drama", "Crime"],
            director: "Frank Darabont",
            duration: "2h 22m",
            plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. A powerful story of hope, friendship, and perseverance.",
            cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
            poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
        },
        {
            id: 10,
            title: "Forrest Gump",
            year: 1994,
            rating: 8.8,
            genres: ["Drama", "Romance"],
            director: "Robert Zemeckis",
            duration: "2h 22m",
            plot: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
            cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
            poster: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/bLvqoHBptjg"
        },
        {
            id: 11,
            title: "The Silence of the Lambs",
            year: 1991,
            rating: 8.6,
            genres: ["Thriller", "Crime"],
            director: "Jonathan Demme",
            duration: "1h 58m",
            plot: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer. A psychological thriller that redefined the genre.",
            cast: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn", "Ted Levine"],
            poster: "https://images.unsplash.com/photo-1559583109-3e7968136c99?w=600&h=900&fit=crop",
            trailer: "https://www.youtube.com/embed/W6Mm8sZG3y0"
        },
        {
            id: 12,
            title: "Schindler's List",
            year: 1993,
            rating: 9.0,
            genres: ["Drama", "History"],
            director: "Steven Spielberg",
            duration: "3h 15m",
            plot: "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory. A profound testament to the power of compassion.",
            cast: ["Liam Neeson", "Ben Kingsley", "Ralph Fiennes", "Caroline Goodall"],
            poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=900&fit=crop&sat=-100",
            trailer: "https://www.youtube.com/embed/gG22XNhtnoY"
        }
    ];

    // =======================================================================
    // DOM Elements
    // =======================================================================
    const elements = {
        // Header
        header: document.getElementById('header'),
        navToggle: document.querySelector('.nav-toggle'),
        navMenu: document.querySelector('.nav-menu'),
        navLinks: document.querySelectorAll('.nav-link'),

        // Movies
        moviesGrid: document.getElementById('movies-grid'),
        movieSearch: document.getElementById('movie-search'),
        searchClear: document.querySelector('.search-clear'),
        filterBtns: document.querySelectorAll('.filter-btn'),
        emptyState: document.getElementById('empty-state'),

        // Modal
        modal: document.getElementById('movie-modal'),
        modalBackdrop: document.querySelector('.modal-backdrop'),
        modalClose: document.querySelector('.modal-close'),
        modalPosterImg: document.getElementById('modal-poster-img'),
        modalRatingValue: document.getElementById('modal-rating-value'),
        modalTitle: document.getElementById('modal-title'),
        modalYear: document.getElementById('modal-year'),
        modalDuration: document.getElementById('modal-duration'),
        modalDirector: document.getElementById('modal-director'),
        modalGenres: document.getElementById('modal-genres'),
        modalPlotText: document.getElementById('modal-plot-text'),
        modalCastList: document.getElementById('modal-cast-list'),
        modalTrailerBtn: document.getElementById('modal-trailer-btn'),

        // Stats
        statNumbers: document.querySelectorAll('.hero-stat-number'),

        // Particles
        particlesCanvas: document.getElementById('particles-canvas'),

        // Cursor
        cursor: document.querySelector('.custom-cursor'),
        cursorFollower: document.querySelector('.custom-cursor-follower')
    };

    // =======================================================================
    // State
    // =======================================================================
    let state = {
        currentFilter: 'all',
        searchQuery: '',
        filteredMovies: [...moviesData],
        statsAnimated: false
    };

    // =======================================================================
    // Initialization
    // =======================================================================
    function init() {
        renderMovies();
        initEventListeners();
        initScrollEffects();
        initParticles();
        initCursor();
        initAOS();
    }

    // =======================================================================
    // Render Movies
    // =======================================================================
    function renderMovies() {
        const movies = state.filteredMovies;

        if (movies.length === 0) {
            elements.moviesGrid.innerHTML = '';
            elements.emptyState.style.display = 'block';
            return;
        }

        elements.emptyState.style.display = 'none';
        elements.moviesGrid.innerHTML = movies.map((movie, index) => createMovieCard(movie, index)).join('');
        attachCardEventListeners();
    }

    function createMovieCard(movie, index) {
        const genresHTML = movie.genres.map(genre => `<span class="movie-card-genre">${genre}</span>`).join('');

        return `
            <article class="movie-card" data-id="${movie.id}" style="animation-delay: ${index * 0.1}s" role="listitem" tabindex="0">
                <div class="movie-card-image">
                    <img src="${movie.poster}" alt="${movie.title} movie poster" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=900&fit=crop'">
                </div>
                <div class="movie-card-content">
                    <h3 class="movie-card-title">${movie.title}</h3>
                    <div class="movie-card-meta">
                        <span class="movie-card-year">${movie.year}</span>
                        <span class="movie-card-rating">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                            </svg>
                            ${movie.rating}
                        </span>
                    </div>
                    <div class="movie-card-genres">
                        ${genresHTML}
                    </div>
                </div>
                <button class="movie-card-btn" aria-label="View details for ${movie.title}">View Details</button>
            </article>
        `;
    }

    function attachCardEventListeners() {
        const cards = document.querySelectorAll('.movie-card');

        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('movie-card-btn')) {
                    const movieId = parseInt(card.dataset.id);
                    openModal(movieId);
                }
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const movieId = parseInt(card.dataset.id);
                    openModal(movieId);
                }
            });

            const btn = card.querySelector('.movie-card-btn');
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const movieId = parseInt(card.dataset.id);
                    openModal(movieId);
                });
            }
        });
    }

    // =======================================================================
    // Modal System
    // =======================================================================
    function openModal(movieId) {
        const movie = moviesData.find(m => m.id === movieId);
        if (!movie) return;

        // Populate modal
        elements.modalPosterImg.src = movie.poster;
        elements.modalPosterImg.alt = `${movie.title} poster`;
        elements.modalRatingValue.textContent = movie.rating;
        elements.modalTitle.textContent = movie.title;
        elements.modalYear.textContent = movie.year;
        elements.modalDuration.textContent = movie.duration;
        elements.modalDirector.textContent = movie.director;
        elements.modalPlotText.textContent = movie.plot;

        // Genres
        elements.modalGenres.innerHTML = movie.genres.map(genre =>
            `<span class="modal-genre-tag">${genre}</span>`
        ).join('');

        // Cast
        elements.modalCastList.innerHTML = movie.cast.map(actor =>
            `<li>${actor}</li>`
        ).join('');

        // Show modal
        elements.modal.classList.add('active');
        elements.modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Focus trap
        elements.modalClose.focus();
    }

    function closeModal() {
        elements.modal.classList.remove('active');
        elements.modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // =======================================================================
    // Search & Filter
    // =======================================================================
    function filterMovies() {
        let filtered = [...moviesData];

        // Apply search
        if (state.searchQuery) {
            const query = state.searchQuery.toLowerCase();
            filtered = filtered.filter(movie =>
                movie.title.toLowerCase().includes(query) ||
                movie.director.toLowerCase().includes(query) ||
                movie.genres.some(g => g.toLowerCase().includes(query))
            );
        }

        // Apply genre filter
        if (state.currentFilter !== 'all') {
            const filterLower = state.currentFilter.toLowerCase();
            filtered = filtered.filter(movie =>
                movie.genres.some(g => g.toLowerCase().includes(filterLower))
            );
        }

        state.filteredMovies = filtered;
        renderMovies();
    }

    function handleSearch(e) {
        state.searchQuery = e.target.value;
        elements.searchClear.style.display = state.searchQuery ? 'flex' : 'none';
        filterMovies();
    }

    function handleFilter(e) {
        const filter = e.target.dataset.filter;
        if (!filter) return;

        // Update active state
        elements.filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        state.currentFilter = filter;
        filterMovies();
    }

    function clearSearch() {
        elements.movieSearch.value = '';
        state.searchQuery = '';
        elements.searchClear.style.display = 'none';
        filterMovies();
        elements.movieSearch.focus();
    }

    // =======================================================================
    // Event Listeners
    // =======================================================================
    function initEventListeners() {
        // Mobile navigation
        elements.navToggle?.addEventListener('click', () => {
            elements.navToggle.classList.toggle('active');
            elements.navMenu.classList.toggle('active');
            elements.navToggle.setAttribute('aria-expanded',
                elements.navToggle.classList.contains('active')
            );
        });

        // Close mobile menu on link click
        elements.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                elements.navToggle.classList.remove('active');
                elements.navMenu.classList.remove('active');
            });
        });

        // Search
        elements.movieSearch?.addEventListener('input', handleSearch);
        elements.searchClear?.addEventListener('click', clearSearch);

        // Filter
        elements.filterBtns.forEach(btn => {
            btn.addEventListener('click', handleFilter);
        });

        // Modal
        elements.modalClose?.addEventListener('click', closeModal);
        elements.modalBackdrop?.addEventListener('click', closeModal);

        // Close modal on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.modal.classList.contains('active')) {
                closeModal();
            }
        });

        // Scroll to section
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    // =======================================================================
    // Scroll Effects
    // =======================================================================
    function initScrollEffects() {
        let ticking = false;

        function onScroll() {
            // Header scroll effect
            if (window.scrollY > 50) {
                elements.header?.classList.add('scrolled');
            } else {
                elements.header?.classList.remove('scrolled');
            }

            // Stats counter animation
            if (!state.statsAnimated && isElementInViewport(document.querySelector('.hero-stats'))) {
                animateStats();
            }

            // AOS
            updateAOS();

            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(onScroll);
                ticking = true;
            }
        }, { passive: true });

        // Initial check
        onScroll();
    }

    function isElementInViewport(el) {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    }

    function animateStats() {
        state.statsAnimated = true;
        const stats = document.querySelectorAll('.hero-stat-number');

        stats.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    // =======================================================================
    // AOS (Animate On Scroll)
    // =======================================================================
    function initAOS() {
        updateAOS();
    }

    function updateAOS() {
        const elements = document.querySelectorAll('[data-aos]');
        elements.forEach(el => {
            if (isElementInViewport(el)) {
                el.classList.add('aos-visible');
            }
        });
    }

    // =======================================================================
    // Particles Background
    // =======================================================================
    function initParticles() {
        const canvas = elements.particlesCanvas;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticles() {
            particles = [];
            const count = Math.floor((canvas.width * canvas.height) / 15000);

            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 2 + 0.5,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw particles
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(229, 9, 20, ${p.opacity})`;
                ctx.fill();

                // Update position
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
            });

            // Draw connections
            particles.forEach((p1, i) => {
                particles.slice(i + 1).forEach(p2 => {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(229, 9, 20, ${0.1 * (1 - dist / 150)})`;
                        ctx.stroke();
                    }
                });
            });

            animationId = requestAnimationFrame(drawParticles);
        }

        resize();
        createParticles();
        drawParticles();

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });

        // Pause on blur
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                drawParticles();
            }
        });
    }

    // =======================================================================
    // Custom Cursor
    // =======================================================================
    function initCursor() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            // Smooth cursor movement
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;

            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            if (elements.cursor) {
                elements.cursor.style.transform = `translate(${cursorX - 6}px, ${cursorY - 6}px)`;
                elements.cursor.style.opacity = '1';
            }

            if (elements.cursorFollower) {
                elements.cursorFollower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
                elements.cursorFollower.style.opacity = '1';
            }

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Hover effects
        const interactiveElements = document.querySelectorAll('a, button, .movie-card, input');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                elements.cursorFollower?.style.setProperty('transform', `translate(${followerX - 30}px, ${followerY - 30}px) scale(1.5)`);
            });
            el.addEventListener('mouseleave', () => {
                elements.cursorFollower?.style.setProperty('transform', `translate(${followerX - 20}px, ${followerY - 20}px) scale(1)`);
            });
        });
    }

    // =======================================================================
    // Performance Monitoring
    // =======================================================================
    if (window.PerformanceObserver) {
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach(entry => {
                if (entry.entryType === 'largest-contentful-paint') {
                    console.log('LCP:', entry.startTime);
                }
            });
        });
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }

    // =======================================================================
    // Initialize
    // =======================================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        curveBlack: '#0A0A0A',
                        curveYellow: '#FFD600',
                        curveYellowHover: '#E6C200',
                        curveSurface: '#F4F5F6',
                        curveBorder: '#E5E7EB'
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif']
                    }
                }
            }
        }

const validRoutes = ['home', 'ebike', 'cities', 'impact', 'about', 'blog'];
        const whatsappNumber = '919906655665';
        let currentRoute = 'home';

        function updateHeaderAppearance() {
            const header = document.getElementById('site-header');
            const isOverHero = currentRoute === 'home' && window.scrollY < 60;
            header.classList.toggle('hero-transparent', isOverHero);
            header.classList.toggle('solid-light', !isOverHero);
        }

        function navigateTo(route) {
            if (!validRoutes.includes(route)) route = 'home';
            currentRoute = route;
            document.querySelectorAll('.spa-view').forEach(v => v.classList.remove('active'));
            document.getElementById(`view-${route}`).classList.add('active');

            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('data-route') === route);
            });

            if (window.location.hash !== `#${route}`) {
                window.location.hash = route;
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            updateHeaderAppearance();
        }

        window.addEventListener('scroll', updateHeaderAppearance, { passive: true });

        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.replace('#', '');
            if (validRoutes.includes(hash)) navigateTo(hash);
        });

        // E-Bike Model Data (3 Uploaded Bikes)
        const ebikeModels = {
            'lit-yellow': {
                tabId: 'mtab-lit-yellow',
                img: 'ecobike-lit-yellow.png',
                alt: 'EcoBike Lit with yellow and blue accents',
                badge: 'City & Campus Commuter',
                name: 'EcoBike Lit (Yellow/Black)',
                desc: 'Nimble city and campus commuter engineered with a 250W BLDC motor, 13Ah battery, dual disc brakes, and front suspension.',
                specs: [
                    ['Motor', '250W BLDC Motor'],
                    ['Battery', '13Ah Lithium-Ion'],
                    ['Range', '65+ km per charge'],
                    ['Safety', 'Dual Disc · Front Susp.']
                ]
            },
            'pro-green': {
                tabId: 'mtab-pro-green',
                img: 'ecobike-pro-green.png',
                alt: 'EcoBike Pro with green accents',
                badge: 'Hill & Performance Model',
                name: 'EcoBike Pro (Green/Black)',
                desc: 'Performance-ready e-bike with a geared drivetrain, 250W BLDC rear hub motor, and Panasonic cells tuned for varied terrain.',
                specs: [
                    ['Drivetrain', 'Geared · Rear Hub'],
                    ['Battery', '13Ah Panasonic Cells'],
                    ['Range', '65+ km per charge'],
                    ['Top Speed', 'Up to 25 km/h']
                ]
            },
            'lit-orange': {
                tabId: 'mtab-lit-orange',
                img: 'ecobike-lit-orange.png',
                alt: 'EcoBike Lit with orange and blue accents',
                badge: 'Everyday Smart Ride',
                name: 'EcoBike Lit (Orange/Blue/Black)',
                desc: 'Smart connected e-bike featuring live GPS & geo-fencing, a swappable battery pack, and easy ₹1.5/min sharing or D2C ownership.',
                specs: [
                    ['Connectivity', 'GPS & Geo-Fenced'],
                    ['Battery', 'Swappable Li-Ion Pack'],
                    ['Rental Rate', '₹1.5 / minute'],
                    ['D2C Price', 'Starting ₹24,999']
                ]
            }
        };

        const blogStories = [
            {
                id: 'shark-tank',
                category: 'Press & Milestones',
                headline: 'From the Shark Tank to cleaner commutes: Curve Electric on a national stage',
                body: 'Co-founders Sheikh Yameen and Zubair Ahmad Bhat started Curve Electric after seeing how congestion and air pollution can reshape everyday life. Their response: a GPS-enabled, geo-fenced shared e-bike network that makes short commutes cleaner and more affordable. On Shark Tank India, the team shared its plan to bring practical electric mobility to cities and university campuses nationwide.',
                quote: 'From a local idea to a national stage—showing clean mobility belongs in every city and campus.',
                cover: 'blog-shark-tank-03.png',
                coverAlt: 'Curve Electric founders on the Shark Tank India set',
                gallery: [
                    { src: 'blog-shark-tank-01.png', alt: 'Curve Electric founders during their Shark Tank India appearance' },
                    { src: 'blog-shark-tank-02.png', alt: 'Curve Electric e-bikes presented on the Shark Tank India stage' },
                    { src: 'blog-shark-tank-04.png', alt: 'Curve Electric e-bikes and branding on the Shark Tank India set' }
                ]
            },
            {
                id: 'forbes-india',
                category: 'Media Feature',
                headline: 'Spotlight on Sustainable Mobility: Behind the Scenes with Forbes India',
                body: 'What started with a simple question about cleaner short trips has grown into a movement recognized across the country. During our feature and shoot with Forbes India, we reflected on the operational lessons and community trust that have shaped Curve Electric—and what it takes to build a climate-first mobility company in India.',
                caption: 'Behind the scenes during the Forbes India shoot celebrating a cleaner mobility journey.',
                cover: 'blog-forbes-02.png',
                coverAlt: 'Forbes India feature on Curve Electric and clean mobility in India',
                gallery: [
                    { src: 'blog-forbes-01.png', alt: 'Curve Electric founders with their e-bikes during the Forbes India shoot' }
                ]
            },
            {
                id: 'bits-pilani',
                category: 'Campus Mobility',
                headline: 'Bringing Zero-Emission Campus Mobility to BITS Pilani',
                body: 'Large university campuses are where short, daily trips happen most—making them the ideal home for electric micromobility. Through our collaboration with BITS Pilani Hyderabad Campus, Curve Electric is building smart, dock-based e-bike solutions designed to help students and faculty move across campus quickly, affordably, and with zero tailpipe emissions.',
                cover: 'blog-bits-06.png',
                coverAlt: 'Curve Electric team presenting at BITS Pilani Hyderabad Campus',
                gallery: [
                    { src: 'blog-bits-01.png', alt: 'Curve Electric team at a BITS Pilani Hyderabad Campus event' },
                    { src: 'blog-bits-02.png', alt: 'Curve Electric founder presenting at BITS Pilani Hyderabad Campus' },
                    { src: 'blog-bits-03.png', alt: 'Curve Electric team meeting with BITS Pilani representatives' },
                    { src: 'blog-bits-04.png', alt: 'Campus mobility panel discussion at BITS Pilani Hyderabad Campus' },
                    { src: 'blog-bits-05.png', alt: 'Participants at a BITS Pilani Hyderabad Campus event' }
                ]
            },
            {
                id: 'lpu',
                category: 'Campus Mobility',
                headline: 'Scaling Smart E-Bike Solutions at LPU',
                body: 'As part of our mission to make campuses greener, Curve Electric partnered with Lovely Professional University (LPU) to bring accessible, tech-enabled e-bikes to one of India’s largest student communities. With GPS tracking, swappable batteries, and effortless rentals, every ride replaces noisy short-haul traffic with clean, active movement.',
                cover: 'blog-lpu-01.png',
                coverAlt: 'Curve Electric team and students at Lovely Professional University',
                gallery: [
                    { src: 'blog-lpu-02.png', alt: 'Curve Electric founder speaking during a campus event' },
                    { src: 'blog-lpu-03.png', alt: 'Participants at a university campus event' },
                    { src: 'blog-lpu-04.png', alt: 'Curve Electric representative speaking at a university event' }
                ]
            },
            {
                id: 'iit-jammu',
                category: 'Ecosystem & Campus',
                headline: 'Connecting with Innovators at IIT Jammu',
                body: 'At IIT Jammu, Curve Electric showcased how locally built, terrain-ready e-bikes can transform both city commutes and closed-campus travel. From discussing battery efficiency and last-mile infrastructure to inspiring young builders, our visit reinforced a shared belief: India’s sustainable future will be engineered right on campus.',
                cover: 'blog-iit-jammu-02.png',
                coverAlt: 'Curve Electric founder speaking with students at an IIT Jammu event',
                gallery: [
                    { src: 'blog-iit-jammu-01.png', alt: 'Students and speakers at an IIT Jammu campus event' },
                    { src: 'blog-iit-jammu-03.png', alt: 'Participants at an IIT Jammu campus event' },
                    { src: 'blog-iit-jammu-04.png', alt: 'Curve Electric team at an IIT Jammu event' }
                ]
            },
            {
                id: 'iit-bhu-hackathon',
                category: 'Innovation & Youth',
                headline: 'Hack, Build, Ride: Curve Electric at the IIT BHU Hackathon',
                body: 'Real change happens when policy, hardware, and software meet young talent. At the IIT BHU Hackathon, we connected with students tackling urban mobility, smart-grid energy, and climate tech—sharing lessons from deploying off-grid e-bike sharing in Srinagar’s unique Himalayan terrain.',
                cover: 'blog-iit-bhu-01.png',
                coverAlt: 'Panel discussion at the IIT BHU Sustainable E-Micromobility Hackathon',
                gallery: [
                    { src: 'blog-iit-bhu-02.png', alt: 'Participants at an IIT BHU campus mobility event' },
                    { src: 'blog-iit-bhu-03.png', alt: 'Students and organizers at the IIT BHU Hackathon' },
                    { src: 'blog-iit-bhu-04.png', alt: 'Hackathon participants at IIT BHU Varanasi' },
                    { src: 'blog-iit-bhu-05.png', alt: 'Teams and winners at the IIT BHU Sustainable E-Micromobility Hackathon' }
                ]
            },
            {
                id: 'tiss-mumbai',
                category: 'Impact & CSR',
                headline: 'Driving Social & Environmental Impact with TISS Mumbai',
                body: 'Sustainability is about more than cutting emissions—it’s about livelihoods, dignity, and community access. Collaborating with TISS Mumbai on CSR-led impact initiatives, we explored how public e-bike sharing creates local jobs for station operators and technicians while cutting carbon footprints across urban and semi-urban communities.',
                cover: 'blog-tiss-01.png',
                coverAlt: 'Curve Electric founder speaking at a TISS Mumbai CSR discussion',
                gallery: [
                    { src: 'blog-tiss-02.png', alt: 'Panel participants at a TISS Mumbai CSR discussion' }
                ]
            },
            {
                id: 'jkedi-jammu',
                category: 'Entrepreneurship & Policy',
                headline: 'Championing Homegrown Startups at JKEDI Jammu',
                body: 'At JKEDI Jammu, the Curve Electric team shared the journey of building a public mobility startup in Jammu & Kashmir—from early trials and infrastructure hurdles to scaling across Srinagar and Ganderbal. Events like these strengthen the regional startup ecosystem and prove that climate-tech ventures from J&K can lead nationally.',
                cover: 'blog-jkedi-03.png',
                coverAlt: 'Curve Electric team receiving a startup grant at a Jammu and Kashmir event',
                gallery: [
                    { src: 'blog-jkedi-01.png', alt: 'Curve Electric demonstrating its e-bikes at a Jammu and Kashmir event' },
                    { src: 'blog-jkedi-02.png', alt: 'Officials and the Curve Electric team viewing the e-bike fleet' }
                ]
            }
        ];

        const blogFilterCategories = {
            press: ['Press & Milestones', 'Media Feature'],
            campus: ['Campus Mobility', 'Ecosystem & Campus', 'Innovation & Youth'],
            impact: ['Impact & CSR', 'Entrepreneurship & Policy']
        };
        let activeBlogFilter = 'all';
        let activeBlogStoryId = blogStories[0].id;

        function renderBlog() {
            const story = blogStories.find(item => item.id === activeBlogStoryId);
            if (!story) return;

            document.getElementById('blog-feature-image').src = story.cover;
            document.getElementById('blog-feature-image').alt = story.coverAlt;
            document.getElementById('blog-feature-category').textContent = story.category;
            document.getElementById('blog-feature-title').textContent = story.headline;
            document.getElementById('blog-feature-body').textContent = story.body;

            const quote = document.getElementById('blog-feature-quote');
            quote.textContent = story.quote ? `“${story.quote}”` : '';
            quote.classList.toggle('hidden', !story.quote);

            const caption = document.getElementById('blog-feature-caption');
            caption.textContent = story.caption || '';
            caption.classList.toggle('hidden', !story.caption);

            const gallerySection = document.getElementById('blog-gallery-section');
            gallerySection.classList.toggle('hidden', story.gallery.length === 0);
            document.getElementById('blog-gallery').innerHTML = story.gallery
                .map(photo => `<img src="${photo.src}" alt="${photo.alt}" class="w-full aspect-[4/3] object-cover rounded-xl bg-curveSurface">`)
                .join('');

            document.querySelectorAll('.blog-filter').forEach(button => {
                const isActive = button.dataset.blogFilter === activeBlogFilter;
                button.classList.toggle('active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            const categories = blogFilterCategories[activeBlogFilter];
            const recentStories = blogStories.filter(item =>
                item.id !== story.id && (!categories || categories.includes(item.category))
            );
            document.getElementById('blog-story-count').textContent = `${recentStories.length} stories`;
            document.getElementById('blog-empty-state').classList.toggle('hidden', recentStories.length > 0);
            document.getElementById('blog-recent-list').innerHTML = recentStories
                .map(item => `
                    <button type="button" data-blog-story="${item.id}" class="w-full flex items-center gap-4 py-4 text-left group">
                        <span class="min-w-0 flex-1">
                            <span class="block text-[10px] font-extrabold uppercase tracking-wider text-gray-400">${item.category}</span>
                            <span class="block text-sm leading-snug mt-1 group-hover:underline">${item.headline}</span>
                        </span>
                        <img src="${item.cover}" alt="" class="w-16 h-16 shrink-0 object-cover rounded-xl bg-curveSurface">
                    </button>
                `)
                .join('');
            document.querySelectorAll('[data-blog-story]').forEach(button => {
                button.addEventListener('click', () => selectBlogStory(button.dataset.blogStory));
            });
        }

        function selectBlogStory(id) {
            if (!blogStories.some(item => item.id === id)) return;
            activeBlogStoryId = id;
            renderBlog();
        }

        function setBlogFilter(filter) {
            if (filter !== 'all' && !blogFilterCategories[filter]) return;
            activeBlogFilter = filter;
            const categories = blogFilterCategories[filter];
            const visibleStories = categories
                ? blogStories.filter(item => categories.includes(item.category))
                : blogStories;
            if (!visibleStories.some(item => item.id === activeBlogStoryId)) {
                activeBlogStoryId = visibleStories[0].id;
            }
            renderBlog();
        }

        function selectEbikeModel(key) {
            const m = ebikeModels[key];
            if (!m) return;
            Object.values(ebikeModels).forEach(item => {
                document.getElementById(item.tabId).classList.remove('active');
            });
            document.getElementById(m.tabId).classList.add('active');

            const img = document.getElementById('spotlight-img');
            img.src = m.img;
            img.alt = m.alt;
            img.onerror = function() {
                this.src = `https://placehold.co/640x480/FFFFFF/0A0A0A?text=${encodeURIComponent(m.name)}`;
            };

            document.getElementById('spotlight-badge').textContent = m.badge;
            document.getElementById('spotlight-name').textContent = m.name;
            document.getElementById('spotlight-desc').textContent = m.desc;

            document.getElementById('spotlight-specs').innerHTML = m.specs
                .map(([label, val]) => `<div class="bg-white rounded-2xl p-4 border border-curveBorder"><div class="text-xs font-bold uppercase text-gray-400">${label}</div><div class="font-bold text-base mt-0.5">${val}</div></div>`)
                .join('');
        }

        // Mobile Menu
        function toggleMobileMenu() {
            const m = document.getElementById('mobile-menu');
            const open = m.classList.contains('hidden');
            m.classList.toggle('hidden', !open);
            document.getElementById('hamburger-icon').classList.toggle('hidden', open);
            document.getElementById('close-icon').classList.toggle('hidden', !open);
        }
        document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);

        // Modals & Fare Calculator
        function openBookingModal() {
            document.getElementById('booking-modal').classList.add('active');
        }
        function openPartnerModal(type) {
            if (type) document.getElementById('inquiry-type').value = type;
            document.getElementById('partner-modal').classList.add('active');
        }
        function closeModal(id) {
            document.getElementById(id).classList.remove('active');
        }
        function closeOnBackdrop(e, id) {
            if (e.target.id === id) closeModal(id);
        }
        function updateFare() {
            const mins = parseInt(document.getElementById('dur-slider').value, 10);
            const fare = mins * 1.5;
            document.getElementById('dur-out').textContent = `${mins} mins`;
            document.getElementById('fare-out').textContent = `₹${Number.isInteger(fare) ? fare : fare.toFixed(1)}`;
        }

        let toastTimer;
        function showToast(msg) {
            const t = document.getElementById('toast-notification');
            document.getElementById('toast-msg').textContent = msg;
            t.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
        }

        function openWhatsApp(message) {
            window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        }

        function confirmBooking() {
            const st = document.getElementById('station-select').value;
            const mins = document.getElementById('dur-slider').value;
            const fare = document.getElementById('fare-out').textContent;
            const bike = document.getElementById('spotlight-name').textContent;
            closeModal('booking-modal');
            openWhatsApp(`Hi Curve Electric, I would like to book a ride.\nE-bike: ${bike}\nStation: ${st}\nDuration: ${mins} minutes\nEstimated fare: ${fare}\nPlease confirm availability.`);
        }
        function submitInquiry() {
            const type = document.getElementById('inquiry-type').value;
            const contact = document.getElementById('inquiry-contact').value.trim() || 'I will share my contact details in WhatsApp';
            const bike = document.getElementById('spotlight-name').textContent;
            closeModal('partner-modal');
            const message = type === 'Buy E-Bike'
                ? `Hi Curve Electric, I would like to place an order request for ${bike} (starting at ₹24,999+).\nMy name/contact: ${contact}\nPlease confirm availability, final price, and delivery details.`
                : `Hi Curve Electric, I have an inquiry about ${type}.\nMy name/contact: ${contact}`;
            openWhatsApp(message);
        }

        function submitNewsletter(event) {
            event.preventDefault();
            const email = document.getElementById('newsletter-email').value.trim();
            const subject = encodeURIComponent('Curve Electric newsletter subscription');
            const body = encodeURIComponent(`Please add ${email} to the Curve Electric newsletter.`);
            window.location.href = `mailto:heaventurewp@gmail.com?subject=${subject}&body=${body}`;
        }

        // Initial hash routing
        window.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.blog-filter').forEach(button => {
                button.addEventListener('click', () => setBlogFilter(button.dataset.blogFilter));
            });
            renderBlog();
            const initial = window.location.hash.replace('#', '');
            if (validRoutes.includes(initial)) {
                navigateTo(initial);
            } else {
                updateHeaderAppearance();
            }
        });

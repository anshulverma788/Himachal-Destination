
        // 1. Initialize Icons
        lucide.createIcons();

        // 2. NAVBAR SCROLL EFFECT LOGIC
        const navbar = document.getElementById('mainNavbar');
        const logoText = document.getElementById('logoText');
        const logoSubTextHighlight = document.getElementById('logoSubTextHighlight');
        const logoSubText = document.getElementById('logoSubText');
        const desktopLinks = document.querySelectorAll('.desktop-nav-link');
        const navBtnDashboard = document.getElementById('navBtnDashboard');
        const navBtnMobile = document.getElementById('navBtnMobile');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                // Scrolled State (White Background)
                navbar.classList.replace('bg-gradient-to-b', 'bg-white/95');
                navbar.classList.replace('from-slate-900/60', 'backdrop-blur-md');
                navbar.classList.replace('to-transparent', 'border-b');
                navbar.classList.replace('border-transparent', 'border-sky-100/50');
                navbar.classList.replace('py-5', 'py-3');
                navbar.classList.replace('lg:py-6', 'lg:py-4');
                navbar.classList.add('shadow-sm');

                logoText.classList.replace('text-white', 'text-sky-700');
                logoSubTextHighlight.classList.replace('text-sky-300', 'text-blue-500');
                logoSubText.classList.replace('text-white/80', 'text-sky-500/80');

                desktopLinks.forEach(link => {
                    if (!link.classList.contains('text-sky-500')) {
                        link.classList.remove('text-white', 'group-hover:text-sky-300');
                        link.classList.add('text-slate-800', 'hover:text-sky-600');
                    }
                });

                [navBtnDashboard, navBtnMobile].forEach(btn => {
                    btn.classList.remove('text-white', 'hover:bg-white/20');
                    btn.classList.add('text-slate-700', 'hover:bg-sky-50');
                });
            } else {
                // Transparent State
                navbar.classList.replace('bg-white/95', 'bg-gradient-to-b');
                navbar.classList.replace('backdrop-blur-md', 'from-slate-900/60');
                navbar.classList.replace('border-b', 'to-transparent');
                navbar.classList.replace('border-sky-100/50', 'border-transparent');
                navbar.classList.replace('py-3', 'py-5');
                navbar.classList.replace('lg:py-4', 'lg:py-6');
                navbar.classList.remove('shadow-sm');

                logoText.classList.replace('text-sky-700', 'text-white');
                logoSubTextHighlight.classList.replace('text-blue-500', 'text-sky-300');
                logoSubText.classList.replace('text-sky-500/80', 'text-white/80');

                desktopLinks.forEach(link => {
                    if (!link.classList.contains('text-sky-500')) {
                        link.classList.remove('text-slate-800', 'hover:text-sky-600');
                        link.classList.add('text-white', 'group-hover:text-sky-300');
                    }
                });

                [navBtnDashboard, navBtnMobile].forEach(btn => {
                    btn.classList.remove('text-slate-700', 'hover:bg-sky-50');
                    btn.classList.add('text-white', 'hover:bg-white/20');
                });
            }

            // Scroll Progress Indicator
            let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            document.getElementById("scroll-progress").style.width = (winScroll / height) * 100 + "%";
        });

        // 3. SIDEBAR LOGIC (Dashboard Drawer)
        function toggleSidebar(show) {
            const overlay = document.getElementById('sidebarOverlay');
            const bg = document.getElementById('sidebarBg');
            const panel = document.getElementById('sidebarPanel');

            if (show) {
                overlay.classList.remove('invisible');
                bg.classList.remove('opacity-0');
                bg.classList.add('opacity-100');
                panel.classList.remove('translate-x-full');
                panel.classList.add('translate-x-0');
                document.body.style.overflow = 'hidden';
            } else {
                bg.classList.remove('opacity-100');
                bg.classList.add('opacity-0');
                panel.classList.remove('translate-x-0');
                panel.classList.add('translate-x-full');
                setTimeout(() => overlay.classList.add('invisible'), 500);
                document.body.style.overflow = '';
            }
        }

        // Sidebar Featured Image Slider Auto-Rotate
        let destIndex = 0;
        const destSlides = document.querySelectorAll('.sidebar-slide');
        const destDots = document.querySelectorAll('.sidebar-dot');
        if (destSlides.length > 0) {
            setInterval(() => {
                destSlides[destIndex].classList.replace('opacity-100', 'opacity-0');
                destSlides[destIndex].classList.replace('z-10', 'z-0');
                destDots[destIndex].classList.replace('w-6', 'w-1.5');
                destDots[destIndex].classList.replace('bg-sky-500', 'bg-white/50');

                destIndex = (destIndex + 1) % destSlides.length;

                destSlides[destIndex].classList.replace('opacity-0', 'opacity-100');
                destSlides[destIndex].classList.replace('z-0', 'z-10');
                destDots[destIndex].classList.replace('w-1.5', 'w-6');
                destDots[destIndex].classList.replace('bg-white/50', 'bg-sky-500');
            }, 3500);
        }

        // 4. MOBILE MENU LOGIC
        function toggleMobileMenu(show) {
            const overlay = document.getElementById('mobileMenuOverlay');
            const bg = document.getElementById('mobileBg');
            const panel = document.getElementById('mobileMenuPanel');

            if (show) {
                overlay.classList.remove('invisible');
                bg.classList.remove('opacity-0');
                bg.classList.add('opacity-100');
                panel.classList.remove('translate-x-full');
                panel.classList.add('translate-x-0');
                document.body.style.overflow = 'hidden';
            } else {
                bg.classList.remove('opacity-100');
                bg.classList.add('opacity-0');
                panel.classList.remove('translate-x-0');
                panel.classList.add('translate-x-full');
                setTimeout(() => overlay.classList.add('invisible'), 300);
                document.body.style.overflow = '';
            }
        }

        // Mobile Accordions
        let currentActiveAcc = null;
        function toggleAccordion(id) {
            const body = document.getElementById('body-' + id);
            const icon = document.getElementById('icon-' + id);
            const parentBlock = body.parentElement.querySelector('div');

            if (currentActiveAcc === id) {
                body.classList.replace('max-h-[500px]', 'max-h-0');
                body.classList.replace('opacity-100', 'opacity-0');
                icon.classList.remove('rotate-180', 'text-sky-500');
                parentBlock.classList.remove('bg-sky-50', 'text-sky-600');
                currentActiveAcc = null;
                return;
            }

            if (currentActiveAcc) {
                const prevBody = document.getElementById('body-' + currentActiveAcc);
                const prevIcon = document.getElementById('icon-' + currentActiveAcc);
                const prevParentBlock = prevBody.parentElement.querySelector('div');

                prevBody.classList.replace('max-h-[500px]', 'max-h-0');
                prevBody.classList.replace('opacity-100', 'opacity-0');
                prevIcon.classList.remove('rotate-180', 'text-sky-500');
                prevParentBlock.classList.remove('bg-sky-50', 'text-sky-600');
            }

            body.classList.replace('max-h-0', 'max-h-[500px]');
            body.classList.replace('opacity-0', 'opacity-100');
            icon.classList.add('rotate-180', 'text-sky-500');
            parentBlock.classList.add('bg-sky-50', 'text-sky-600');
            currentActiveAcc = id;
        }

        // 5. SLIDERS INITIALIZATION
        new Swiper('.heroSwiper', {
            effect: 'fade', speed: 1500, loop: true,
            autoplay: { delay: 3000, disableOnInteraction: false },
            pagination: { el: '.heroSwiper .swiper-pagination', clickable: true },
        });

        new Swiper('.packageSwiper', {
            slidesPerView: 1, spaceBetween: 30,
            autoplay: { delay: 5000, disableOnInteraction: false },
            pagination: { el: '.packageSwiper .swiper-pagination', clickable: true },
            breakpoints: { 640: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
        });

        new Swiper('.dealsSwiper', {
            slidesPerView: 1, spaceBetween: 30,
            autoplay: { delay: 3500, disableOnInteraction: false },
            pagination: { el: '.dealsSwiper .swiper-pagination', clickable: true },
            breakpoints: { 640: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
        });

        new Swiper('.testimonialSwiper', {
            slidesPerView: 1, spaceBetween: 30,
            autoplay: { delay: 4000, disableOnInteraction: false },
            pagination: { el: '.testimonialSwiper .swiper-pagination', clickable: true },
            breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
        });

        // 6. SCROLL REVEAL OBSERVER
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
        // Set Current Year in Footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // Scroll to Top Function
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        // Call lucide.createIcons() again if needed so new icons render
        lucide.createIcons();
    
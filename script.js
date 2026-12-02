/**
 * Portfolio Interactions — Dark Editorial Luxury Edition
 * Handles accessible mobile drawer, scroll-spy, bento project filtering,
 * clipboard copy toast, and role-specific resume downloads.
 */
(() => {
    'use strict';

    /* Toast Helper
       ====================================================================== */
    let toastTimer = null;

    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2800);
    }

    /* Mobile Navigation Drawer
       ====================================================================== */
    function initNavigation() {
        const menuToggle = document.getElementById('menu-toggle');
        const navList = document.getElementById('nav-list');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!menuToggle || !navList) return;

        const setOpen = (isOpen) => {
            navList.classList.toggle('is-open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        };

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!navList.classList.contains('is-open'));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('click', (e) => {
            if (navList.classList.contains('is-open') && !navList.contains(e.target) && !menuToggle.contains(e.target)) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navList.classList.contains('is-open')) {
                setOpen(false);
                menuToggle.focus();
            }
        });
    }

    /* Scroll Spy
       ====================================================================== */
    function initScrollSpy() {
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                });
            },
            { rootMargin: '-25% 0px -60% 0px' }
        );

        sections.forEach((section) => observer.observe(section));
    }

    /* Copy to Clipboard
       ====================================================================== */
    function initCopyButtons() {
        document.querySelectorAll('[data-copy]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const text = btn.getAttribute('data-copy');
                if (!text) return;
                const labelEl = btn.querySelector('span:last-child');
                const prev = labelEl ? labelEl.textContent : btn.textContent;
                try {
                    await navigator.clipboard.writeText(text);
                    if (labelEl) labelEl.textContent = 'Copied';
                    showToast(`Copied ${text}`);
                    setTimeout(() => {
                        if (labelEl) labelEl.textContent = prev;
                    }, 1600);
                } catch {
                    showToast('Clipboard unavailable — please copy manually.');
                }
            });
        });
    }

    /* Role-Specific Resume Download Feedback
       ====================================================================== */
    function initResumeDownloads() {
        document.querySelectorAll('[data-resume-name]').forEach((link) => {
            link.addEventListener('click', () => {
                const name = link.getAttribute('data-resume-name');
                if (name) {
                    showToast(`Downloading ${name}`);
                }
            });
        });
    }

    /* Certificate Lightbox Modal
       ====================================================================== */
    function initCertificateModal() {
        const modal = document.getElementById('cert-modal');
        const modalImg = document.getElementById('cert-modal-img');
        const modalTitle = document.getElementById('cert-modal-title');
        const closeBtn = document.getElementById('cert-modal-close');
        if (!modal || !modalImg || !modalTitle || !closeBtn) return;

        let lastTrigger = null;

        const closeModal = () => {
            modal.classList.remove('is-open');
            modal.setAttribute('hidden', '');
            modalImg.src = '';
            document.body.style.overflow = '';
            if (lastTrigger) lastTrigger.focus();
        };

        document.querySelectorAll('[data-cert-src]').forEach((trigger) => {
            trigger.addEventListener('click', () => {
                const src = trigger.getAttribute('data-cert-src');
                const title = trigger.getAttribute('data-cert-title') || 'Certificate';
                if (!src) return;
                lastTrigger = trigger;
                modalImg.src = src;
                modalImg.alt = title;
                modalTitle.textContent = title;
                modal.removeAttribute('hidden');
                requestAnimationFrame(() => modal.classList.add('is-open'));
                document.body.style.overflow = 'hidden';
                closeBtn.focus();
            });
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeModal();
            }
        });
    }

    /* Trainings & Seminars Pagination
       ====================================================================== */
    function initTrainingPagination() {
        const list = document.getElementById('training-list');
        const infoEl = document.getElementById('training-page-info');
        const controlsEl = document.getElementById('training-page-controls');
        if (!list || !infoEl || !controlsEl) return;

        const rows = Array.from(list.querySelectorAll('.training-row'));
        const perPage = 5;
        const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
        let currentPage = 1;

        function renderPage(page) {
            currentPage = Math.min(Math.max(1, page), totalPages);
            const start = (currentPage - 1) * perPage;
            const end = Math.min(start + perPage, rows.length);

            rows.forEach((row, idx) => {
                const visible = idx >= start && idx < end;
                row.classList.toggle('is-page-hidden', !visible);
                row.style.borderBottom = idx === end - 1 ? 'none' : '';
                row.style.paddingBottom = idx === end - 1 ? '0' : '';
            });

            infoEl.textContent = `Showing ${start + 1}–${end} of ${rows.length}`;
            controlsEl.innerHTML = '';

            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'page-btn';
            prevBtn.textContent = '← Prev';
            prevBtn.disabled = currentPage === 1;
            prevBtn.setAttribute('aria-label', 'Previous page');
            prevBtn.addEventListener('click', () => renderPage(currentPage - 1));
            controlsEl.appendChild(prevBtn);

            for (let p = 1; p <= totalPages; p += 1) {
                const pageBtn = document.createElement('button');
                pageBtn.type = 'button';
                pageBtn.className = p === currentPage ? 'page-btn active' : 'page-btn';
                pageBtn.textContent = String(p);
                pageBtn.setAttribute('aria-label', `Page ${p}`);
                pageBtn.setAttribute('aria-current', p === currentPage ? 'page' : 'false');
                pageBtn.addEventListener('click', () => renderPage(p));
                controlsEl.appendChild(pageBtn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'page-btn';
            nextBtn.textContent = 'Next →';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.setAttribute('aria-label', 'Next page');
            nextBtn.addEventListener('click', () => renderPage(currentPage + 1));
            controlsEl.appendChild(nextBtn);
        }

        renderPage(1);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initScrollSpy();
        initCopyButtons();
        initResumeDownloads();
        initCertificateModal();
        initTrainingPagination();
    });
})();

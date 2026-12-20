/* Site behaviour — no dependencies. Initial theme is set by the inline
   script in <head> (so there is no flash); this file handles everything else. */
(function () {
    'use strict';

    var KEY = 'jmehta-theme';
    var root = document.documentElement;
    var $ = function (s, c) { return (c || document).querySelector(s); };
    var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Theme ---------- */
    function labelToggle() {
        var light = root.dataset.theme === 'light';
        $$('.theme-toggle').forEach(function (b) {
            b.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
            b.setAttribute('aria-pressed', String(light));
        });
        var meta = $('meta[name="theme-color"][data-dynamic]');
        if (meta) meta.setAttribute('content', light ? '#f6f3ec' : '#0a0b0d');
    }
    function setTheme(t) {
        if (!reduceMotion) {
            root.classList.add('theme-anim');
            setTimeout(function () { root.classList.remove('theme-anim'); }, 400);
        }
        root.dataset.theme = t;
        try { localStorage.setItem(KEY, t); } catch (e) { /* storage unavailable */ }
        labelToggle();
    }
    function toggleTheme() { setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'); }
    $$('.theme-toggle').forEach(function (b) { b.addEventListener('click', toggleTheme); });
    labelToggle();

    /* ---------- Mobile menu ---------- */
    var menuBtn = $('.menu-btn'), mobileNav = $('#mobile-nav');
    function closeMenu() {
        if (!menuBtn) return;
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
    }
    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', function () {
            var open = mobileNav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(open));
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.site-header')) closeMenu();
        });
        $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    }

    /* ---------- Scroll reveal ---------- */
    var reveals = $$('.reveal');
    if (reveals.length) {
        if (!('IntersectionObserver' in window) || reduceMotion) {
            reveals.forEach(function (el) { el.classList.add('in'); });
        } else {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
            reveals.forEach(function (el) { io.observe(el); });
        }
    }

    /* ---------- Card pointer glow ---------- */
    if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
        $$('.card').forEach(function (card) {
            card.addEventListener('pointermove', function (e) {
                var r = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });
    }

    /* ---------- Read more on clamped descriptions ---------- */
    $$('.project-card').forEach(function (card) {
        var desc = $('.project-card__desc', card), btn = $('.more', card);
        if (!desc || !btn) return;
        if (desc.scrollHeight <= desc.clientHeight + 1) { btn.hidden = true; return; }
        btn.addEventListener('click', function () {
            var open = desc.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(open));
            btn.textContent = open ? 'Show less' : 'Read more';
        });
    });

    /* ---------- Project filters ---------- */
    var filters = $$('.filter');
    if (filters.length) {
        var cards = $$('[data-cats]'), count = $('.filters__count');
        filters.forEach(function (f) {
            f.addEventListener('click', function () {
                var cat = f.dataset.filter, shown = 0;
                filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === f)); });
                cards.forEach(function (c) {
                    var match = cat === 'all' || c.dataset.cats.split(' ').indexOf(cat) > -1;
                    c.hidden = !match;
                    if (match) { shown++; c.classList.add('in'); }
                });
                if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
            });
        });
    }

    /* ---------- Contact form (AJAX to formsubmit.co) ---------- */
    $$('form[data-ajax]').forEach(function (form) {
        var status = $('.form__status', form), btn = $('button[type="submit"]', form);
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            btn.disabled = true;
            status.textContent = 'Sending…';
            fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
                .then(function (r) { if (!r.ok) throw new Error(); form.reset(); status.textContent = 'Thanks! Your message was sent.'; })
                .catch(function () { status.textContent = 'Something went wrong. Please email ' + form.dataset.email + ' directly.'; })
                .then(function () { btn.disabled = false; });
        });
    });

    /* ---------- Command palette (⌘K / Ctrl+K) ---------- */
    var dlg = $('#palette');
    if (dlg && typeof dlg.showModal === 'function') {
        var input = $('input', dlg), list = $('.palette__list', dlg);
        var items = null, results = [], active = 0;

        var actions = [
            { group: 'Actions', title: 'Toggle theme', hint: 'Light / Dark', run: toggleTheme },
            { group: 'Actions', title: 'Email me', hint: 'Open mail app', href: 'mailto:mehtajaisal05@gmail.com' },
            { group: 'Actions', title: 'Download resume', hint: 'PDF', href: '/assets/docs/Jaisal-Mehta-Resume.pdf' }
        ];

        function load() {
            if (items) return Promise.resolve();
            return fetch('/assets/js/search.json').then(function (r) { return r.json(); })
                .then(function (d) { items = d.concat(actions); })
                .catch(function () { items = actions; });
        }
        function render() {
            var q = input.value.trim().toLowerCase();
            results = (items || []).filter(function (i) {
                return !q || (i.title + ' ' + (i.hint || '') + ' ' + (i.keywords || '')).toLowerCase().indexOf(q) > -1;
            });
            list.textContent = '';
            if (!results.length) {
                var empty = document.createElement('p');
                empty.className = 'palette__empty';
                empty.textContent = 'No results';
                list.appendChild(empty);
                return;
            }
            var last = '';
            results.forEach(function (it, idx) {
                if (it.group !== last) {
                    var g = document.createElement('div');
                    g.className = 'palette__group mono'; g.setAttribute('role', 'presentation');
                    g.textContent = last = it.group; list.appendChild(g);
                }
                var row = document.createElement('div');
                row.className = 'palette__item'; row.id = 'pi-' + idx;
                row.setAttribute('role', 'option');
                row.setAttribute('aria-selected', String(idx === active));
                var t = document.createElement('span'); t.textContent = it.title;
                var h = document.createElement('small'); h.textContent = it.hint || '';
                row.appendChild(t); row.appendChild(h);
                row.addEventListener('click', function () { go(it); });
                row.addEventListener('mousemove', function () { if (active !== idx) { active = idx; mark(); } });
                list.appendChild(row);
            });
            input.setAttribute('aria-activedescendant', 'pi-' + active);
        }
        function mark() {
            $$('.palette__item', list).forEach(function (r, i) { r.setAttribute('aria-selected', String(i === active)); });
            var cur = $('#pi-' + active, list);
            if (cur) { cur.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', cur.id); }
        }
        function go(it) {
            dlg.close();
            if (it.run) it.run();
            else if (it.external) window.open(it.href, '_blank', 'noopener');
            else window.location.href = it.href;
        }
        function open() {
            if (dlg.open) return;
            closeMenu();
            dlg.showModal();
            input.value = ''; active = 0;
            load().then(render);
            input.focus();
        }
        $$('[data-open-palette]').forEach(function (b) { b.addEventListener('click', open); });
        document.addEventListener('keydown', function (e) {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); }
        });
        input.addEventListener('input', function () { active = 0; render(); });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, results.length - 1); mark(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); mark(); }
            else if (e.key === 'Enter' && results[active]) { e.preventDefault(); go(results[active]); }
        });
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    } else {
        $$('[data-open-palette]').forEach(function (b) { b.hidden = true; });
    }
})();

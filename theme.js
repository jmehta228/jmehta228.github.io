(function () {
    'use strict';

    const storageKey = 'jmehta-theme';

    function getTheme() {
        return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    }

    function updateToggle(theme) {
        const buttons = document.querySelectorAll('.theme-toggle');
        const isLight = theme === 'light';

        buttons.forEach(function (button) {
            button.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
            button.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
            button.setAttribute('aria-pressed', isLight ? 'true' : 'false');

            const icon = button.querySelector('.theme-toggle-icon');
            if (icon) {
                icon.textContent = isLight ? '☾' : '☀';
            }
        });
    }

    function setTheme(theme) {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem(storageKey, theme);
        } catch (error) {
            // Theme switching still works when storage is unavailable.
        }
        updateToggle(theme);
    }

    document.addEventListener('DOMContentLoaded', function () {
        const theme = getTheme();
        updateToggle(theme);

        document.querySelectorAll('.theme-toggle').forEach(function (button) {
            button.addEventListener('click', function () {
                setTheme(getTheme() === 'dark' ? 'light' : 'dark');
            });
        });
    });
})();

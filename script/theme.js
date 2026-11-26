document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('appTheme');
    let themeButton = document.querySelector('.global-theme-toggle');

    function setTheme(theme) {
        const selectedTheme = theme === 'dark' ? 'dark' : 'light';
        root.setAttribute('data-theme', selectedTheme);
        localStorage.setItem('appTheme', selectedTheme);
        const isDark = selectedTheme === 'dark';

        document.querySelectorAll('.global-theme-toggle').forEach((button) => {
            button.textContent = isDark ? '☀️' : '🌙';
            button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            button.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            button.setAttribute('aria-pressed', String(isDark));
        });

        const sidebarIcon = document.getElementById('sidebarThemeIcon');
        const sidebarText = document.getElementById('sidebarThemeText');
        if (sidebarIcon) sidebarIcon.textContent = isDark ? '☀️' : '🌙';
        if (sidebarText) sidebarText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }

    function ensureThemeButton() {
        if (themeButton) return themeButton;
        const host = document.querySelector('.top-navbar, .onboarding-nav, .nav-container');
        if (!host) return null;

        let actions = host.querySelector('.global-header-actions');
        if (!actions && host.classList.contains('top-navbar')) {
            actions = document.createElement('div');
            actions.className = 'global-header-actions';
            host.appendChild(actions);
        }

        themeButton = document.createElement('button');
        themeButton.type = 'button';
        themeButton.className = 'global-theme-toggle';
        themeButton.setAttribute('aria-label', 'Switch to dark mode');
        themeButton.setAttribute('aria-pressed', 'false');
        themeButton.textContent = '🌙';
        (actions || host).appendChild(themeButton);
        themeButton.addEventListener('click', () => {
            setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        });
        return themeButton;
    }

    ensureThemeButton();
    setTheme(savedTheme || root.getAttribute('data-theme') || 'light');

    const sidebarToggle = document.getElementById('sidebarThemeToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', (event) => {
            event.preventDefault();
            setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        });
    }
});

// Function to handle the dark/light mode toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('change', () => {
    htmlElement.setAttribute('data-bs-theme', themeToggle.checked ? 'dark' : 'light');
});

// Optional: Load the saved theme from localStorage
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-bs-theme', savedTheme);
        themeToggle.checked = savedTheme === 'dark';
    }
});

themeToggle.addEventListener('change', () => {
    const theme = themeToggle.checked ? 'dark' : 'light';
    htmlElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
});

const themeIcon = document.getElementById('theme-icon');

function updateThemeIcon(isDark) {
    themeIcon.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('change', () => {
    const isDark = themeToggle.checked;
    htmlElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const isDark = savedTheme === 'dark';
    htmlElement.setAttribute('data-bs-theme', savedTheme);
    themeToggle.checked = isDark;
    updateThemeIcon(isDark);
});

// Function to initialize textarea auto-growth
window.initializeTextareaAutoGrowth = (textarea) => {
    const initialHeight = textarea.scrollHeight;

    textarea.addEventListener('input', () => {
        textarea.style.height = 'auto'; // Reset height to recalculate
        textarea.style.height = `${Math.max(initialHeight, textarea.scrollHeight)}px`;
    });
};
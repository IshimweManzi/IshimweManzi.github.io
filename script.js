document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const menuButton = document.getElementById('menu-button');
    const navLinks = document.getElementById('nav-links');
    const filterButtons = document.querySelectorAll('.filter-button');
    const serviceCards = document.querySelectorAll('.service-card');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const quoteForm = document.getElementById('quote-form');
    const projectType = document.getElementById('project-type');
    const pageCount = document.getElementById('page-count');
    const pageCountLabel = document.getElementById('page-count-label');
    const supportPlan = document.getElementById('support-plan');
    const quoteTotal = document.getElementById('quote-total');
    const faqQuestions = document.querySelectorAll('.faq-question');

    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

        setTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
    });

    menuButton.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('show');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((item) => item.classList.remove('active'));
            button.classList.add('active');

            serviceCards.forEach((card) => {
                const shouldShow = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !shouldShow);
            });
        });
    });

    quoteForm.addEventListener('input', updateQuote);
    updateQuote();

    faqQuestions.forEach((question) => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = answer.classList.toggle('show');

            question.classList.toggle('active', isOpen);
            question.setAttribute('aria-expanded', String(isOpen));
        });
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const service = document.getElementById('service').value;

        formStatus.textContent = `Thank you, ${name}. We received your request for ${service}.`;
        contactForm.reset();
    });

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        themeToggleBtn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }

    function updateQuote() {
        const basePrice = Number(projectType.value);
        const pages = Number(pageCount.value);
        const extraPages = Math.max(0, pages - 1);
        const supportPrice = supportPlan.checked ? 50000 : 0;
        const total = basePrice + (extraPages * 25000) + supportPrice;

        pageCountLabel.textContent = `${pages} ${pages === 1 ? 'page' : 'pages'}`;
        quoteTotal.textContent = `RWF ${total.toLocaleString()}`;
    }
});

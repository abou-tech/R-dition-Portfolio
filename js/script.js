const filterButtons = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(filterButton => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle('is-active', isSelected);
            filterButton.setAttribute('aria-pressed', String(isSelected));
        });

        projects.forEach(project => {
            project.hidden = selectedFilter !== 'all' && project.dataset.category !== selectedFilter;
        });
    });
});

const menu = document.querySelector('.menu');
const menuToggle = document.querySelector('.menu__toggle');

if (menu && menuToggle) {
    const setMenuOpen = isOpen => {
        menu.classList.toggle('is-open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
        menuToggle.textContent = isOpen ? '✕' : '☰';
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!menu.classList.contains('is-open'));
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) {
            setMenuOpen(false);
        }
    });
}



  new QRCode(document.querySelector("#qrcode"), {
    text: "https://abou-tech.github.io/R-dition-Portfolio/#accueil",
    width: 80,
    height: 80
  });

/* =========================
   АКТИВНЫЙ ПУНКТ МЕНЮ
========================= */
(function () {
  const links = document.querySelectorAll('.nav-list a');
  const current = window.location.pathname.split('/').pop();

  links.forEach(link => {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();

/* =========================
   СВОРАЧИВАНИЕ БЛОКОВ
========================= */
(function () {
  const blocks = document.querySelectorAll('.archive-block');

  blocks.forEach((block, index) => {
    const title = block.querySelector('h3');
    if (!title) return;

    const content = Array.from(block.children).slice(1);
    const key = `block-${index}`;
    const savedState = localStorage.getItem(key);

    if (savedState === 'collapsed') {
      content.forEach(el => el.style.display = 'none');
    }

    title.style.cursor = 'pointer';

    title.addEventListener('click', () => {
      const collapsed = content[0].style.display === 'none';

      content.forEach(el => {
        el.style.display = collapsed ? '' : 'none';
      });

      localStorage.setItem(key, collapsed ? 'expanded' : 'collapsed');
    });
  });
})();

/* =========================
   ПОИСК ПО СТРАНИЦЕ
========================= */
(function () {
  const container = document.querySelector('.preview');
  if (!container) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Поиск...';
  input.className = 'search-input';

  container.prepend(input);

  const blocks = container.querySelectorAll('.archive-block');

  input.addEventListener('input', () => {
    const value = input.value.toLowerCase();

    blocks.forEach(block => {
      const title = block.querySelector('h3');
      const text = title ? title.textContent.toLowerCase() : '';
      block.style.display = text.includes(value) ? '' : 'none';
    });
  });
})();

/* =========================
   СВЕРТЫВАНИЕ НАВИГАЦИИ
========================= */
(function() {
  const nav = document.querySelector('.archive-nav');
  if (!nav) return;

  // Создаём стрелку
  const toggle = document.createElement('div');
  toggle.className = 'nav-toggle';
  toggle.innerHTML = '⯈'; // стрелка вправо по умолчанию
  nav.prepend(toggle);

  // Начальное состояние
  const collapsed = localStorage.getItem('nav-collapsed') === 'true';
  if (collapsed) {
    nav.classList.add('collapsed');
    toggle.innerHTML = '⯇';
  }

  // Клик на стрелку
  toggle.addEventListener('click', () => {
    nav.classList.toggle('collapsed');
    const isCollapsed = nav.classList.contains('collapsed');
    toggle.innerHTML = isCollapsed ? '⯇' : '⯈';
    localStorage.setItem('nav-collapsed', isCollapsed);
  });
})();

/* =========================
   ПЛАВНАЯ ПРОКРУТКА
========================= */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

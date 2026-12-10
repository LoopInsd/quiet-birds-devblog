/* 01 | МАССИВ ПУБЛИКАЦИЙ */

let initialArticles = [
    {
        id: 1,
        title: 'DIRECTIVE ONE — первые шаги',
        date: '10 декабря 2026',
        isoDate: '2026-12-10',
        text: 'Quiet Birds представляет DIRECTIVE ONE — проект тактического шутера от первого лица, находящийся на ранней стадии разработки.',
        text2: 'Сейчас мы работаем над фундаментом игры: пользовательским интерфейсом, основными игровыми механиками и тренировочным уровнем. Наша ближайшая цель — подготовка первой тестовой версии Alpha 0.1.',
        tags: '#directiveone #gamedev #alpha',
        image1: 'title-screen.png',
        caption1: 'Титульный экран Alpha 0.1',
        image2: 'main-menu.png',
        caption2: 'Главное меню игры',
        likes: 0,
        collapsed: false
    },
    {
        id: 2,
        title: 'Разработка пользовательского интерфейса',
        date: '9 декабря 2026',
        isoDate: '2026-12-09',
        text: 'Одним из важных этапов разработки DIRECTIVE ONE стало создание пользовательского интерфейса. Мы придерживаемся минималистичного оформления, уделяя внимание удобству навигации и читаемости элементов.',
        text2: 'Для создания интерфейса используется Unreal Engine. В проекте предусмотрены главное меню, экран выбора миссии и раздел игровых настроек.',
        tags: '#unrealengine #ui #интерфейс',
        image1: 'mission-select.png',
        caption1: 'Экран выбора миссии',
        image2: 'settings.png',
        caption2: 'Интерфейс игровых настроек',
        likes: 0,
        collapsed: false
    },
    {
        id: 3,
        title: 'Проектирование игровых уровней',
        date: '8 декабря 2026',
        isoDate: '2026-12-08',
        text: 'Разработка игрового пространства начинается с блокинга — создания прототипа уровня из простых геометрических объектов.',
        text2: 'Такой подход позволяет заранее проверить размеры помещений, перемещение игрока и работу основных игровых механик, прежде чем приступать к детальному визуальному оформлению окружения.',
        tags: '#leveldesign #prototype #геймдизайн',
        image1: 'gameplay.png',
        caption1: 'Тестирование игровых механик',
        image2: 'level-design.png',
        caption2: 'Ранний этап проектирования уровня',
        likes: 0,
        collapsed: false
    }
];
/* ЗАГРУЗКА СОХРАНЁННЫХ ПУБЛИКАЦИЙ */

try {
    const savedArticles = JSON.parse(localStorage.getItem('quietBirdsArticles'));

    if (Array.isArray(savedArticles) && savedArticles.every(function (article) {
        return article &&
            typeof article.title === 'string' &&
            typeof article.text === 'string' &&
            typeof article.text2 === 'string' &&
            typeof article.tags === 'string' &&
            Number.isSafeInteger(article.likes) &&
            article.likes >= 0 &&
            ['', 'title-screen.png', 'main-menu.png', 'mission-select.png',
                'settings.png', 'gameplay.png', 'level-design.png'].includes(article.image1) &&
            ['', 'title-screen.png', 'main-menu.png', 'mission-select.png',
                'settings.png', 'gameplay.png', 'level-design.png'].includes(article.image2);
    })) {
        initialArticles = savedArticles;
    }
} catch (error) {
    console.error('Ошибка загрузки публикаций', error);
}

/* 02 | ПЕРЕКЛЮЧЕНИЕ ТЕМЫ */

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function () {
    const dark = document.body.classList.toggle('dark-theme');
    themeToggle.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
});


/* 03 | ДИНАМИЧЕСКИЙ РЕНДЕРИНГ */

const postsContainer = document.getElementById('postsContainer');
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function renderArticles(articlesArray) {
    postsContainer.innerHTML = '';

    if (articlesArray.length === 0) {
        postsContainer.innerHTML = '<p>Ничего не найдено</p>';
        return;
    }

    articlesArray.forEach(function (article) {
        const articleHtml = `
            <article class="${article.collapsed ? 'is-collapsed' : ''}">
                <header>
                    <h3>${escapeHtml(article.title)}</h3>
                    <p>Опубликовано:
                       <time datetime="${escapeHtml(article.isoDate)}">
                          ${escapeHtml(article.date)}
                        </time>
                    </p>
                </header>

                <p>${escapeHtml(article.text)}</p>
                <p>${escapeHtml(article.text2)}</p>
${article.image1 && article.image2 ? `
                <div class="article-gallery">
                    <figure>
                       <img src="assets/images/${escapeHtml(article.image1)}"
    alt="${escapeHtml(article.caption1)}">
<figcaption>${escapeHtml(article.caption1)}</figcaption>
                    </figure>

                    <figure>
                        <img src="assets/images/${escapeHtml(article.image2)}"
    alt="${escapeHtml(article.caption2)}">
<figcaption>${escapeHtml(article.caption2)}</figcaption>
                    </figure>
                </div>
` : ''}
                <footer>
                   <p>Теги: ${escapeHtml(article.tags)}</p>

                    <div class="article-controls">
                        <button class="like-button" type="button">
                          ♥ Лайки: ${escapeHtml(article.likes)}
                        </button>
                        <button class="collapse-button" type="button">
                            ${article.collapsed ? 'Развернуть' : 'Свернуть'}
                        </button>
                    </div>
                </footer>
            </article>
        `;

        postsContainer.insertAdjacentHTML('beforeend', articleHtml);

        const card = postsContainer.lastElementChild;
        const likeButton = card.querySelector('.like-button');
        const collapseButton = card.querySelector('.collapse-button');

        likeButton.addEventListener('click', function () {
            article.likes++;
            likeButton.textContent = '♥ Лайки: ' + article.likes;
        });

        collapseButton.addEventListener('click', function () {
            article.collapsed = card.classList.toggle('is-collapsed');
            collapseButton.textContent = article.collapsed
                ? 'Развернуть' : 'Свернуть';
        });
    });
}

renderArticles(initialArticles);


/* 04 | ЖИВОЙ ПОИСК */

const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', function (event) {
    const searchText = event.target.value.toLowerCase().trim();

    const filteredArticles = initialArticles.filter(function (article) {
        const inTitle = article.title.toLowerCase().includes(searchText);
        const inText = article.text.toLowerCase().includes(searchText);
        const inText2 = article.text2.toLowerCase().includes(searchText);
        const inTags = article.tags.toLowerCase().includes(searchText);

        return inTitle || inText || inText2 || inTags;
    });

    renderArticles(filteredArticles);
});
/* 05 | ДОБАВЛЕНИЕ ПУБЛИКАЦИЙ */

const addArticleForm = document.getElementById('addArticleForm');

addArticleForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = document.getElementById('postTitle').value.trim();
    const text = document.getElementById('postText').value.trim();
    const tags = document.getElementById('postTags').value.trim();

    if (!title || !text) {
        alert('Заполните заголовок и текст статьи');
        return;
    }

    const now = new Date();

    const newArticle = {
        id: Date.now(),
        title: title,
        date: now.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }),
        isoDate: now.toISOString().slice(0, 10),
        text: text,
        text2: '',
        tags: tags,
        image1: '',
        image2: '',
        likes: 0,
        collapsed: false
    };

    initialArticles.unshift(newArticle);
    localStorage.setItem('quietBirdsArticles', JSON.stringify(initialArticles));
    searchInput.value = '';
    renderArticles(initialArticles);
    addArticleForm.reset();
});
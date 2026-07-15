function toggleMenu() {
    const menu = document.getElementById('mainMenu');
    const button = document.querySelector('.burger');
    if (!menu || !button) return;
    const isOpen = menu.classList.toggle('show');
    button.setAttribute('aria-expanded', String(isOpen));
}

function toggleFaq(button) {
    const answer = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    answer.classList.toggle('open', !isOpen);
}

const searchIndex = [
    { title: 'Тышкы маркалоо — МЗКМ', href: 'systems/mzkm.html', terms: 'тышкы мзкм код товар карточка' },
    { title: 'Ички маркалоо — ГАИС МТ', href: 'systems/gais-mt.html', terms: 'ички гаис мт алкоголь тамеки көзөмөлдөө' },
    { title: 'Товардык топтор', href: 'product-groups.html', terms: 'бут кийим жеңил сүт атыр фотоаппарат тоют косметика химия алкоголь тамеки' },
    { title: 'Документтер жана нускамалар', href: 'documents.html', terms: 'документ нускама жетекчилик токтом' },
    { title: 'Билим базасы: суроо-жооп', href: 'faq.html', terms: 'суроо жардам катталуу коддорго буйрутма' },
    { title: 'Колдоо', href: 'support.html', terms: 'колдоо телефон telegram email' },
    { title: 'Жаңылыктар жана иштер календары', href: 'news.html', terms: 'жаңылык өзгөрүү техникалык иштер календарь' }
];

function openSearch() {
    const dialog = document.getElementById('searchDialog');
    if (!dialog) return;
    dialog.classList.add('is-open');
    dialog.setAttribute('aria-hidden', 'false');
    document.getElementById('siteSearch').focus();
    searchSite('');
}

function closeSearch() {
    const dialog = document.getElementById('searchDialog');
    if (!dialog) return;
    dialog.classList.remove('is-open');
    dialog.setAttribute('aria-hidden', 'true');
}

function searchSite(query) {
    const results = document.getElementById('searchResults');
    if (!results) return;
    const value = query.trim().toLowerCase();
    const matches = value ? searchIndex.filter(item => `${item.title} ${item.terms}`.toLowerCase().includes(value)) : searchIndex;
    results.innerHTML = matches.length ? matches.map(item => `<a href="${item.href}">${item.title}<span>→</span></a>`).join('') : '<p>Эч нерсе табылган жок. Башка суроону колдонуп көрүңүз.</p>';
}

function closeAlert() {
    const alert = document.querySelector('.alert-banner');
    if (alert) alert.hidden = true;
}

function toggleLanguages() {
    const menu = document.getElementById('languageMenu');
    const button = document.querySelector('.language-button');
    if (!menu || !button) return;
    const isOpen = menu.classList.toggle('show');
    button.setAttribute('aria-expanded', String(isOpen));
}

const translations = {
    ru: {
        'Улуттук оператор': 'Национальный оператор', 'товарларды маркалоо': 'маркировки товаров',
        'Шашылыш билдирүүлөр': 'Экстренные уведомления', 'Системалар штаттык режимде иштеп жатат.': 'Системы работают в штатном режиме.',
        'Издөө': 'Поиск', 'Башкы бет': 'Главная', 'Тышкы маркалоо': 'Внешняя маркировка', 'Ички маркалоо': 'Внутренняя маркировка',
        'Товардык топтор': 'Товарные группы', 'Жаңылыктар': 'Новости', 'Документтер': 'Документы', 'Суроо-жооп': 'FAQ', 'Колдоо': 'Поддержка',
        'Кыргыз Республикасы': 'Кыргызская Республика', 'Товарлардын ачык жүгүртүүсү — бирдиктүү санарип платформада': 'Прозрачный оборот товаров — на единой цифровой платформе',
        'Улуттук маркалоо системасы рыноктун катышуучуларына товарларды көзөмөлдөөгө, талаптарды аткарууга жана ишенимдүү иштөөгө жардам берет.': 'Национальная система маркировки помогает участникам рынка прослеживать товары, соблюдать требования и работать уверенно.',
        'Системаны тандоо': 'Выбрать систему', 'Колдоо алуу': 'Получить поддержку', 'Платформанын сервистери': 'Сервисы платформы', 'Негизги системалар': 'Основные системы',
        'Маркалоо коддору жана товарларды көзөмөлдөө үчүн тиешелүү сервисти тандаңыз.': 'Выберите сервис для работы с кодами маркировки и прослеживаемостью товаров.',
        'МЗКМ · Тышкы маркалоо': 'МЗКМ · Внешняя маркировка', 'Маркалоо коддоруна буйрутма берип, тышкы жүгүртүү үчүн товардык карточкалар менен иштеңиз.': 'Заказывайте коды маркировки и работайте с товарными карточками для внешнего оборота.',
        'МЗКМди ачуу': 'Открыть МЗКМ', 'ГАИС МТ · Ички маркалоо': 'ГАИС МТ · Внутренняя маркировка', 'ГАИС МТ системасында товарлардын кыймылын көзөмөлдөп, ички маркалоону башкарыңыз.': 'Прослеживайте движение товаров и управляйте внутренней маркировкой в ГАИС МТ.',
        'ГАИС МТни ачуу': 'Открыть ГАИС МТ', 'Мониторинг': 'Мониторинг', 'Сервистердин абалы': 'Статус сервисов', 'Санарип сервистеринин жеткиликтүүлүгү тууралуу актуалдуу маалымат.': 'Актуальная информация о доступности цифровых сервисов.',
        'Штаттык режимде иштейт': 'Работает штатно', 'Товарлар каталогу': 'Каталог товаров', 'Пландоо': 'Планирование', 'Өзгөрүүлөр жана иштер календары': 'Календарь изменений и работ',
        'Билим базасы': 'База знаний', 'Керектүү бөлүмдү табыңыз': 'Найдите нужный раздел', 'Глобалдык издөө': 'Глобальный поиск'
    },
    en: {
        'Улуттук оператор': 'National operator', 'товарларды маркалоо': 'product marking', 'Шашылыш билдирүүлөр': 'Emergency notices', 'Системалар штаттык режимде иштеп жатат.': 'Systems are operating normally.',
        'Издөө': 'Search', 'Башкы бет': 'Home', 'Тышкы маркалоо': 'External marking', 'Ички маркалоо': 'Internal marking', 'Товардык топтор': 'Product groups', 'Жаңылыктар': 'News', 'Документтер': 'Documents', 'Суроо-жооп': 'FAQ', 'Колдоо': 'Support',
        'Кыргыз Республикасы': 'Kyrgyz Republic', 'Товарлардын ачык жүгүртүүсү — бирдиктүү санарип платформада': 'Transparent product circulation on one digital platform',
        'Улуттук маркалоо системасы рыноктун катышуучуларына товарларды көзөмөлдөөгө, талаптарды аткарууга жана ишенимдүү иштөөгө жардам берет.': 'The national marking system helps market participants track goods, meet requirements, and work with confidence.',
        'Системаны тандоо': 'Choose a system', 'Колдоо алуу': 'Get support', 'Платформанын сервистери': 'Platform services', 'Негизги системалар': 'Main systems',
        'Маркалоо коддору жана товарларды көзөмөлдөө үчүн тиешелүү сервисти тандаңыз.': 'Choose a service for marking codes and product traceability.',
        'МЗКМ · Тышкы маркалоо': 'MZKM · External marking', 'Маркалоо коддоруна буйрутма берип, тышкы жүгүртүү үчүн товардык карточкалар менен иштеңиз.': 'Order marking codes and work with product cards for external circulation.',
        'МЗКМди ачуу': 'Open MZKM', 'ГАИС МТ · Ички маркалоо': 'GAIS MT · Internal marking', 'ГАИС МТ системасында товарлардын кыймылын көзөмөлдөп, ички маркалоону башкарыңыз.': 'Track product movement and manage internal marking in GAIS MT.',
        'ГАИС МТни ачуу': 'Open GAIS MT', 'Мониторинг': 'Monitoring', 'Сервистердин абалы': 'Service status', 'Санарип сервистеринин жеткиликтүүлүгү тууралуу актуалдуу маалымат.': 'Current information about digital-service availability.',
        'Штаттык режимде иштейт': 'Operating normally', 'Товарлар каталогу': 'Product catalogue', 'Пландоо': 'Planning', 'Өзгөрүүлөр жана иштер календары': 'Changes and maintenance calendar',
        'Билим базасы': 'Knowledge base', 'Керектүү бөлүмдү табыңыз': 'Find the section you need', 'Глобалдык издөө': 'Global search'
    }
};

function applyLanguage(language) {
    const dictionary = translations[language] || {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            return node.parentElement && !['SCRIPT', 'STYLE'].includes(node.parentElement.tagName) && node.nodeValue.trim()
                ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
        if (!node.datasetText) node.datasetText = node.nodeValue;
        const source = node.datasetText;
        node.nodeValue = dictionary[source] || source;
    });
    document.documentElement.lang = language;
    const labels = { ru: 'RU', ky: 'KY', en: 'EN' };
    const button = document.querySelector('.language-button');
    if (button) button.textContent = `${labels[language]} ▾`;
}

document.addEventListener('click', event => {
    const language = event.target.closest('[data-lang]');
    if (!language) return;
    const labels = { ru: 'RU', ky: 'KY', en: 'EN' };
    applyLanguage(language.dataset.lang);
    document.getElementById('languageMenu').classList.remove('show');
    localStorage.setItem('siteLanguage', language.dataset.lang);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSearch();
});

document.addEventListener('DOMContentLoaded', () => {
    const language = localStorage.getItem('siteLanguage');
    if (language && document.querySelector('.language-button')) {
        const labels = { ru: 'RU', ky: 'KY', en: 'EN' };
        applyLanguage(language);
    }
});

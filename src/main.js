// Коллекция музея
const collection = [
    {
        id: 1,
        title: "Бесконечность в квадрате",
        artist: "Марина Васильева",
        year: "2023",
        type: "Живопись",
        icon: "🖼️",
        description: "Акрил на холсте, 150×150 см"
    },
    {
        id: 2,
        title: "Эхо времени",
        artist: "Алексей Петров",
        year: "2022",
        type: "Скульптура",
        icon: "🗿",
        description: "Мрамор и сталь, 200 см"
    },
    {
        id: 3,
        title: "Цифровые сны",
        artist: "Digital Art Collective",
        year: "2024",
        type: "Цифровое искусство",
        icon: "💻",
        description: "Интерактивная инсталляция"
    }
];

// Выставки музея (изначальные)
const initialExhibitions = [
    {
        id: 1,
        title: "Абстрактные реальности",
        type: "painting",
        typeName: "Живопись",
        startDate: "2024-03-15",
        endDate: "2024-05-20",
        author: "Музей MOMA",
        description: "Работы современных абстракционистов, исследующих границы формы и цвета.",
        icon: "🖼️",
        userAdded: false
    },
    {
        id: 2,
        title: "Формы будущего",
        type: "sculpture",
        typeName: "Скульптура",
        startDate: "2024-04-01",
        endDate: "2024-06-30",
        author: "Музей MOMA",
        description: "Современная скульптура и инсталляции, переосмысливающие пространство.",
        icon: "🗿",
        userAdded: false
    }
];

// Предложенные пользователем выставки (хранятся в localStorage)
let proposedExhibitions = JSON.parse(localStorage.getItem('proposedExhibitions')) || [];

// Создание карточек коллекции
function createCollectionCards() {
    const collectionGrid = document.getElementById('collectionGrid');
    if (!collectionGrid) return;
    
    collectionGrid.innerHTML = '';
    
    collection.forEach(item => {
        const card = document.createElement('div');
        card.className = 'artwork-card';
        
        card.innerHTML = `
            <div class="artwork-icon">${item.icon}</div>
            <h3>${item.title}</h3>
            <p class="artist">${item.artist}</p>
            <p class="year">${item.year} | ${item.type}</p>
            <p>${item.description}</p>
        `;
        
        collectionGrid.appendChild(card);
    });
}

// Создание карточек выставок
function createExhibitionCards() {
    const exhibitionsGrid = document.getElementById('exhibitionsGrid');
    if (!exhibitionsGrid) return;
    
    exhibitionsGrid.innerHTML = '';
    
    const allExhibitions = [...initialExhibitions, ...proposedExhibitions];
    
    allExhibitions.forEach(exhibition => {
        const card = document.createElement('div');
        card.className = `exhibition-card ${exhibition.userAdded ? 'user-added' : ''}`;
        
        const startDate = new Date(exhibition.startDate).toLocaleDateString('ru-RU');
        const endDate = new Date(exhibition.endDate).toLocaleDateString('ru-RU');
        
        card.innerHTML = `
            <div class="exhibition-icon">${exhibition.icon}</div>
            <h3>${exhibition.title}</h3>
            <p class="exhibition-date">${startDate} - ${endDate}</p>
            <p class="exhibition-author">Автор: ${exhibition.author}</p>
            <p class="exhibition-desc">${exhibition.description}</p>
            <span class="exhibition-tag">${exhibition.typeName}</span>
        `;
        
        exhibitionsGrid.appendChild(card);
    });
}

// Создание карточек предложенных выставок
function createProposedExhibitions() {
    const proposedGrid = document.getElementById('proposedGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (!proposedGrid) return;
    
    proposedGrid.innerHTML = '';
    
    if (proposedExhibitions.length === 0) {
        emptyState.style.display = 'block';
        proposedGrid.appendChild(emptyState);
        return;
    }
    
    emptyState.style.display = 'none';
    
    proposedExhibitions.forEach((exhibition, index) => {
        const card = document.createElement('div');
        card.className = 'exhibition-card user-added';
        
        const startDate = new Date(exhibition.startDate).toLocaleDateString('ru-RU');
        const endDate = new Date(exhibition.endDate).toLocaleDateString('ru-RU');
        
        card.innerHTML = `
            <div class="exhibition-icon">${exhibition.icon}</div>
            <h3>${exhibition.title}</h3>
            <p class="exhibition-date">${startDate} - ${endDate}</p>
            <p class="exhibition-author">Предложил: ${exhibition.author}</p>
            <p class="exhibition-desc">${exhibition.description}</p>
            <span class="exhibition-tag">${exhibition.typeName}</span>
            <button class="delete-btn" data-index="${index}">🗑️ Удалить</button>
        `;
        
        proposedGrid.appendChild(card);
    });
}

// Обновление статистики
function updateStats() {
    const totalExhibitions = document.getElementById('totalExhibitions');
    const activeExhibitions = document.getElementById('activeExhibitions');
    const pendingExhibitions = document.getElementById('pendingExhibitions');
    
    if (totalExhibitions) {
        totalExhibitions.textContent = initialExhibitions.length + proposedExhibitions.length;
    }
    
    if (activeExhibitions) {
        activeExhibitions.textContent = initialExhibitions.length;
    }
    
    if (pendingExhibitions) {
        pendingExhibitions.textContent = proposedExhibitions.length;
    }
}

// Обновление превью выставки
function updateExhibitionPreview() {
    const preview = document.getElementById('exhibitionPreview');
    if (!preview) return;
    
    const title = document.getElementById('exhibitionTitle').value || 'Название выставки';
    const type = document.getElementById('exhibitionType').value;
    const start = document.getElementById('exhibitionStart').value;
    const end = document.getElementById('exhibitionEnd').value;
    const author = document.getElementById('exhibitionAuthor').value || 'Автор';
    const description = document.getElementById('exhibitionDescription').value || 'Описание выставки...';
    
    // Иконки для типов выставок
    const typeIcons = {
        'painting': '🖼️',
        'sculpture': '🗿',
        'photography': '📸',
        'digital': '💻',
        'installation': '🎭',
        'graphics': '✏️'
    };
    
    const typeNames = {
        'painting': 'Живопись',
        'sculpture': 'Скульптура',
        'photography': 'Фотография',
        'digital': 'Цифровое искусство',
        'installation': 'Инсталляция',
        'graphics': 'Графика'
    };
    
    const startDate = start ? new Date(start).toLocaleDateString('ru-RU') : 'Дата начала';
    const endDate = end ? new Date(end).toLocaleDateString('ru-RU') : 'Дата окончания';
    
    preview.innerHTML = `
        <div class="preview-icon">${typeIcons[type] || '🖼️'}</div>
        <h4 class="preview-title">${title}</h4>
        <p class="preview-date">${startDate} - ${endDate}</p>
        <p class="preview-author">${author}</p>
        <p class="preview-desc">${description.substring(0, 150)}${description.length > 150 ? '...' : ''}</p>
        <span class="preview-tag">${typeNames[type] || 'Тип'}</span>
    `;
}

// Добавление новой выставки
function addNewExhibition(event) {
    event.preventDefault();
    
    // Получаем данные из формы
    const title = document.getElementById('exhibitionTitle').value;
    const type = document.getElementById('exhibitionType').value;
    const startDate = document.getElementById('exhibitionStart').value;
    const endDate = document.getElementById('exhibitionEnd').value;
    const author = document.getElementById('exhibitionAuthor').value;
    const description = document.getElementById('exhibitionDescription').value;
    const email = document.getElementById('exhibitionEmail').value;
    
    // Проверяем заполненность обязательных полей
    if (!title || !type || !startDate || !endDate || !author || !description) {
        alert('❌ Пожалуйста, заполните все обязательные поля!');
        return;
    }
    
    // Проверяем даты
    if (new Date(startDate) > new Date(endDate)) {
        alert('❌ Дата начала не может быть позже даты окончания!');
        return;
    }
    
    // Показываем загрузку
    const btnText = document.getElementById('btnText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');
    
    btnText.style.display = 'none';
    loadingSpinner.style.display = 'inline';
    
    // Иконки для типов выставок
    const typeIcons = {
        'painting': '🖼️',
        'sculpture': '🗿',
        'photography': '📸',
        'digital': '💻',
        'installation': '🎭',
        'graphics': '✏️'
    };
    
    const typeNames = {
        'painting': 'Живопись',
        'sculpture': 'Скульптура',
        'photography': 'Фотография',
        'digital': 'Цифровое искусство',
        'installation': 'Инсталляция',
        'graphics': 'Графика'
    };
    
    // Создаем новую выставку
    const newExhibition = {
        id: Date.now(),
        title: title,
        type: type,
        typeName: typeNames[type] || type,
        startDate: startDate,
        endDate: endDate,
        author: author,
        description: description,
        email: email,
        icon: typeIcons[type] || '🖼️',
        userAdded: true,
        createdAt: new Date().toISOString()
    };
    
    // Добавляем в массив
    proposedExhibitions.push(newExhibition);
    
    // Сохраняем в localStorage
    localStorage.setItem('proposedExhibitions', JSON.stringify(proposedExhibitions));
    
    // Ждем 1.5 секунды для имитации загрузки
    setTimeout(() => {
        // Показываем успех
        loadingSpinner.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Обновляем все отображения
        createExhibitionCards();
        createProposedExhibitions();
        updateStats();
        
        // Логируем в консоль
        console.log('='.repeat(60));
        console.log('🎨 НОВАЯ ВЫСТАВКА ДОБАВЛЕНА ПОЛЬЗОВАТЕЛЕМ');
        console.log('='.repeat(60));
        console.log(`📝 Название: ${title}`);
        console.log(`🏷️ Тип: ${typeNames[type] || type}`);
        console.log(`👤 Автор: ${author}`);
        console.log(`📅 Даты: ${startDate} - ${endDate}`);
        console.log(`📧 Email: ${email || 'не указан'}`);
        console.log('='.repeat(60));
        
        // Очищаем форму
        document.getElementById('newExhibitionForm').reset();
        
        // Показываем сообщение
        alert(`✅ Выставка "${title}" успешно добавлена!\n\nОна появится в разделе "Предложенные выставки".`);
        
        // Прокручиваем к предложенным выставкам
        document.getElementById('proposed-exhibitions').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Скрываем сообщение об успехе через 3 секунды
        setTimeout(() => {
            successMessage.style.display = 'none';
            btnText.style.display = 'inline';
        }, 3000);
        
    }, 1500);
}

// Удаление выставки
function deleteExhibition(index) {
    if (confirm('Вы уверены, что хотите удалить эту выставку?')) {
        proposedExhibitions.splice(index, 1);
        localStorage.setItem('proposedExhibitions', JSON.stringify(proposedExhibitions));
        createProposedExhibitions();
        createExhibitionCards();
        updateStats();
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Создаем все карточки
    createCollectionCards();
    createExhibitionCards();
    createProposedExhibitions();
    updateStats();
    
    // Обработчик формы
    const form = document.getElementById('newExhibitionForm');
    if (form) {
        form.addEventListener('submit', addNewExhibition);
    }
    
    // Обновление превью при изменении формы
    const formInputs = ['exhibitionTitle', 'exhibitionType', 'exhibitionStart', 'exhibitionEnd', 'exhibitionAuthor', 'exhibitionDescription'];
    formInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', updateExhibitionPreview);
            element.addEventListener('change', updateExhibitionPreview);
        }
    });
    
    // Инициализируем превью
    updateExhibitionPreview();
    
    // Обработчик удаления выставок (делегирование событий)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (!isNaN(index)) {
                deleteExhibition(index);
            }
        }
    });
    
    // Кнопка изменения текста
    const changeTextBtn = document.getElementById('changeText');
    if (changeTextBtn) {
        changeTextBtn.addEventListener('click', function() {
            const greeting = document.getElementById('greeting');
            if (!greeting) return;
            
            const messages = [
                "Добавьте свою выставку!",
                "Искусство XXI века",
                "Новые выставки каждый месяц",
                "Станьте частью музея",
                "Творчество без границ"
            ];
            
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            greeting.textContent = randomMessage;
            
            // Анимация
            greeting.style.transition = 'all 0.5s ease';
            greeting.style.transform = 'scale(1.05)';
            setTimeout(() => {
                greeting.style.transform = 'scale(1)';
            }, 500);
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Таймер в футере
    setInterval(() => {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        const timeString = now.toLocaleDateString('ru-RU', options);
        
        const footerTime = document.getElementById('footerTime');
        if (footerTime) {
            footerTime.textContent = `Обновлено: ${timeString}`;
        }
    }, 1000);
    
    console.log('🏛️ Музей современного искусства загружен!');
    console.log('🎨 Коллекция:', collection.length, 'экспонатов');
    console.log('📊 Выставок:', initialExhibitions.length + proposedExhibitions.length);
    console.log('💾 Предложенные выставки:', proposedExhibitions.length);
});
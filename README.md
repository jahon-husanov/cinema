# 🎬 CINEVERSE — Vite + React

Кинотеатр в стиле Netflix. Тёмный дизайн, анимации, реальные данные через TMDB API.

## 🚀 Запуск

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev сервер
npm run dev

# 3. Открыть в браузере
# http://localhost:5173
```

## 📦 Сборка для продакшена

```bash
npm run build
npm run preview
```

## 🗂 Структура проекта

```
cineverse/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx              # Главный компонент, оркестрирует всё
    ├── index.css            # Глобальные стили и анимации
    ├── hooks/
    │   └── useTMDB.js       # Утилита для TMDB API
    └── components/
        ├── Cursor.jsx        # Кастомный курсор
        ├── Navbar.jsx        # Шапка с поиском
        ├── Hero.jsx          # Главный баннер с автосменой
        ├── FeaturedBanner.jsx # Баннер "Эксклюзив недели"
        ├── GenreFilter.jsx   # Фильтрация по жанрам
        ├── ScrollRow.jsx     # Горизонтальный ряд карточек
        ├── MovieCard.jsx     # Карточка фильма
        ├── Top10.jsx         # Топ-10 с большими цифрами
        ├── Modal.jsx         # Модальное окно с деталями
        ├── Player.jsx        # Экран "просмотра"
        ├── Toast.jsx         # Уведомления
        └── Footer.jsx        # Подвал
```

## 🔧 Технологии

- **Vite** + **React 18**
- **TMDB API** (бесплатно, без регистрации для чтения)
- CSS-in-JS (inline styles + global CSS)
- Google Fonts: Bebas Neue, Outfit

## ✨ Функции

- Герой-баннер с автосменой (5 трендовых фильмов)
- Кастомный анимированный курсор
- Искры при клике
- Поиск с debounce
- Фильтрация по жанрам
- Модальные окна с деталями о фильме
- Топ-10 с нумерацией
- Skeleton-загрузчики
- Toast-уведомления
- Анимации появления

# 💎 L'Empire de la Beauté

Премиум веб-приложение для индустрии красоты с устройствами, продуктами и AI-ассистентом.

## 🚀 Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📦 Структура проекта

```
chernish/
├── app/
│   ├── components/
│   │   ├── Header.tsx              # Премиум хедер с золотым акцентом
│   │   ├── header.css              # Стили хедера
│   │   ├── HelpCenter.tsx          # Компонент Help Center
│   │   └── helpcenter.css          # Стили Help Center
│   ├── help/
│   │   └── page.tsx                # Страница Help Center
│   ├── layout.tsx                  # Главный layout
│   ├── page.tsx                    # Главная страница
│   └── globals.css                 # Глобальные стили
├── HEADER_GUIDE.md                 # Документация хедера
├── HELPCENTER_GUIDE.md             # Документация Help Center
└── README.md                       # Этот файл
```

## ✨ Реализованные компоненты

### 1. 💎 Premium Header

Премиум хедер с золотым брендингом и элегантной навигацией.

**Особенности:**
- Бренд "L'Empire de la Beauté" с золотым цветом (#D4AF37)
- 6 пунктов меню: Main Page, Guide, Devices, Products, AI assistant, Help
- Sticky позиционирование
- Золотая градиентная полоса снизу
- Активная подсветка текущей страницы
- Плавные hover-эффекты
- Полностью responsive

**Файлы:**
- [app/components/Header.tsx](app/components/Header.tsx)
- [app/components/header.css](app/components/header.css)

**Документация:** [HEADER_GUIDE.md](HEADER_GUIDE.md)

---

### 2. 🆘 Help Center

Профессиональный Help Center с FAQ-аккордеоном, формой отчётов о багах и контактами.

**Особенности:**
- **FAQ секция** с аккордеонами
  - Плавная анимация открытия/закрытия
  - Ротация иконки (▼ → ▲)
  - Поддержка текста и JSX в ответах
  - Разделители между пунктами

- **Report a bug**
  - Многострочное текстовое поле
  - Кнопка отправки справа
  - Validation перед отправкой
  - Автоочистка после отправки

- **Contact Us**
  - Email с кликабельной ссылкой
  - Instagram с открытием в новой вкладке
  - Hover эффекты на ссылках

- **Back кнопка**
  - Навигация назад через History API
  - Полная ширина контейнера

**Файлы:**
- [app/components/HelpCenter.tsx](app/components/HelpCenter.tsx)
- [app/components/helpcenter.css](app/components/helpcenter.css)
- [app/help/page.tsx](app/help/page.tsx)

**Документация:** [HELPCENTER_GUIDE.md](HELPCENTER_GUIDE.md)

**URL:** [http://localhost:3000/help](http://localhost:3000/help)

---

## 🎨 Дизайн система

### Цветовая палитра

```css
/* Основные цвета */
--forest-green: #193D13;      /* Фон хедера, кнопки */
--dark-green: #0F2A0E;        /* Фон страниц */
--darker-green: #12270C;      /* Hover состояния */

/* Акцентные цвета */
--gold: #D4AF37;              /* Бренд, активные элементы */
--dark-gold: #B78E2D;         /* Hover на бренде */
--light-gold: #F4D03F;        /* Градиенты */

/* Нейтральные */
--white: #FFFFFF;             /* Текст на тёмном */
--black: #000000;             /* Основной текст */
--gray-dark: #333333;         /* Вторичный текст */
--gray-medium: #555555;       /* Иконки, подзаголовки */
--gray-light: #A0A0A0;        /* Placeholder */

/* Границы */
--border-light: #DADADA;      /* Основные разделители */
--border-medium: #E0E0E0;     /* FAQ разделители */

/* Фоны */
--bg-input: #F5F5F5;          /* Textarea */
--bg-page: #F8F8F8;           /* Фон страниц */
--bg-card: #FFFFFF;           /* Карточки */

/* Ссылки */
--link-blue: #0056B3;         /* Контактные ссылки */
```

### Типографика

```css
/* Fonts */
--font-brand: 'Cormorant Garamond', serif;  /* Премиум serif для бренда */
--font-body: 'Geist', sans-serif;           /* Основной текст */
--font-mono: 'Geist Mono', monospace;       /* Код */

/* Sizes - Desktop */
--text-brand: 26px;           /* Логотип */
--text-2xl: 24px;             /* H1 */
--text-xl: 22px;              /* H2 */
--text-lg: 16px;              /* Меню, кнопки */
--text-base: 14px;            /* Основной текст */
--text-sm: 13px;              /* Мелкий текст */

/* Sizes - Mobile */
--text-brand-mobile: 22px;
--text-2xl-mobile: 20px;
--text-lg-mobile: 15px;
--text-base-mobile: 13px;
```

### Spacing

```css
/* Container */
--container-padding-desktop: 28px;
--container-padding-mobile: 16px;

/* Header */
--header-height: 84px;
--header-height-mobile: 76px;

/* Sections */
--section-spacing: 32px;
--section-spacing-mobile: 24px;

/* Elements */
--element-gap: 12px;
--element-gap-small: 8px;
```

### Border Radius

```css
--radius-pill: 999px;         /* Кнопки */
--radius-card: 12px;          /* Карточки, контейнеры */
--radius-input: 8px;          /* Поля ввода */
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Desktop */
@media (min-width: 1025px) { /* ... */ }

/* Tablet */
@media (max-width: 1024px) { /* ... */ }

/* Mobile */
@media (max-width: 768px) { /* ... */ }

/* Small Mobile */
@media (max-width: 480px) { /* ... */ }
```

### Адаптивность компонентов

**Header:**
- Desktop (>1024px): Горизонтальное меню справа
- Tablet (768-1024px): Уменьшенные отступы
- Mobile (<768px): Вертикальный стек
- Small Mobile (<480px): Компактный вид

**HelpCenter:**
- Desktop: max-width 720px
- Tablet: max-width 420px
- Mobile: max-width 360px, уменьшенные шрифты

---

## 🛠️ Технологии

- **Next.js 16.0.3** - React framework с App Router
- **React 19.2.0** - UI библиотека
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first CSS
- **Google Fonts** - Cormorant Garamond (премиум serif)

---

## 📖 Использование

### Header

Header автоматически добавлен в [app/layout.tsx](app/layout.tsx) и отображается на всех страницах.

```tsx
import Header from "./components/Header";

export default function Layout({ children }) {
  return (
    <html>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
```

### Help Center

Доступен по роуту `/help` или импортируйте напрямую:

```tsx
import HelpCenter from "@/components/HelpCenter";
import "@/components/helpcenter.css";

export default function HelpPage() {
  return <HelpCenter />;
}
```

---

## 🎯 Следующие шаги

### 1. Создать остальные страницы

```bash
# Создать роуты
mkdir app/guide app/devices app/products app/ai app/about

# Создать page.tsx в каждой папке
```

### 2. Добавить API для отчётов о багах

```typescript
// app/api/bug-report/route.ts
export async function POST(req: Request) {
  const { report } = await req.json();
  // Сохранить в БД или отправить на email
  return Response.json({ success: true });
}
```

### 3. Интегрировать базу данных

```bash
npm install prisma @prisma/client
npx prisma init
```

### 4. Добавить аутентификацию

```bash
npm install next-auth
```

### 5. Создать компоненты для устройств и продуктов

- ProductCard
- DeviceCard
- ProductList
- DeviceDetails

---

## 📝 Кастомизация

### Изменить цвета

Отредактируйте CSS файлы:
- [app/components/header.css](app/components/header.css)
- [app/components/helpcenter.css](app/components/helpcenter.css)
- [app/globals.css](app/globals.css)

### Добавить пункты в меню

Отредактируйте `menuItems` в [app/components/Header.tsx](app/components/Header.tsx#L9-L16):

```tsx
const menuItems = [
  { id: "new", label: "New Page", href: "/new" },
  // ...
];
```

### Добавить FAQ вопросы

Отредактируйте `faqItems` в [app/components/HelpCenter.tsx](app/components/HelpCenter.tsx):

```tsx
const faqItems: FAQItem[] = [
  {
    question: "Новый вопрос?",
    answer: "Ответ на вопрос",
  },
];
```

---

## 🐛 Troubleshooting

### Шрифты не загружаются

Убедитесь, что Google Fonts импортированы в [app/layout.tsx](app/layout.tsx#L2):

```tsx
import { Cormorant_Garamond } from "next/font/google";
```

### Стили не применяются

Проверьте импорты CSS в [app/layout.tsx](app/layout.tsx#L3-L4):

```tsx
import "./globals.css";
import "./components/header.css";
```

### Роут /help не работает

Убедитесь, что существует файл [app/help/page.tsx](app/help/page.tsx).

---

## 📄 Лицензия

Private project for L'Empire de la Beauté

---

## 📞 Контакты

- **Email:** ErkinAI.tech.kz@gmail.com
- **Instagram:** [@ErkinAI_tech](https://instagram.com/ErkinAI_tech)

---

**Сделано с 💎 для L'Empire de la Beauté**

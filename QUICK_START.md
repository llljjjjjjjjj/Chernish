# ⚡ Быстрый старт — L'Empire de la Beauté

## 🚀 Запуск проекта

```bash
cd chernish
npm run dev
```

**Откройте:** [http://localhost:3000](http://localhost:3000)

---

## 📍 Доступные страницы

| URL | Описание |
|-----|----------|
| [http://localhost:3000](http://localhost:3000) | Главная страница |
| [http://localhost:3000/help](http://localhost:3000/help) | Help Center |

---

## 🎨 Что уже реализовано

### ✅ Premium Header
- Золотой бренд "L'Empire de la Beauté"
- Навигационное меню (6 пунктов)
- Sticky позиционирование
- Золотая полоса снизу
- Responsive дизайн

**Файлы:**
- `app/components/Header.tsx`
- `app/components/header.css`

### ✅ Help Center
- FAQ аккордеоны (5 вопросов)
- Форма "Report a bug"
- Контактная информация
- Кнопка "Back"
- Responsive дизайн

**Файлы:**
- `app/components/HelpCenter.tsx`
- `app/components/helpcenter.css`
- `app/help/page.tsx`

---

## 🎨 Цвета бренда

```css
#193D13  /* Зелёный (хедер, кнопки) */
#D4AF37  /* Золото (бренд, акценты) */
#FFFFFF  /* Белый (текст на тёмном) */
#000000  /* Чёрный (основной текст) */
```

---

## 📝 Быстрая кастомизация

### Изменить пункты меню

Файл: `app/components/Header.tsx`

```tsx
const menuItems = [
  { id: "main", label: "Main Page", href: "/" },
  { id: "new", label: "New Page", href: "/new" }, // Добавить
];
```

### Добавить FAQ вопрос

Файл: `app/components/HelpCenter.tsx`

```tsx
const faqItems: FAQItem[] = [
  {
    question: "Ваш вопрос?",
    answer: "Ваш ответ",
  },
];
```

### Изменить цвет кнопок

Файл: `app/components/helpcenter.css`

```css
.send-button,
.back-button {
  background: #193D13; /* Измените здесь */
}
```

---

## 📚 Полная документация

- [README.md](README.md) — Полная документация проекта
- [HEADER_GUIDE.md](HEADER_GUIDE.md) — Документация Header
- [HELPCENTER_GUIDE.md](HELPCENTER_GUIDE.md) — Документация Help Center

---

## 🛠️ Структура проекта

```
chernish/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Хедер
│   │   ├── header.css
│   │   ├── HelpCenter.tsx      # Help Center
│   │   └── helpcenter.css
│   ├── help/
│   │   └── page.tsx            # Страница Help
│   ├── layout.tsx              # Layout (Header)
│   ├── page.tsx                # Главная
│   └── globals.css
```

---

## 🎯 Следующие шаги

1. **Создать страницы:**
   ```bash
   mkdir app/guide app/devices app/products app/ai
   ```

2. **Добавить компоненты:**
   - ProductCard
   - DeviceCard
   - AIChat

3. **Интегрировать API:**
   - Bug reports
   - Product catalog
   - AI assistant

---

## 📞 Контакты

- Email: ErkinAI.tech.kz@gmail.com
- Instagram: @ErkinAI_tech

---

**Сделано с 💎**

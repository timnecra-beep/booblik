# Требования к иконкам PWA

Для полноценной работы PWA приложения добавьте в папку проекта два файла:

1. **icon-192.png** - 192x192 пикселей (основная иконка)
2. **icon-512.png** - 512x512 пикселей (иконка для экрана загрузки)

## Как создать иконки

Можно использовать онлайн-генераторы:
- [PWA Icon Generator](https://www.pwa-builder.io/)
- [Favicon.io](https://favicon.io/)
- [App Icon Maker](https://appiconmaker.co/)

## Быстрый способ

Создайте простой квадратный PNG с фоном #4f46e5 и буквой "M" по центру.

---

## Структура проекта

```
├── index.html          # Главная страница с Hero + форма
├── thankyou.html       # Страница благодарности
├── styles.css          # Стили
├── app.js              # Логика приложения
├── manifest.json       # Манифест PWA
├── service-worker.js   # Оффлайн-функциональность
└── icons/              # Папка для иконок
    ├── icon-192.png
    └── icon-512.png
```

## Запуск

1. Запустите локальный сервер (PWA требует HTTPS или localhost):
   ```bash
   # Python
   python -m http.server 8000

   # Node.js
   npx serve
   ```

2. Откройте http://localhost:8000

3. Для тестирования PWA используйте Chrome DevTools → Application → Manifest
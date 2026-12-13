# Hollygraf Mobile

Мобільний додаток (iOS / Android) на базі [hollygraf.com.ua](https://hollygraf.com.ua/).

## Можливості

- **Каталог** — парсинг категорій і товарів з сайту (`window.__APP_DATA__` Weblium)
- **Зображення** — CDN сайту (`e-c.storage.googleapis.com`, `res2.weblium.site`)
- **Кошик** — локальне збереження (AsyncStorage)
- **Оформлення замовлення** — форма + SMS/дзвінок менеджеру
- **Кабінет дилера** — реєстрація/вхід (локально, до підключення бекенду)
- **i18n** — українська (за замовчуванням) + англійська для UI

## Стек

Expo SDK 52 · Expo Router · TypeScript · Zustand · expo-image · expo-localization

## Запуск

**Якщо ви не програміст** — читайте файл **`ЯК_ВІДКРИТИ_ДОДАТОК.md`** або двічі клацніть **`ЗАПУСК.bat`** у папці проєкту.

```bash
npm install
npm run start:tunnel
```

Відскануйте QR-код у **Expo Go** на телефоні.

## Архітектура

```
src/services/hollygrafApi.ts   # fetch + парсинг HTML сайту
src/services/webliumParser.ts  # extractAppData, normalizeImageUrl
src/store/                     # cart, auth (dealer), orders
src/i18n/                      # uk / en переклади UI
app/
  (tabs)/                      # Головна, Каталог, Кошик, Кабінет, Контакти
  category/[slug].tsx
  product/[slug].tsx
  checkout.tsx
  dealer/login.tsx | register.tsx
```

## Джерело даних

Сайт не має публічного REST API. Додаток завантажує HTML сторінок:

| Сторінка | Дані |
|----------|------|
| `/` | список категорій (nav) |
| `/shop/cat/{slug}` | категорія + товари |
| `/shop/{slug}` | картка товару |
| `/shop/cat/akcijni-propoziciyi` | акційні комплекти |

Кеш у памʼяті — 30 хв.

## Наступні кроки

1. Бекенд для замовлень і авторизації дилерів (замість локального сховища)
2. Push-сповіщення про статус замовлення
3. Англомовний контент каталогу (коли зʼявиться на сайті або в CMS)

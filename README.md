# 03-react-movies

Пошук фільмів через TMDB на React, TypeScript і Vite.

1. Встановіть залежності командою `npm ci`.
2. Скопіюйте `.env.example` у `.env.local` та вкажіть у `VITE_TMDB_TOKEN` значення API Read Access Token від TMDB без префікса Bearer.
3. Запустіть `npm run dev`.

Для перевірки використовуйте `npm run lint` та `npm run build`.
На Vercel додайте `VITE_TMDB_TOKEN` перед збіркою. Змінні з префіксом VITE_ потрапляють у клієнтський код.

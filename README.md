# SmartCity.AI — мониторинг дорожных дефектов

Учебный проект по веб-дизайну: фронтенд-версия хакатон-проекта SmartCity.AI, переписанная на Next.js App Router + TypeScript + Tailwind CSS.

**Демо:** https://smartcity-web.vercel.app

## Назначение

Система помогает дорожной службе Петропавловска (Северо-Казахстанская область) провести дефект дороги от фотографии до назначенного ремонта: фото → анализ ИИ (тип и серьёзность 1–5) → назначение бригады и срока → все дефекты на карте.

## Возможности

- **Обзор** (`/`): счётчики по статусам и просроченным дефектам, «Как это работает», последние события.
- **Каталог** (`/defects`): поиск, фильтры по категории, статусу и серьёзности, сортировка, сетка карточек, пустое состояние; модальное окно с формой «Назначить бригаду + срок»; список наблюдения со счётчиком в шапке.
- **Новый дефект** (`/new`): загрузка фото с предпросмотром и два демо-примера. Пример «выбоина»: ИИ находит выбоины и обводит их рамками. Пример «просадка в воде» и любое загруженное фото: «ИИ: дефекты не распознаны», тип и серьёзность выбирает человек. Валидация с доступными сообщениями об ошибках.
- **Карта** (`/map`): Leaflet + OpenStreetMap, цвет метки — серьёзность, легенда и список объектов рядом с картой.

> **Анализ ИИ в этой версии имитируется.** Ответ зависит от выбранного примера, а не от реальной модели. В полной версии проекта работает бэкенд на FastAPI и две модели YOLOv8.

Все дефекты на сайте — демо-данные (`src/data/defects.ts`), а не реальные записи городских служб. Состояние хранится в памяти (React context) и сбрасывается при перезагрузке страницы.

## Технологии

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 (тема построена на CSS custom properties из `src/app/globals.css`)
- Leaflet + react-leaflet (загружается только в браузере через `next/dynamic`)
- Шрифт Golos Text через `next/font`

## Локальный запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
npm run start    # запуск собранной версии
npm run lint
```

## Структура

```
src/
  app/            # маршруты: /, /defects, /new, /map, общий layout, globals.css
  components/     # Header, Footer, DefectCard, DefectFilters, DefectModal, ...
  context/        # DefectsContext: дефекты и список наблюдения
  data/           # типизированные демо-данные (interface Defect)
  lib/            # общие классы Tailwind для полей и кнопок
public/img/       # реальные фотографии: демо-снимок дороги и фото по категориям
```

## Фотографии

В интерфейсе нет нарисованных заглушек — везде настоящие снимки, они лежат в `public/img` и не подгружаются с чужих серверов:

| Файл | Что на фото | Источник | Лицензия |
| --- | --- | --- | --- |
| `img/road.jpg` | разбитая дорога с выбоинами и лужами, демо-снимок и пример для ИИ | `static/img/road.jpg` из Python-версии проекта | фото автора проекта |
| `img/defects/pothole.jpg` | выбоина в асфальте | [A pothole in Dilova Street in Kyiv](https://commons.wikimedia.org/wiki/File:A_pothole_in_Dilova_Street_in_Kyiv.jpg), Роман Рябенко | CC0 |
| `img/defects/alligator.jpg` | сетка трещин | [Damaged asphalt surface 5](https://commons.wikimedia.org/wiki/File:Damaged_asphalt_surface_5.jpg), Mateusz Konieczny | CC0 |
| `img/defects/long_crack.jpg` | продольная трещина | [Pavement Condition before Rehabilitation on US 4A near Castleton-1 VT](https://commons.wikimedia.org/wiki/File:Pavement_Condition_before_Rehabilitation_on_US_4A_near_Castleton-1_VT_(8600227047).jpg), FHWA | public domain |
| `img/defects/trans_crack.jpg` | поперечная трещина | [Damaged asphalt surface 1](https://commons.wikimedia.org/wiki/File:Damaged_asphalt_surface_1.jpg), Mateusz Konieczny | CC0 |
| `img/defects/crack.jpg` | трещины на мокром асфальте | [Cracked asphalt after rain at blue hour](https://commons.wikimedia.org/wiki/File:Cracked_asphalt_after_rain_at_blue_hour.jpg), W.carter | CC0 |
| `img/defects/other.jpg` | разрушенная кромка асфальта | [Damaged asphalt surface 3](https://commons.wikimedia.org/wiki/File:Damaged_asphalt_surface_3.jpg), Mateusz Konieczny | CC0 |
| `img/samples/water.jpg` | просадка у бордюра, залитая водой | фото из Python-версии проекта | фото автора проекта |

Снимки с Wikimedia Commons уменьшены до 960×600; демо-снимок дороги используется как есть (678×452), рамки детекции на нём рассчитаны в процентах и не зависят от размера экрана.

## Автор

Author: Arzumanyan Gevorg Gnelovich, group ISUUS-25-XX

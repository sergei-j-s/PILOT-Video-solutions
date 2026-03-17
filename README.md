# Запуск проекта

## Структура проекта

```
├── index.html          # Главная страница
├── api/
│   └── proxy-server.js # CORS-прокси для API
├── css/
│   └── style.css
├── js/
│   ├── fleet-table.js  # Таблица (обращается к прокси)
│   ├── hero-slider.js
│   ├── hero-video.js
│   └── lang-dropdown.js
└── images/
└── fonts/
```

---

## 1. Запуск CORS-прокси (`proxy-server.js`)

Прокси нужен, чтобы браузер мог получать данные с `pilot-gps.com` без ошибок CORS.

### Требования

- [Node.js](https://nodejs.org/) версии 14 или выше

### Запуск

```bash
node api/proxy-server.js
```

После запуска в терминале появится:

```
Fleet proxy running → http://localhost:3000/api/fleet
```

Прокси слушает на `http://localhost:3000/api/fleet` и проксирует запросы на:

```
https://pilot-gps.com/api/api.php?cmd=list&node=1
```

с Basic-авторизацией (`demo:demo`).

> **Важно:** прокси должен быть запущен **до** открытия страницы, иначе таблица флота не загрузится.

---

## 2. Открытие страницы

Запустить прокси, затем открыть `index.html` в браузере.

---

## Полный порядок запуска

```bash
# Запустить прокси (отдельный терминал)
node api/proxy-server.js
```

Затем открыть `index.html` в браузере.

# Express MVC Server with JWT, PUG & EJS

Учебный сервер на **Node.js + Express**, реализованный с использованием **MVC-архитектуры**, JWT-авторизации и HTML-шаблонизаторов **PUG** и **EJS**.

Проект демонстрирует работу middleware, REST API, JWT-аутентификации, role-based access control и серверного рендеринга HTML.

---

## ✨ Реализованный функционал

### 🏗 Архитектура

- **MVC-архитектура** с чётким разделением:
  - controllers
  - models (Mongoose / MongoDB Atlas)
  - routes
  - middlewares

### 🧩 Middleware-слой

- логирование HTTP-запросов (`morgan`)
- JWT-аутентификация через **httpOnly cookies**
- role-based access control (доступ к статьям только для `admin`)
- валидация данных пользователя с использованием `Joi`
- работа с cookies (theme)
- глобальный обработчик ошибок (`errorHandler`)

---

## 🔐 Авторизация (JWT)

- JWT генерируется при **регистрации** и **логине**
- JWT сохраняется в **httpOnly cookie**
- доступ к защищённым маршрутам осуществляется через middleware `jwtAuth`
- роль пользователя (`admin`) хранится **внутри JWT**
- проверка прав реализована через middleware `articleAccess`

---

## 🔁 REST API

### Auth

- `POST /api/auth/register` — регистрация пользователя + генерация JWT
- `POST /api/auth/login` — вход пользователя + генерация JWT
- `GET /api/auth/logout` — выход пользователя (очистка cookie)

### Users

- `GET /api/users` — получить всех пользователей
- `GET /api/users/:id` — получить пользователя по ID
- `POST /api/users` — создать пользователя
- `PUT /api/users/:id` — обновить пользователя
- `DELETE /api/users/:id` — удалить пользователя

> Все маршруты `/api/users` защищены JWT.

### Articles (только admin)

- `GET /api/articles` — отримати всі статті (підтримує проекцію через `?fields=`)
- `GET /api/articles/:id` — отримати статтю за ID
- `POST /api/articles` — створити одну статтю (**insertOne**)
- `POST /api/articles/bulk` — створити кілька статей (**insertMany**)
- `PATCH /api/articles/:id` — оновити одну статтю (**updateOne**)
- `PATCH /api/articles` — оновити кілька статей (**updateMany**)
- `PUT /api/articles/replace/:id` — замінити статтю (**replaceOne**)
- `DELETE /api/articles/:id` — видалити одну статтю (**deleteOne**)
- `DELETE /api/articles` — видалити кілька статей (**deleteMany**)

> Доступ дозволений **только пользователям с ролью `admin`**, указанной в JWT.

---

## 🆕 Детальний опис нових функцій MongoDB

В проект додано розширені можливості для керування даними у MongoDB Atlas через Mongoose.

### 1. Створення (Create)
- **`insertOne` (через `POST /api/articles`)**: Додає один документ.
  ```json
  // Request body:
  { "title": "Node.js Guide", "content": "Learn Express" }
  // Response (201):
  { "code": 201, "message": "Article created", "data": { ... } }
  ```
- **`insertMany` (через `POST /api/articles/bulk`)**: Додає масив документів.
  ```json
  // Request body:
  [{ "title": "A1", "content": "C1" }, { "title": "A2", "content": "C2" }]
  // Response (201):
  { "code": 201, "message": "Articles created", "data": [{...}, {...}] }
  ```

### 2. Оновлення (Update)
- **`updateOne` (через `PATCH /api/articles/:id`)**: Оновлює конкретні поля одного документа.
  ```json
  // Request body:
  { "title": "New Title" }
  // Response (200):
  { "code": 200, "message": "Article updated", "data": { "matchedCount": 1, ... } }
  ```
- **`updateMany` (через `PATCH /api/articles`)**: Оновлює групу документів за фільтром.
  ```json
  // Request body:
  { "filter": { "title": "Old" }, "update": { "title": "Updated" } }
  // Response (200):
  { "code": 200, "data": { "matchedCount": 5, "modifiedCount": 5, ... } }
  ```
- **`replaceOne` (через `PUT /api/articles/replace/:id`)**: Повністю замінює документ.
  ```json
  // Request body:
  { "title": "Replacement", "content": "New Content Only" }
  ```

### 3. Видалення (Delete)
- **`deleteOne` (через `DELETE /api/articles/:id`)**: Видаляє один документ.
- **`deleteMany` (через `DELETE /api/articles`)**: Видаляє документи за фільтром.
  ```json
  // Request body:
  { "filter": { "title": { "$regex": "test" } } }
  ```

### 4. Читання з проекцією (Projection)
- **`find` з проекцією (через `GET /api/articles?fields=...`)**:
  - `GET /api/articles?fields=title` — поверне тільки заголовки.
  - `GET /api/articles?fields=title,-_id` — поверне заголовки без ID.


### Protected

- `GET /api/profile` — защищённый маршрут (доступ только с валидным JWT)

---

## 🖥 HTML-интерфейс

- `/` — главная страница приложения
- `/users` — список пользователей (**PUG**)
- `/users/:userId` — детальная страница пользователя (**PUG**)
- `/articles` — список статей (**EJS**)
- `/articles/:articleId` — детальная страница статьи (**EJS**)

HTML-страницы рендерятся через `res.render(...)` и используют общий CSS (`styles.css`).

---

## 🎨 Статические ресурсы

- `/public/styles.css` — стили для HTML-страниц
- `/public/favicon.ico` — favicon

---

## 📘 Документация API

Swagger UI доступен по адресу:

👉 **http://localhost:3000/docs**

Документация соответствует текущей JWT-реализации (cookie-based auth).

---

## 🚀 Установка и запуск

```bash
npm install
npm start
```

После запуска:
- Сервер: http://localhost:3000
- Swagger: http://localhost:3000/docs

---

## 🗄 База даних (MongoDB Atlas)

У даній версії проекту дані зберігаються у **MongoDB Atlas**. Реалізовано підключення через бібліотеку **Mongoose**.

### Нове у Homework 66:
- **Конфігурація**: Підключення до бази даних винесено окремо у файл `config/db.js` для кращої модульності.
- **Читання даних**: Реалізовано маршрут `/articles` (EJS), який отримує дані безпосередньо з MongoDB Atlas та відображає їх на сторінці.

### Налаштування підключення:

1. Создайте кластер в [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Создайте файл `.env` на основе `.env.example`.
3. Вставьте вашу строку подключения в переменную `MONGODB_URI`.

### Модели данных (Mongoose):
- **User**: хранит `username`, `email`, `password` (hashed) и `role`.
- **Article**: хранит `title` и `content`.

---

```bash
project/
│
├── server.js                  # основной сервер (Express + JWT + Passport)
├── swagger.js                 # инициализация Swagger UI
├── swagger.yaml               # OpenAPI 3.0 описание API
├── package.json
├── .env                       # переменные окружения (не коммитится)
│
├── config/
│   ├── passport.js            # конфигурация Passport (Local Strategy)
│   └── db.js                  # конфігурація та підключення до MongoDB Atlas
│
├── controllers/               # бизнес-логика
│   ├── userController.js
│   └── articleController.js
│
├── middlewares/               # middleware
│   ├── logger.js              # логирование запросов
│   ├── validateUser.js        # Joi-валидация пользователя
│   ├── jwtAuth.js             # JWT middleware (cookie-based)
│   ├── articleAccess.js       # проверка роли admin
│   ├── ensureAuth.js          # Passport middleware (session check)
│   └── errorHandler.js        # глобальный обработчик ошибок
│
├── models/                    # Mongoose модели
│   ├── User.js
│   └── Article.js
│
├── routes/                    # Маршрутизация
│   ├── index.js               # Главный роутер (агрегатор всех путей)
│   ├── indexRoutes.js         # Главная страница /
│   ├── userRoutes.js          # API пользователей
│   ├── articleRoutes.js       # API статей (RBAC)
│   ├── themeRoutes.js         # Переключение темы
│   ├── authRoutes.js          # JWT аутентификация
│   ├── profileRoutes.js       # Защищенный профиль (JWT)
│   ├── passportAuthRoutes.js  # Passport аутентификация
│   └── protectedRoutes.js     # Защищенный маршрут (Sessions)
│
├── viewsRoutes/               # HTML-страницы (server-side rendering)
│   ├── userPages.js           # PUG pages
│   └── articlePages.js        # EJS pages
│
├── views/                     # шаблоны
│   ├── index.pug
│   ├── users.pug
│   ├── user.pug
│   ├── articles.ejs
│   └── article.ejs
│
└── public/                    # статические ресурсы
    ├── styles.css
    └── favicon.ico
```

## 🔐 Авторизация и доступ к API

В проекте реализовано **два механизма авторизации**, каждый из которых используется для своей задачи:

- **JWT (cookie-based)** — для REST API
- **Passport + Sessions** — для session-based авторизации и маршрута `/protected`

---

## 🔑 JWT-авторизация (REST API)

### Як працює JWT

- Аутентифікація реалізована за допомогою **JWT**
- JWT **не передається в заголовках**
- JWT зберігається в **httpOnly cookie (`token`)**
- Cookie автоматично відправляється браузером або Postman
- Перевірка токена виконується middleware `jwtAuth`
- Дані користувача (включно з роллю) зберігаються **всередині JWT**

---

### 📌 Доступ до REST API

#### Користувачі (`/api/users`)

- Потрібен **валідний JWT у cookie**
- Доступ дозволений **лише авторизованим користувачам**

#### Статті (`/api/articles`)

- Потрібен **валідний JWT у cookie**
- Додатково перевіряється **роль користувача**
- Доступ дозволений **лише користувачам з роллю `admin`**

> Перевірка ролі виконується middleware `articleAccess`.

---

### ❗ Можливі помилки (JWT)

- `401 Unauthorized` — JWT cookie відсутній або токен невалідний
- `403 Forbidden` — недостатньо прав доступу (роль не `admin`)

---

## 🔐 Passport-авторизація (Sessions)

Passport використовується для демонстрації **session-based авторизації**, відповідно до вимог технічного завдання.

### 🔑 Як працює Passport

- Використовується **Passport Local Strategy**
- Авторизація здійснюється через **email + password**
- Паролі зберігаються у вигляді **bcrypt hash**
- Після успішного логіну створюється **серверна сесія**
- Ідентифікатор сесії зберігається в **httpOnly cookie**
- Cookie має налаштування `httpOnly: true`, `secure: true` (у production), `sameSite: lax`.
- Дані сесій та користувачів також зберігаються у **MongoDB**.

---

## 🚀 ДЗ 67.1: Курсори та Агрегації в MongoDB

В цій частині проекту ми зосередилися на оптимізації роботи з великими обсягами даних за допомогою курсорів та отриманні статистичних даних через агрегаційні запити.

### 1. Використання курсорів (Cursors)
Замість того, щоб завантажувати всі документи в пам'ять сервера (у масив), ми використовуємо курсори для послідовного перебору документів. Це значно знижує використання RAM при роботі з великими колекціями.

- **Маршрут**: `GET /api/articles/cursor`
- **Логіка**: Створюється курсор `Article.model.find().cursor()`. Дані транслюються клієнту у форматі JSON у реальному часі ("streaming").
- **Технічна деталь**: Ми використовуємо подію `data` для запису кожного документа в потік відповіді (`res.write`).

#### Приклад запиту:
```bash
curl -X GET http://localhost:3000/api/articles/cursor -H "Cookie: token=YOUR_JWT_HERE"
```

### 2. Агрегаційні запити (Aggregation)
Для збору складної статистики ми використовуємо Pipeline агрегацій MongoDB.

- **Маршрут**: `GET /api/users/stats`
- **Логіка**: Групування користувачів за їх роллю (`role`) та підрахунок загальної кількості користувачів для кожної ролі.
- **Етапи агрегації**:
  1. `$group`: Групує за роллю, рахує кількість (`$sum: 1`) та збирає список email-ів (`$push`).
  2. `$project`: Форматує результат для зручного відображення (прибирає внутрішні ID, перейменовує поля).

#### Очікувана відповідь:
```json
{
  "code": 200,
  "data": [
    {
      "count": 1,
      "emails": ["admin@example.com"],
      "role": "admin"
    },
    {
      "count": 2,
      "emails": ["user1@test.com", "user2@test.com"],
      "role": "user"
    }
  ]
}
```

---

## 🧪 Як перевіряти проект

### 1. Перевірка API (Swagger)
Найкращий спосіб перевірити REST API — відкрити **Swagger UI**:
👉 [http://localhost:3000/docs](http://localhost:3000/docs)

Там можна протестувати реєстрацію, логін та CRUD операції для користувачів та статей.

### 2. Перевірка HTML-сторінок
Просто перейдіть у браузері на:
- Головна: [http://localhost:3000/](http://localhost:3000/)
- Користувачі (PUG): [http://localhost:3000/users](http://localhost:3000/users)
- Статті (EJS): [http://localhost:3000/articles](http://localhost:3000/articles)

### 3. Перевірка бази даних
Після виконання будь-яких операцій (реєстрація або створення статті) ви можете зайти в свій **MongoDB Atlas Dashboard** і побачити нові запіси в колекціях.

### 4. Перевірка авторизації
- Спробуйте зайти на `/api/articles` без логіну — ви отримаєте `401 Unauthorized`.
- Залогіньтесь через `/api/auth/login` (отримайте cookie) і спробуйте знову.
- Якщо ваша роль не `admin`, ви отримаєте `403 Forbidden` при спробі редагування статей.

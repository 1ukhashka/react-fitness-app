# 🏃‍♂️ FitTrack - Онлайн фітнес-трекер

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

Університетський проєкт з веб-програмування. Це повноцінний Full-Stack застосунок для відстеження фізичної активності, створений з використанням сучасного стека технологій та UI у стилі Glassmorphism.

## ✨ Ключові можливості

- **Каталог тренувань:** Перегляд доступних програм (Кардіо, Силове, Відновлення тощо).
- **Створення та видалення:** Повноцінний CRUD для управління власними тренуваннями.
- **Активне тренування:** Окрема сторінка з таймером зворотного відліку.
- **Дашборд:** Відображення загальної статистики та історії активності.
- **UI/UX:** Адаптивний дизайн (Mobile-first) зі скляними ефектами (Glassmorphism) та плавними анімаціями.

## 🛠 Технічний стек

- **Frontend:** React.js, React Router DOM, Tailwind CSS (v4), Vite.
- **Backend:** Node.js, Express.js.
- **База даних:** SQLite (через `better-sqlite3`).

## 🚀 Як запустити локально

### 1. Клонування репозиторію
\`\`\`bash
git clone https://github.com/1ukhashka/fitness-tracker.git
cd fitness-tracker
\`\`\`

### 2. Запуск Backend-сервера
Сервер автоматично створить файл бази даних `fitness.db` та заповнить його тестовими тренуваннями при першому запуску.
\`\`\`bash
cd server
npm install
npm run dev
\`\`\`
*Сервер запуститься на http://localhost:5000*

### 3. Запуск Frontend-клієнта
Відкрийте новий термінал і виконайте:
\`\`\`bash
cd client
npm install
npm run dev
\`\`\`
*Клієнт буде доступний за адресою http://localhost:5173*
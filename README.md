cat > README.md << 'EOF'
# Playwright tests для playwright.dev

Автоматические UI-тесты на Playwright, которые проверяют сайт [playwright.dev](https://playwright.dev/).

## Что проверяется

1. Наличие ожидаемых текстов на главной странице.
2. Работа с поиском: открытие окна поиска, ввод запроса и проверка результатов.
3. Переход со главной страницы на страницу документации.

## Установка

    npm install
    npx playwright install

## Запуск тестов

    npm test

## Результат

![Тесты пройдены](screenshots/passed.png)
EOF
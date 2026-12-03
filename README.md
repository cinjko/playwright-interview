# Playwright interview

## Структура

```
comment-app/   — сторінка з формою коментаря (/comment)
stub-app/      — заглушка
e2e/           — Playwright-тести
```

## Хости

| Проєкт | Локально | У Codespaces |
| --- | --- | --- |
| `comment-app` | http://localhost:3000/comment | `https://<назва-codespace>-3000.app.github.dev/comment` |
| `stub-app` | http://localhost:3001 | `https://<назва-codespace>-3001.app.github.dev` |

У Codespaces адресу порту видно на вкладці **Ports**.

## Завдання 1

Запусти тести.

## Завдання 2

Підключи другий проєкт `stub-app`: тести з `e2e/tests/stub` мають запускатися разом з іншими тестами.

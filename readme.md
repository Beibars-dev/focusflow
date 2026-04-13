Details
URL: http://localhost:3000
Credentials: demo / demo@test.com / demo123

# Все пользователи
sqlite3 focusflow.db "SELECT * FROM users;"
# Данные конкретного юзера (полностью)
sqlite3 focusflow.db "SELECT data FROM user_data WHERE user_id=2;"
# Все таблицы
sqlite3 focusflow.db ".tables"
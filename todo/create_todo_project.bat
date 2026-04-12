@echo off
echo Creating Fullstack To-Do Project Structure...

REM Root folder
mkdir todo-fullstack
cd todo-fullstack

REM =====================
REM Server (Node + Express)
REM =====================
mkdir server
cd server

mkdir src
mkdir src\routes

type nul > package.json
type nul > .env
type nul > src\app.js
type nul > src\db.js
type nul > src\routes\todos.js

cd ..

REM =====================
REM Client (React + Vite)
REM =====================
mkdir client
cd client

mkdir src
mkdir src\components

type nul > package.json
type nul > vite.config.js
type nul > src\main.jsx
type nul > src\App.jsx
type nul > src\api.js
type nul > src\components\TodoForm.jsx
type nul > src\components\TodoList.jsx
type nul > src\components\FilterBar.jsx

cd ..

echo.
echo ✅ Project structure created successfully!
echo.
echo Next steps:
echo 1. cd server  ^&^& npm install
echo 2. cd client  ^&^& npm create vite@latest .
echo.
pause

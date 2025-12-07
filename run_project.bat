@echo off
echo Checking for Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in your PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b
)

echo Installing Backend Dependencies...
cd backend
call npm install
cd ..

echo Installing Frontend Dependencies...
cd frontend
call npm install
cd ..

echo Starting Servers...
echo Starting Backend on port 5000...
start "LegalHub Backend" cmd /k "cd backend && npm start"

echo Starting Frontend on port 3000...
start "LegalHub Frontend" cmd /k "cd frontend && npm run dev"

echo Done! The application should open in your browser shortly at http://localhost:3000
pause

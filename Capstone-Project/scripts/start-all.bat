@echo off
REM Starts the Capstone backend on Windows. Each service opens in its own window - close the window to stop it.
REM Needs: Java 17+, MySQL running, Docker Desktop running (for Kafka).
cd /d "%~dp0.."
echo Starting Kafka...
docker compose up -d
timeout /t 10 /nobreak >nul
start "eureka-server" cmd /k "cd eureka-server && mvnw.cmd spring-boot:run"
timeout /t 25 /nobreak >nul
start "student-service" cmd /k "cd student-service && mvnw.cmd spring-boot:run"
start "course-service" cmd /k "cd course-service && mvnw.cmd spring-boot:run"
start "marks-service" cmd /k "cd marks-service && mvnw.cmd spring-boot:run"
timeout /t 40 /nobreak >nul
start "api-gateway" cmd /k "cd api-gateway && mvnw.cmd spring-boot:run"
echo.
echo Backend is starting. In about a minute open a NEW terminal:  cd frontend ^&^& npm install ^&^& npm run dev

@echo off
REM Opens one window per service. Wait until all services are UP at http://localhost:8761
start "eureka-server" cmd /k "cd eureka-server && mvnw.cmd spring-boot:run"
timeout /t 25 /nobreak > NUL
start "student-service" cmd /k "cd student-service && mvnw.cmd spring-boot:run"
start "course-service" cmd /k "cd course-service && mvnw.cmd spring-boot:run"
start "marks-service" cmd /k "cd marks-service && mvnw.cmd spring-boot:run"
start "api-gateway" cmd /k "cd api-gateway && mvnw.cmd spring-boot:run"

@echo off
REM Opens one window per service. Each service opens on its own port: 8081, 8082, 8083.
start "student-service" cmd /k "cd student-service && mvnw.cmd spring-boot:run"
start "course-service" cmd /k "cd course-service && mvnw.cmd spring-boot:run"
start "marks-service" cmd /k "cd marks-service && mvnw.cmd spring-boot:run"

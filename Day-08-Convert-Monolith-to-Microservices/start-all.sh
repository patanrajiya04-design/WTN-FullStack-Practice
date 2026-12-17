#!/bin/bash
# Starts every service in the background. Logs go to the logs/ folder.
# Each service opens on its own port: 8081, 8082, 8083.
cd "$(dirname "$0")"
mkdir -p logs
echo "Starting student-service ..."
(cd student-service && ./mvnw spring-boot:run > ../logs/student-service.log 2>&1 &)
echo "Starting course-service ..."
(cd course-service && ./mvnw spring-boot:run > ../logs/course-service.log 2>&1 &)
echo "Starting marks-service ..."
(cd marks-service && ./mvnw spring-boot:run > ../logs/marks-service.log 2>&1 &)
echo "All started. Wait about 40 seconds, then open http://localhost:8081/students"
echo "To stop everything run: ./stop-all.sh"

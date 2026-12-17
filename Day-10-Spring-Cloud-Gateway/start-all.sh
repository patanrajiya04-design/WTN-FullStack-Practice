#!/bin/bash
# Starts every service in the background. Logs go to the logs/ folder.
# Wait until all services are UP at http://localhost:8761
cd "$(dirname "$0")"
mkdir -p logs
echo "Starting eureka-server ..."
(cd eureka-server && ./mvnw spring-boot:run > ../logs/eureka-server.log 2>&1 &)
sleep 25   # let Eureka come up first
echo "Starting student-service ..."
(cd student-service && ./mvnw spring-boot:run > ../logs/student-service.log 2>&1 &)
echo "Starting course-service ..."
(cd course-service && ./mvnw spring-boot:run > ../logs/course-service.log 2>&1 &)
echo "Starting marks-service ..."
(cd marks-service && ./mvnw spring-boot:run > ../logs/marks-service.log 2>&1 &)
echo "Starting api-gateway ..."
(cd api-gateway && ./mvnw spring-boot:run > ../logs/api-gateway.log 2>&1 &)
echo "All started. Open http://localhost:8761 and wait until every service shows UP."
echo "To stop everything run: ./stop-all.sh"

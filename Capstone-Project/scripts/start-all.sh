#!/bin/bash
# Starts the whole Capstone backend (Mac / Linux). Needs: Java 17+, MySQL running, Docker (for Kafka).
# Usage:  bash scripts/start-all.sh      (stop everything later with: bash scripts/stop-all.sh)
cd "$(dirname "$0")/.." || exit 1
ROOT=$(pwd); LOGS="$ROOT/logs"; mkdir -p "$LOGS"

echo "1/6  Starting Kafka (Docker)..."
docker compose up -d || { echo "Docker is not running. Start Docker Desktop and try again."; exit 1; }
sleep 8

start() {   # start <folder> <port>
  echo "     starting $1 on port $2 ..."
  (cd "$ROOT/$1" && nohup ./mvnw -q spring-boot:run > "$LOGS/$1.log" 2>&1 &)
}
wait_for() { # wait_for <url> <name>
  for i in $(seq 1 60); do curl -s -o /dev/null "$1" && { echo "     $2 is up"; return; }; sleep 3; done
  echo "     $2 did not start - see logs/$2.log"
}

echo "2/6  Eureka server";    start eureka-server 8761;   wait_for http://localhost:8761 eureka-server
echo "3/6  Student service";  start student-service 8081
echo "4/6  Course service";   start course-service 8082
echo "5/6  Marks service";    start marks-service 8083
sleep 20
echo "6/6  API gateway";      start api-gateway 8080;     wait_for http://localhost:8080/actuator/health api-gateway

echo
echo "Backend ready. Wait about 30 seconds so the gateway learns the service addresses, then:"
echo "   cd frontend && npm install && npm run dev      ->  http://localhost:5173"
echo "   Eureka dashboard  http://localhost:8761"
echo "   Logs are in the 'logs' folder."

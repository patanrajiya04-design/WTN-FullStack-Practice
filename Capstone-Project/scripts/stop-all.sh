#!/bin/bash
# Stops the Capstone services (Mac / Linux) by their ports, then Kafka.
cd "$(dirname "$0")/.." || exit 1
for port in 8080 8081 8082 8083 8761; do
  pid=$(lsof -ti tcp:$port -sTCP:LISTEN)
  [ -n "$pid" ] && kill $pid && echo "stopped the service on port $port"
done
docker compose down

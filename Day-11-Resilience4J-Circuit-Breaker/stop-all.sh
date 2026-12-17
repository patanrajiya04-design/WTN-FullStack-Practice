#!/bin/bash
# Stops the services started by start-all.sh
pkill -f "eureka-server.*spring-boot" 2>/dev/null
pkill -f "student-service.*spring-boot" 2>/dev/null
pkill -f "course-service.*spring-boot" 2>/dev/null
pkill -f "marks-service.*spring-boot" 2>/dev/null
pkill -f "api-gateway.*spring-boot" 2>/dev/null
echo stopped

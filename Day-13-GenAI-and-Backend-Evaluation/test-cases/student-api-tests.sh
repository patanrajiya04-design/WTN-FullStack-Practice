# Usage: bash student-api-tests.sh [host:port]   (default localhost:8081, student-service must be running)
S=$(date +%s); B=${1:-localhost:8081}; H='Content-Type: application/json'; pass=0; fail=0
t(){ id=$1; desc=$2; exp=$3; shift 3; got=$(curl -s -o /dev/null -w '%{http_code}' -m 10 "$@"); r=FAIL; [ "$got" = "$exp" ] && r=PASS; [ $r = PASS ] && pass=$((pass+1)) || fail=$((fail+1)); printf '%s | %s | expected %s | got %s | %s\n' "$id" "$desc" "$exp" "$got" "$r"; }
t TC01 "List all students" 200 $B/students
t TC02 "Get existing student 1" 200 $B/students/1
t TC03 "Get student that does not exist (999)" 404 $B/students/999
t TC04 "Create a valid student" 201 -X POST $B/students -H "$H" -d '{"studentName":"Test One","department":"IT","email":"tc04-'$S'@example.com"}'
t TC05 "Create with duplicate email" 409 -X POST $B/students -H "$H" -d '{"studentName":"Test Two","department":"IT","email":"tc04-'$S'@example.com"}'
t TC06 "Create with blank name" 400 -X POST $B/students -H "$H" -d '{"studentName":"","department":"IT","email":"tc06@example.com"}'
t TC07 "Create with invalid email" 400 -X POST $B/students -H "$H" -d '{"studentName":"Test","department":"IT","email":"not-an-email"}'
t TC08 "Create with missing department" 400 -X POST $B/students -H "$H" -d '{"studentName":"Test","email":"tc08@example.com"}'
t TC09 "Create with malformed JSON" 400 -X POST $B/students -H "$H" -d '{"studentName": '
t TC10 "Update student 1 name" 200 -X PUT $B/students/1 -H "$H" -d '{"studentName":"Rajiya Patan","department":"CSE","email":"rajiya@example.com"}'
t TC11 "Update a student that does not exist" 404 -X PUT $B/students/999 -H "$H" -d '{"studentName":"X","department":"IT","email":"x@example.com"}'
t TC12 "Delete a student that does not exist" 404 -X DELETE $B/students/999
t TC13 "Id is not a number" 400 $B/students/abc
t TC14 "Create ignores a client-supplied id" 201 -X POST $B/students -H "$H" -d '{"studentId":1,"studentName":"Id Hacker","department":"IT","email":"tc14-'$S'@example.com"}'
echo "PASS=$pass FAIL=$fail"

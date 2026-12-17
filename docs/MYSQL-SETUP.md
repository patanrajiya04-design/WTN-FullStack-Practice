# MySQL setup guide (Windows and Mac)

Every day from Day 02 onwards stores its data in **MySQL**. Install it once.

## 1. Install MySQL Server and Workbench

### Windows
1. Download **MySQL Installer** from <https://dev.mysql.com/downloads/installer/> (the larger "web community" or full installer is fine).
2. Run it and choose **Custom**, then select **MySQL Server 8.x** and **MySQL Workbench 8.x**.
3. On the "Accounts and Roles" screen, set a **root password**. Write it down, because the projects need it.
4. Keep the default port `3306` and finish. Leave "Start MySQL Server at system startup" ticked.

### Mac
1. Download the **DMG** from <https://dev.mysql.com/downloads/mysql/> and install it. Set a root password when asked.
2. Download **MySQL Workbench** from <https://dev.mysql.com/downloads/workbench/>.

## 2. Check that it works
1. Open **MySQL Workbench**.
2. Click the local connection (`Local instance MySQL80`, user `root`), enter your password.
3. You should see an empty query window. Run: `SELECT VERSION();`

## 3. Tell the project your password
Open `src/main/resources/application.properties` in the day's folder and set the same password:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```
The database `studentdb` is created automatically by the app, so you do not have to create it.

## 4. Show the data at the evaluation
In Workbench open a new query tab (**File > New Query Tab**) and run:
```sql
USE studentdb;
SELECT * FROM students;
```
Run it again after calling POST, PUT or DELETE in Postman to show the table changing.

## Common problems
| Message | Cause and fix |
|---|---|
| `Access denied for user 'root'` | The password in `application.properties` is wrong. |
| `Communications link failure` | MySQL is not running. Windows: open *Services*, start **MySQL80**. Mac: *System Settings > MySQL > Start*. |
| `Unknown database 'studentdb'` | Make sure the URL contains `createDatabaseIfNotExist=true` (it already does). |
| `Port 3306 is already in use` | Another MySQL is running. Stop it, or change the port in the URL. |

## No installer? Use Docker instead (optional)
```bash
docker run -d --name wtn-mysql -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 mysql:8
```
The password is then `root`, which is already the default in the projects.

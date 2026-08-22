# 📌 Smart e-Gram Panchayat Portal — Important Notes

Ye file poore project ka quick-reference hai — setup, daily run commands, credentials, aur troubleshooting sab yahan hai. Isse project folder mein hi rakho.

---

## 📁 Project Location
```
C:\panchayat-portal\panchayat-portal\
├── backend\      → Spring Boot (Java)
├── frontend\     → React
└── database\     → schema.sql
```

---

## 🔑 Important Credentials

| Item | Value |
|---|---|
| MySQL root password | `kunal123` |
| MySQL host/port | `127.0.0.1:3306` |
| MySQL service | Runs as Windows Service automatically (mysqld.exe), **XAMPP Start button not needed** |
| Backend port | `8081` (changed from default 8080 due to conflict) |
| Frontend port | `3000` |
| Database name | `panchayat_portal` |

---

## ⚙️ Tools Installed & Paths

| Tool | Path |
|---|---|
| Maven | `C:\maven\apache-maven-3.9.16\bin` (added to PATH) |
| Java | JDK 21 (`C:\Program Files\Java\jdk-21`) |
| MySQL | via XAMPP (`C:\xampp\mysql`) but running as separate Windows Service |
| Node.js | v24.13.0 |

---

## 🚀 DAILY RUN COMMANDS (Every time you want to use the project)

### 1. MySQL
✅ **Nothing to do** — MySQL runs automatically as a Windows Service in the background. No need to open XAMPP Control Panel.

### 2. Start Backend (Terminal 1)
```powershell
cd C:\panchayat-portal\panchayat-portal\backend
mvn spring-boot:run
```
Wait for: `Started EgramPanchayatPortalApplication in X seconds`

### 3. Start Frontend (Terminal 2 — new window)
```powershell
cd C:\panchayat-portal\panchayat-portal\frontend
npm start
```
Wait for: `Compiled successfully!`

### 4. Open in browser
```
http://localhost:3000
```

---

## 🛑 How to Stop / Shutdown properly

1. Click on Frontend terminal → `Ctrl + C` → press `Y` if asked
2. Click on Backend terminal → `Ctrl + C` → press `Y` if asked
3. Close other windows (browser, VS Code, Workbench) normally
4. Shutdown Windows — MySQL service handles itself, no action needed

---

## 🐛 Common Errors & Fixes (already faced during setup)

### "Port 8080 already in use"
Backend port was changed to `8081` in:
```
backend\src\main\resources\application.properties
```
```properties
server.port=8081
```
Frontend's `src\services\api.js` was updated to match:
```javascript
baseURL: 'http://localhost:8081/api',
```

### "Port 3000 already in use" / old "Index of /" page showing
Some old process was stuck holding port 3000. Fix used:
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID_shown> /F
```
Then re-run `npm start` and open a **fresh browser tab**.

### iText7 compile errors (`package com.itextpdf.kernel.color does not exist`)
Fixed import statements in:
```
backend\src\main\java\com\panchayat\controller\PdfReportController.java
```
Changed:
- `com.itextpdf.kernel.color` → `com.itextpdf.kernel.colors`
- `com.itextpdf.layout.property` → `com.itextpdf.layout.properties`

### Maven "Could not resolve dependencies" / host not found
Was actually an internet/DNS issue, not Maven config. Fixed by:
```powershell
ipconfig /flushdns
```
(Also check Cloudflare WARP VPN isn't interfering.)

### MySQL Workbench "unconnected" tab issue
`schema.sql` needs to be opened/pasted inside the **connected** query tab (the one showing your saved connection name), not a fresh "unconnected" tab.

### XAMPP MySQL "shutdown unexpectedly" when clicking Start
This happens because MySQL is **already running** as a separate Windows Service (`mysqld.exe`) on port 3306. XAMPP's own MySQL can't start because the port is taken — but that's fine, the already-running service is sufficient. **Don't use XAMPP's MySQL Start button** — just leave it alone.

---

## 🔐 Default Login (if seeded via schema.sql)
```
Username: admin
Password: Admin@123
```
⚠️ This seeded password hash is a placeholder — if it doesn't work, register a fresh Admin/Sarpanch account using the "Register" page in the app instead.

---

## 📋 Features Built
- Sarpanch / Admin / Staff Login (JWT secured)
- Citizen Registration & Login
- Complaint Management (file, track, admin status updates)
- Birth / Death Certificate Requests (apply, approve, auto-generate certificate number)
- Tax Payment (create record + simulated payment + transaction ID)
- Village Notice Board (public view + admin post/delete)
- Admin Dashboard (live stats)
- PDF Report Generation (downloadable summary report)
- SMS/Email notification service (stub — needs real API key for production)

## 🔜 Still Needs (for production use)
- Real SMS integration (Twilio / MSG91) — plug into `NotificationService.java`
- Real payment gateway (Razorpay / PayU) — replace simulated payment in `TaxController.java`
- File upload support (e.g. complaint photos, certificate documents)
- Change `jwt.secret` and all default credentials before deploying live

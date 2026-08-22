# 🏛️ Smart e-Gram Panchayat Portal

Full-stack web portal for Gram Panchayat digital services.
**Tech Stack:** React + Spring Boot + MySQL + JWT

## ✅ Features Implemented
- Sarpanch / Admin / Staff Login (JWT secured, role-based)
- Citizen Registration & Login
- Complaint Management (file, track, admin status updates)
- Birth / Death Certificate Requests (apply, approve, auto-generate certificate number)
- Tax Payment (create tax record + simulate payment + transaction ID)
- Village Notice Board (public view + admin post/delete)
- SMS/Email Notification service (stub — plug your provider's API key)
- Admin Dashboard (live stats: citizens, complaints, certificates, tax collected)
- PDF Report Generation (downloadable summary report via iText)

---

## 📁 Project Structure
```
panchayat-portal/
├── backend/          → Spring Boot REST API (Java 17, Maven)
├── frontend/          → React app
└── database/
    └── schema.sql     → MySQL schema + seed data
```

---

## 🗄️ Step 1: Database Setup (MySQL)

1. Make sure MySQL Server is installed and running.
2. Run the schema file:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   This creates the `panchayat_portal` database with all tables and a default admin user.

---

## ⚙️ Step 2: Backend Setup (Spring Boot)

**Requirements:** Java 17+, Maven 3.8+

1. Open `backend/src/main/resources/application.properties` and update:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   jwt.secret=SomeLongRandomSecretString
   spring.mail.username=your-email@gmail.com
   spring.mail.password=your-app-password
   sms.provider.api-key=YOUR_SMS_API_KEY
   ```
2. Run the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. Backend will start at: **http://localhost:8080**

### Key API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Login (citizen or staff) |
| POST | `/api/auth/register/citizen` | Citizen registration |
| POST | `/api/auth/register/staff` | Sarpanch/Admin/Staff registration |
| POST | `/api/complaints` | File a complaint (citizen) |
| GET | `/api/complaints/my` | My complaints (citizen) |
| GET | `/api/complaints` | All complaints (admin) |
| PUT | `/api/complaints/{id}/status` | Update complaint status (admin) |
| POST | `/api/certificates` | Request certificate (citizen) |
| PUT | `/api/certificates/{id}/status` | Approve/Issue certificate (admin) |
| POST | `/api/tax` | Create tax record |
| POST | `/api/tax/{id}/pay` | Pay tax (simulated) |
| GET/POST | `/api/notices/public/all`, `/api/notices` | Notice board |
| GET | `/api/admin/dashboard` | Dashboard stats (admin) |
| GET | `/api/reports/summary` | Download PDF report (admin) |

---

## 💻 Step 3: Frontend Setup (React)

**Requirements:** Node.js 18+

```bash
cd frontend
npm install
npm start
```
Frontend will start at: **http://localhost:3000**

---

## 🔑 Default Admin Login
```
Username: admin
Password: Admin@123
```
> ⚠️ The seeded password hash in `schema.sql` is a placeholder. To generate your own BCrypt hash,
> register a new Admin/Sarpanch account via `POST /api/auth/register/staff` (recommended),
> or use an online BCrypt generator and replace the hash in the `users` table.

---

## 📌 Notes / Next Steps for Production
- **SMS/Email**: `NotificationService.java` has a working Email sender (Spring Mail/SMTP) and a stub for SMS — plug in Twilio/MSG91/TextLocal API calls in `sendSms()`.
- **Payment Gateway**: `TaxController.payTax()` currently *simulates* payment. Integrate Razorpay/PayU/Paytm for real transactions.
- **File uploads** (e.g. complaint photos, certificate proof documents) are not yet implemented — can be added using `MultipartFile` in Spring Boot + S3/local storage.
- **Password reset / OTP verification** flows can be added using the notification service.
- Change `jwt.secret` and all default credentials before deploying to production.

---

## 🧪 Quick Test Flow
1. Register a Citizen → Login → File a complaint / request certificate / pay tax.
2. Register a Sarpanch/Admin → Login → Go to Admin Dashboard → update complaint/certificate status → post a notice → download PDF report.

🏥 HealthCare Management System

The HealthCare Management System is a full-stack web application designed to simplify hospital operations with role-based dashboards for patients and administrators.
It features appointment scheduling, doctor availability tracking, attendance management, and complete medical record access, built using:

Frontend (Angular) – modern, responsive UI

Backend (Spring Boot + Java) – secure APIs and business logic

PostgreSQL – reliable and scalable database management

📁 Project Structure
healthCare-app/
├─ healthCare-frontend/   # Angular frontend (UI)
├─ healthCare-backend/    # Spring Boot backend (API server)
├─ .gitignore
└─ README.md

🚀 Features

👨‍⚕️ Role-based login – Separate dashboards for Admin and Patients

📅 Appointment Scheduling – Patients can book appointments based on real-time doctor availability

🩺 Medical Records Access – Patients can view diagnosis history, prescriptions, and past visits

🕒 Doctor Attendance & Shift Tracking – Admin can mark attendance, start shifts, and manage schedules

🛫 Leave Management – Doctors can apply for leaves; patients can view doctor availability

📊 Admin Dashboard – Real-time view of appointments, timings, and patient history

⚡ RESTful Architecture – Clean & secure communication between frontend and backend

🛡️ PostgreSQL Integration – Secure, scalable, ACID-compliant database

🛠️ Technologies Used
| Layer           | Technology                     |
| --------------- | ------------------------------ |
| Frontend        | Angular, TypeScript            |
| Backend         | Spring Boot, Java              |
| Database        | PostgreSQL                     |
| Communication   | REST API                       |
| Authentication  | JWT / Session (as implemented) |
| Version Control | Git + GitHub                   |

🧰 Prerequisites

Ensure the following are installed on your system:

Node.js
 (v16+ recommended)

Angular CLI

Java 17+

PostgreSQL

Git

🛠️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/amritanshbhushan/HealthCare.git
cd HealthCare

2️⃣ Backend Setup (Spring Boot + PostgreSQL)
cd healthCare-backend

✔ Configure your database in application.properties:
spring.datasource.url=jdbc:postgresql://localhost:5432/Health_Care
spring.datasource.username=postgres
spring.datasource.password=password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

✔ Build & Run Backend:
mvn clean install
mvn spring-boot:run


👉 Backend runs at: http://localhost:8080

3️⃣ Frontend Setup (Angular)
cd ../healthCare-frontend
npm install
ng serve


👉 Frontend runs at: http://localhost:4200

📡 API Reference (Sample)
GET — Doctor Availability
GET /api/doctors/availability

POST — Book Appointment
POST /api/appointments/book


Request Body:

{
  "patientId": 12,
  "doctorId": 7,
  "appointmentDate": "2025-01-20"
}

🧪 Development Workflow
✔ Run Backend
cd healthCare-backend
mvn spring-boot:run

✔ Run Frontend
cd healthCare-frontend
ng serve


📌 Open in browser:
👉 http://localhost:4200

📦 Deployment Tips

Use Docker for easy backend deployment

Host Angular app on Netlify / Vercel / Firebase

Use GitHub Actions or GitLab CI/CD for automation

Configure environment variables in production:

Database URL

Credentials

JWT Secret

🔑 Environment Variables

Create a file named .env or use system environment variables:

Variable	Description
DB_URL	PostgreSQL URL
DB_USERNAME	Database username
DB_PASSWORD	Database password
JWT_SECRET	Token signing key
🧱 Best Practices

Do NOT commit sensitive info (passwords, secrets)

Use .gitignore to avoid pushing /node_modules, /dist, and config files

Create feature branches for new modules

Use meaningful commit messages and PR reviews

📜 License

This project is for learning and demonstration purposes.
You are free to use, modify, and distribute it with attribution.

👨‍💻 Author

Amritansh Bhushan
Full-Stack Developer | Java • Angular • Cloud

💡 Future Enhancements

👤 Patient profile management

📂 Upload & view prescriptions and medical documents

📲 Push/email notifications for appointments

📈 Analytics dashboard for hospital administration

🔔 Real-time doctor availability using WebSockets
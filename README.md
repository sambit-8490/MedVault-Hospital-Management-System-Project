# MedVault — Hospital Management System

A full-stack MERN application for managing hospitals, appointments, lab tests, prescriptions, and billing.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB |
| Auth | JWT |
| Containerization | Docker + Docker Compose |

---

## Project Structure

```
MedVault/
├── Backend/
│   ├── app.js
│   ├── seedAdmin.js
│   ├── seedHospitals.js
│   ├── models/
│   ├── routes/
│   ├── helpers/
│   ├── utils/
│   └── public/uploads/
├── Frontend/
│   ├── src/
│   │   └── components/
│   └── index.html
└── docker-compose.yml
```

---

## Roles

| Role | Description |
|------|-------------|
| Admin | Manages users, hospitals, approvals |
| Hospital | Manages appointments, prescriptions, billing |
| Patient | Books appointments, views reports |
| Lab | Uploads lab test reports |

---

## Getting Started

### Prerequisites
- Docker
- Docker Compose

### 1. Clone the repository
```bash
git clone https://github.com/your-username/MedVault.git
cd MedVault
```

### 2. Create environment file
Create `Backend/.env`:
```env
PORT=5000
CONNECTION_STRING=mongodb://mongo:27017/
API_URL=/api/v1
JWT_SECRET=your_jwt_secret_here
```

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Build and run
```bash
docker-compose up --build -d
```

### 4. Seed the database
```bash
# Seed admin user
docker exec -it medvault_backend node seedAdmin.js

# Seed 15 hospitals
docker exec -it medvault_backend node seedHospitals.js
```

### 5. Access the app
| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |

---

## Default Credentials

### Admin
| Field | Value |
|-------|-------|
| Email | admin@gmail.com |
| Password | admin#2387 |

### Hospitals (all 15)
| Field | Value |
|-------|-------|
| Password | hospital#1234 |
| Emails | apollo@hospital.com, fortis@hospital.com, aiims@hospital.com, manipal@hospital.com, narayana@hospital.com, max@hospital.com, kokilaben@hospital.com, lilavati@hospital.com, medanta@hospital.com, wockhardt@hospital.com, rubyhall@hospital.com, jaslok@hospital.com, sankara@hospital.com, breachcandy@hospital.com, cmc@hospital.com |

---

## API Routes

| Resource | Base Path |
|----------|-----------|
| Users | `/api/v1/users` |
| Hospitals | `/api/v1/hospital` |
| Appointments | `/api/v1/appointment` |
| Lab Tests | `/api/v1/labtest` |
| Prescriptions | `/api/v1/prescription` |
| Billing | `/api/v1/billing` |
| Feedback | `/api/v1/feedback` |

---

## Docker Services

| Service | Container | Port |
|---------|-----------|------|
| Frontend | medvault_frontend | 5173 |
| Backend | medvault_backend | 5000 |
| MongoDB | medvault_mongo | 27017 |

### Useful Docker commands
```bash
# View logs
docker logs medvault_backend
docker logs medvault_frontend

# Restart a service
docker-compose restart backend

# Stop all services
docker-compose down

# Rebuild after code changes
docker-compose up --build -d

# Copy file into container
docker cp <file> medvault_backend:/app/<file>
```

---

## File Uploads

Lab reports are stored in `Backend/public/uploads/` and served statically at `/public/uploads/<filename>`.

Uploaded files persist across container restarts via the `uploads_data` Docker volume.

---

## Health Check

```bash
curl http://localhost:5000/health
# {"status":"ok"}
```

---

## Reset Password

Users can reset their password via security questions at `/reset_password`.

---

## License

ISC

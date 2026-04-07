# Virtual Laboratory Session Management System
**Case Study — Smart Record Validation and Update System**

## Domain
Virtual Laboratory Session Management — Search and update lab session records using **Session ID** and **Student ID**. Fields (`experimentSlot`, `labModule`) may be modified **only when session status is `scheduled`**.

---

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Validation | express-validator (server) + custom JS (client) |
| Sessions | express-session + cookie-parser |
| API | RESTful (POST /search, PUT /update) |

---

## Project Structure
```
virtual-lab/
├── backend/
│   ├── models/
│   │   └── LabSession.js          # MongoDB schema
│   ├── routes/
│   │   └── sessions.js            # POST /search, PUT /update/:id
│   ├── middleware/
│   │   └── validation.js          # express-validator rules
│   ├── server.js                  # Express app + MongoDB connect
│   ├── seed.js                    # Insert 5 sample records
│   └── .env                       # Environment config
└── frontend/
    └── src/
        ├── pages/
        │   ├── HomePage.js         # Landing page with sample data table
        │   ├── SearchPage.js       # Dual-ID search form (client + server validation)
        │   ├── RecordDetailPage.js # Full record + conditional update form
        │   ├── SuccessPage.js      # Shown after successful update
        │   └── FailurePage.js      # Shown when update blocked/not found
        ├── App.js                  # Router setup + Navbar
        └── index.css               # Dark tech design system
```

---

## Setup & Run

### 1. Prerequisites
- Node.js >= 18
- MongoDB running locally (`mongod`) OR MongoDB Atlas URI

### 2. Backend Setup
```bash
cd backend
npm install
# Edit .env if needed (set MONGO_URI)
node seed.js        # populate sample data
npm start           # runs on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start           # runs on http://localhost:3000
```

---

## Sample Records (after seeding)

| Session ID   | Student ID  | Status    | Update Allowed |
|--------------|-------------|-----------|----------------|
| SESS-AB1234  | STU-10001   | scheduled | ✅ Yes         |
| SESS-CD5678  | STU-10002   | scheduled | ✅ Yes         |
| SESS-EF9012  | STU-10003   | completed | ❌ No          |
| SESS-GH3456  | STU-10004   | cancelled | ❌ No          |
| SESS-IJ7890  | STU-10005   | scheduled | ✅ Yes         |

---

## Business Rules
- **Editable fields**: `experimentSlot`, `labModule`
- **Non-editable fields**: sessionId, studentId, studentName, courseName, department, instructor, labRoom, sessionDate, status
- **Update condition**: `status === "scheduled"` — if not, server returns HTTP 403 and redirects to Failure page
- **Search**: Both `sessionId` AND `studentId` must match a single record

## Validation Flow
1. **Client-side JS**: Regex format check before API call
2. **Server-side (express-validator)**: Format check + existence
3. **Business rule check**: Status must be `scheduled` for updates
4. **Success page**: Shown with updated record details
5. **Failure page**: Shown with reason and business rule explanation

---

## API Endpoints

### `POST /api/sessions/search`
**Body**: `{ sessionId, studentId }`  
**Returns**: Full session record or 404

### `PUT /api/sessions/update/:sessionId`
**Body**: `{ studentId, experimentSlot, labModule }`  
**Returns**: Updated record (200), 403 if status ≠ scheduled, 404 if not found

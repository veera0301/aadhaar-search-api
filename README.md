# Aadhaar Search API

A backend REST API built using **Node.js, Express, and MySQL** to fetch Aadhaar user details using multiple search filters such as Aadhaar Number, Gender, Date of Birth, City, and State.

This project is designed to handle **large datasets (2.5 lakh+ records)** efficiently with proper database design, indexing, and clean API logic.

---

## 🚀 Features

- 🔍 Search by **Aadhaar Number** (returns single record)
- 🔎 Search by **Gender**
- 📅 Search by **Date of Birth**
- 🌍 Search by **City**
- 🏛️ Search by **State**
- ⚙️ Supports **multiple filters together**
- 🧠 Clean controller logic (single vs multi filter mode)
- 🗄️ MySQL normalized schema (state → city → users)

---

## 🧱 Database Design

### Tables Used
1. **state_master**
2. **city_master**
3. **aadhaar_users**

### Key Highlights
- `aadhaar_number` is **UNIQUE** and **12-digit CHAR**
- Proper **foreign key relationships**
- Optimized for fast searching

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **ORM/Driver:** mysql2
- **Utilities:** dotenv, cors
- **Testing:** Postman
- **Version Control:** Git & GitHub

---

## 📂 Project Structure
aadhaar-search-api/
│
├── controllers/
│   └── aadhaar.controller.js
│
├── routes/
│   └── aadhaar.routes.js
│
├── db.js
├── server.js
├── .env
├── package.json
├── README.md

---

## ⚙️ Setup Instructions


### 1️⃣ Clone Repository
```bash
git clone https://github.com/<>/aadhaar-search-api.git
cd aadhaar-search-api
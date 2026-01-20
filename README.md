🚀 MNNIT Connect – Backend

Backend service for MNNIT Connect, a centralized platform for students, clubs, and administrators of MNNIT Allahabad.
Built with Node.js, Express.js, and MongoDB, providing secure REST APIs with role-based access control.

🛠️ Tech Stack

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

bcrypt.js

Cloudinary

dotenv

⚙️ Setup
git clone https://github.com/abhishekapoor/mnnit-connect-backend.git

cd mnnit-connect-backend

npm install

npm run dev


Server runs at http://localhost:5000

🔐 Authentication & Roles

Signup: Only STUDENT role allowed

Roles: STUDENT, CLUB_ADMIN, ADMIN

Access Control: JWT + Admin Middleware

📌 Core APIs

POST /api/auth/signup

POST /api/auth/login

🧪 Testing

Use Postman or Thunder Client.
Authorization header:

Authorization: Bearer <JWT_TOKEN>

📄 License

For educational purposes only.

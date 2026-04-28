🚀 Uxerflow Portal — Inventory & User Management
Kani waa mashruuc Full-Stack ah oo loogu talagalay maamulka products (Inventory) iyo xogta isticmaalayaasha. Waxaa loo dhisay si casri ah iyadoo la raacayo naqshadda Apple-style UI iyo nidaamka Glassmorphism.

🛠️ Tech Stack & Architecture
1. Backend (Server-side)
Server-ka waxaa loo dhisay sidii RESTful API isagoo isticmaalaya Node.js iyo Express.

Runtime Environment: Node.js

Web Framework: Express.js

Database: MongoDB Atlas (NoSQL)

Authentication: JSON Web Token (JWT) & Bcryptjs (Password Hashing)

Key Packages:

mongoose: Ku xirista iyo maaraynta xogta MongoDB.

multer: Maamulka soo dejinta sawirada (Image Uploads).

cookie-parser: Akhrinta cookies-ka si loogu isticmaalo authentication-ka.

cors: U oggolaanshaha in Frontend-ku uu la xiriiro Backend-ka.

dotenv: Maamulka xogta sirta ah ee ku jirta faylka .env.

API Endpoints:

POST /api/auth/login — Gelitaanka nidaamka.

PUT /api/auth/updateProfile — Wax ka bedelka xogta user-ka.

GET /api/products — Soo qaadista products (Pagination leh).

POST /api/products — Ku darista badeecad cusub (Image upload leh).

2. Frontend (Client-side)
Frontend-ka waxaa lagu dhisay Nuxt 3/4, isagoo xoogga saaraya xawaaraha iyo khibrada isticmaalaha (UX).

Framework: Nuxt 3 (Vue.js Framework)

State Management: Pinia (Global Store management)

Styling: Tailwind CSS (Utility-first CSS)

Icons: Lucide Vue Next (Modern icons)

Key Composables & Modules:

@nuxt/image: Maareynta iyo u-habaynta sawirada.

@nuxtjs/color-mode: Maamulka Light/Dark mode.

useCookie: Kaydinta xogta login-ka (Session handling).

useFetch / $fetch: La xiriirka API-ga Backend-ka.

Key Features:

Global Middleware: Hubinta in qof aan login ahayn uusan gelin karin dashboard-ka.

Glassmorphic UI: Dashboard ka samaysan muraayad blur ah iyo midabo Apple-style ah.

Real-time Profile Sync: Xogta user-ka oo si toos ah uga muuqata Navbar-ka iyo Settings-ka.

📁 Project Structure
Bash
├── server/                 # Backend Folder
│   ├── controllers/        # Logic-ga API-yada
│   ├── model/              # Database Schemas (User, Product)
│   ├── routes/             # API Endpoints
│   └── uploads/            # Sawirada la soo dhigo
├── client/                 # Nuxt Frontend
│   ├── pages/              # Bogagga (Login, Dashboard, Settings)
│   ├── stores/             # Pinia Stores (Auth, Profile)
│   ├── middleware/         # Auth Guard
│   ├── components/         # UI Elements (Navbar, Sidebar)
│   └── layouts/            # Page Structures (Default, Blank)
└── README.md
⚙️ Setup & Installation
Backend:

Bash
cd server
npm install
# Ku dar JWT_SECRET iyo MONGO_URI gudaha .env
npm start
Frontend:

Bash
cd client
npm install
npm run dev
🔒 Security
Password-yada waxaa lagu kaydiyaa nidaamka Bcrypt hashing.

Authentication-ka waxaa loo maamulaa si Cookie-based ah iyadoo la isticmaalayo httpOnly cookies si looga hortago weerarada XSS.

Cidda dhistay:https://engkaarshe.vercel.app/
created at: 28/Apr/026
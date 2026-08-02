# Quick Setup Guide for RapidRescue

## Prerequisites
- Node.js 18+ installed
- PostgreSQL installed (or use Supabase)
- Git installed

## Installation Steps

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Set Up Environment Variables

**Backend (.env):**
```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/rapidrescue
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
FIREBASE_PROJECT_ID=your-firebase-project-id
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_MAPBOX_TOKEN=your-mapbox-token
```

### 3. Set Up Database

**Option A: Local PostgreSQL**
```bash
# Create database
createdb rapidrescue

# Run migrations
cd backend
npm run migrate
```

**Option B: Supabase (Recommended)**
1. Create account at supabase.com
2. Create new project
3. Get connection string from Settings > Database
4. Update DATABASE_URL in backend .env
5. Run migrations in Supabase SQL editor

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 5. Test the Application

1. Open http://localhost:3000 in your browser
2. Register a new user (try different roles: citizen, ambulance_driver, hospital, blood_donor)
3. Test the SOS feature as a citizen
4. Test accepting emergencies as an ambulance driver
5. Test updating bed availability as a hospital
6. Test blood donation requests as a donor

## Demo Data (Optional)

To quickly test the system, create users with different roles:

**Citizen:**
- Email: citizen@test.com
- Password: password123
- Role: Citizen
- Blood Group: O+

**Ambulance Driver:**
- Email: driver@test.com
- Password: password123
- Role: Ambulance Driver

**Hospital:**
- Email: hospital@test.com
- Password: password123
- Role: Hospital

**Blood Donor:**
- Email: donor@test.com
- Password: password123
- Role: Blood Donor
- Blood Group: O+

**Admin:**
- Email: admin@test.com
- Password: password123
- Role: Admin

## Troubleshooting

**Port already in use:**
- Change PORT in backend .env
- Kill process using the port: `npx kill-port 5000`

**Database connection error:**
- Verify DATABASE_URL is correct
- Ensure PostgreSQL is running
- Check database exists

**Frontend can't connect to backend:**
- Verify REACT_APP_API_URL matches backend URL
- Check backend is running
- Check CORS settings

**Socket.IO connection issues:**
- Ensure both servers are running
- Check firewall settings
- Verify socket configuration

## Next Steps

1. **Add Maps Integration:**
   - Get Mapbox token from mapbox.com
   - Add to frontend .env
   - Integrate Leaflet/Mapbox in dashboards

2. **Set Up Firebase (Optional):**
   - Create Firebase project
   - Add FCM for push notifications
   - Update backend with Firebase Admin SDK

3. **Set Up Cloudinary (Optional):**
   - Create Cloudinary account
   - Add credentials to backend .env
   - Test file uploads

4. **Deploy:**
   - Follow DEPLOYMENT.md for production deployment
   - Deploy backend to Render
   - Deploy frontend to Vercel

## Project Structure

```
rapidrescue/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth, validation
│   │   ├── models/          # Database models (via SQL)
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   ├── database/        # Migration scripts
│   │   └── server.js        # Entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/         # React context
│   │   ├── services/        # API service
│   │   ├── utils/           # Helper functions
│   │   ├── App.js           # Main app
│   │   └── index.js         # Entry point
│   ├── public/
│   ├── .env.example
│   ├── tailwind.config.js
│   └── package.json
├── README.md
├── SETUP.md
├── DEPLOYMENT.md
└── .gitignore
```

## Key Features Implemented

✅ User authentication with role-based access
✅ One-tap SOS with GPS location
✅ Real-time emergency alerts (Socket.IO)
✅ Ambulance tracking and status updates
✅ Hospital bed management
✅ Blood donor matching system
✅ Admin dashboard with analytics
✅ AI first-aid guidance (rule-based)
✅ Emergency history tracking

## Optional Features (Not Yet Implemented)

⏳ Emergency chat with file sharing
⏳ Advanced AI assistant (integrate OpenAI/other AI)
⏳ Offline emergency mode
⏳ QR Medical ID generation
⏳ Voice SOS
⏳ Accident detection (mobile sensors)

## Support

For detailed documentation, see:
- README.md - Project overview
- DEPLOYMENT.md - Production deployment guide
- Code comments - Implementation details

## License

MIT License - Feel free to use this project for learning and portfolio purposes.

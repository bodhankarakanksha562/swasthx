# 🚀 SwasthX - Quick Start Guide

## ✅ Application is Ready!

Both frontend and backend are running successfully.

---

## 🌐 Access the Application

### Main URL
**http://localhost:3000**

### Network URL (for other devices)
**http://192.168.1.4:3000**

---

## 🔑 Login Credentials

### Try These Demo Accounts:

| Role | Email | Password |
|------|-------|----------|
| 👤 **Citizen** | citizen@test.com | test123 |
| 🚑 **Ambulance Driver** | driver@test.com | test123 |
| 🏥 **Hospital** | hospital@test.com | test123 |
| 💉 **Blood Donor** | donor@test.com | test123 |
| 👨‍💼 **Admin** | admin@test.com | test123 |

> **Note**: Any password will work in mock mode! Just use "test123" for simplicity.

---

## 📋 How to Login

1. **Open Browser** → Go to http://localhost:3000
2. **Enter Email** → Use any email from the table above
3. **Enter Password** → Type "test123" (or any text)
4. **Click Sign In** → You'll be redirected to your role dashboard

---

## 🎨 What You'll See

### Citizen Dashboard (`/citizen`)
- Emergency SOS button
- Quick actions (Call Ambulance, Share Location, etc.)
- AI First Aid guidance
- Emergency history

### Ambulance Driver Dashboard (`/ambulance`)
- Nearby emergency requests
- Current trip status
- Navigation to patient location
- Status updates

### Hospital Dashboard (`/hospital`)
- Emergency queue
- Bed availability management
- Patient intake
- Analytics

### Blood Donor Dashboard (`/donor`)
- Blood donation history
- Upcoming requests
- Donation statistics

### Admin Dashboard (`/admin`)
- System overview
- User management
- Emergency monitoring
- Analytics & reports

---

## 🆕 Create New Account

1. Click **"Sign up"** on login page
2. Fill in the form:
   - Full Name
   - Email
   - Password (min 6 characters)
   - Phone Number
   - Select Role
   - Blood Group (if applicable)
3. Click **"Create Account"**
4. You'll be automatically logged in

---

## 🛠️ Backend API

**Base URL**: http://localhost:5000/api

### Key Endpoints:
- `POST /auth/login` - Login
- `POST /auth/register` - Register
- `GET /auth/me` - Get current user (requires auth)
- `GET /emergencies` - List emergencies
- `GET /ambulances` - List ambulances
- `GET /hospitals` - List hospitals

---

## 🎯 Server Status

✅ **Backend**: Running on port 5000 (Mock Data Mode)  
✅ **Frontend**: Running on port 3000 (React)  
✅ **Database**: Mock mode (in-memory, no PostgreSQL needed)  
✅ **Authentication**: JWT tokens (7-day expiration)

---

## 💡 Tips

- **Dark Mode**: Toggle in the sidebar/settings
- **Mobile View**: App is fully responsive, try resizing browser
- **Network Access**: Other devices on your network can access via 192.168.1.4:3000
- **Testing**: All features work with mock data, no real database needed

---

## 🐛 Troubleshooting

### Blank Page?
1. Open DevTools (F12)
2. Check Console for errors
3. Hard refresh (Ctrl+Shift+R)

### Can't Login?
1. Verify backend is running (check http://localhost:5000)
2. Use demo accounts from table above
3. Check Network tab in DevTools

### Styles Missing?
1. Clear browser cache
2. Hard refresh page
3. Check Console for CSS errors

---

## 📞 Need Help?

Check these files:
- `LOGIN_CREDENTIALS.md` - Full list of demo accounts
- `CHANGES_SUMMARY.md` - Detailed changes made
- `README.md` - Full project documentation

---

**Enjoy using SwasthX! 🎉**

# TravelMate 🌍

**TravelMate** is a full-stack web application for booking and hosting travel listings. Users can explore destinations, book stays, and host their own listings. It is built with **Node.js, Express, EJS, MongoDB, Bootstrap**, and integrates **Cloudinary** for image management.

---

## 🔗 Live Demo

[Live Project](https://travelmate-zev3.onrender.com)

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js  
- **Frontend:** EJS Templates, Bootstrap 5  
- **Database:** MongoDB Atlas  
- **Authentication:** Passport.js (or custom)  
- **Cloud Storage:** Cloudinary  
- **Version Control:** Git & GitHub  

---

## 📋 Features

### User Features

- Sign up / Login / Logout  
- Explore listings with images, location, and price  
- Search destinations  
- Book listings with start and end dates  
- View all your bookings in `MyBooking` section  

### Host Features

- Add new listings with images and pricing  
- Manage your listings  

### Other Features

- Responsive design (mobile & desktop friendly)  
- Input validation on forms  
- Sticky navbar with proper spacing on mobile toggle  
- Alerts using Flash messages for success/error  

---
    

---

## 🚀 Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/luckykumar1620/TravelMate
cd TravelMate

2.Install dependencies:
npm install

3.Create a .env file with
DB_URL=YOUR_MONGODB_ATLAS_URI
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_KEY=YOUR_CLOUD_KEY
CLOUDINARY_SECRET=YOUR_CLOUD_SECRET
SESSION_SECRET=YOUR_SECRET_KEY

4.Start the server:
npm start

5.Open in browser
http://localhost:8080

🔧 Usage

Explore listings → Book a stay → Check your bookings

Host a listing → Add new listing details → Manage listings

Search destinations using the search bar

📌 Notes

Make sure public/js/script.js and Bootstrap JS are linked in footer.

Cloudinary is used for image storage, ensure API keys are correct.

Body padding adjusted for sticky navbar with mobile toggle.

🎨 Screenshots

### 📸 Screenshots

#### Home Page  
![Home Page](https://github.com/luckykumar1620/TravelMate/blob/main/screenshots/home.png?raw=true)

#### Listing Page  
![Listing Page](https://github.com/luckykumar1620/TravelMate/blob/main/screenshots/listing.png?raw=true)

#### My Booking Page  
![My Booking](https://github.com/luckykumar1620/TravelMate/blob/main/screenshots/mybooking.png?raw=true)

#### Login Page  
![Login Page](https://github.com/luckykumar1620/TravelMate/blob/main/screenshots/login.png?raw=true)

#### Signup Page  
![Signup Page](https://github.com/luckykumar1620/TravelMate/blob/main/screenshots/signup.png?raw=true)


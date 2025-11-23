# Free Annadhaman (ఫ్రీ అన్నధానం)

> A platform to discover and share free food locations in your community

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/free-annadhaman)

## 🌟 Features

- 🗺️ **Interactive Map**: View all free food locations on an interactive map
- 📍 **Location Filtering**: Filter locations by district/area
- 🧭 **Get Directions**: Direct navigation to food locations via Google Maps
- 📱 **Responsive Design**: Works seamlessly on mobile and desktop
- 🎨 **Modern UI**: Beautiful glassmorphism design with vibrant gradients
- 🔐 **User Authentication**: Secure signup and login system
- 💳 **Subscription Plans**: 7-day free trial, monthly and quarterly plans
- 🌐 **Address Autocomplete**: Smart address suggestions when adding locations
- 📜 **Telugu Quotations**: Rotating inspirational quotes about charity
- 🎯 **User Location**: Shows your current location on the map

## 🛠️ Tech Stack

### Frontend
- **React** + **Vite** - Fast, modern development
- **React Router** - Client-side routing
- **Leaflet** - Interactive maps (OpenStreetMap)
- **Axios** - HTTP client
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Node.js** + **Express** - RESTful API
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Razorpay** - Payment integration

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm
- MySQL 8+
- Git

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/free-annadhaman.git
cd free-annadhaman
```

2. **Setup Backend**
```bash
cd server
npm install
```

Create `.env` file:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=annadhanam
JWT_SECRET=your_secret_key
```

Initialize database:
```bash
node init_db.js
node init_schema.js
npm run dev
```

3. **Setup Frontend**
```bash
cd ../client
npm install
npm run dev
```

4. **Open browser**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

**Frontend (Vercel)**:
```bash
cd client
vercel
```

**Backend (Render)**:
- Connect GitHub repository
- Set root directory to `server`
- Add environment variables
- Deploy!

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
DB_HOST=your_db_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=annadhanam
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
```

### Frontend
Update `client/src/api.js` with your backend URL.

## 🗂️ Project Structure

```
free-annadhaman/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── api.js         # Axios configuration
│   │   ├── App.jsx        # Main app component
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                # Node.js backend
│   ├── routes/           # API routes
│   │   ├── auth.js       # Authentication
│   │   ├── locations.js  # Location management
│   │   └── payments.js   # Payment processing
│   ├── db.js             # Database connection
│   ├── schema.sql        # Database schema
│   ├── init_db.js        # Database initialization
│   └── index.js          # Server entry point
├── DEPLOYMENT.md         # Deployment guide
└── README.md            # This file
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Locations
- `GET /api/locations` - Get all locations
- `GET /api/locations/:id` - Get location by ID
- `POST /api/locations` - Add new location (protected)

### Payments
- `POST /api/payments/orders` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for the community

## 🙏 Acknowledgments

- OpenStreetMap for free map tiles
- Nominatim for geocoding services
- All contributors and supporters

---

**Made with love to help end hunger, one meal at a time** 🍲

# 📺 Episode Viewer - Multi-Device Episode Sharing Platform

A web-based platform for sharing and watching episodes across multiple devices and browsers. Upload episodes as an admin and stream/download them as a regular user. All data syncs in real-time across devices.

## ✨ Features

- **Multi-Device Access**: Watch episodes from any browser or device
- **Dual-Role System**: Admin for uploading, Users for watching
- **Drag & Drop Upload**: Easy episode uploading for admins
- **Real-Time Sync**: Episodes appear instantly across all connected devices
- **Download Support**: Users can download episodes for offline viewing
- **Search Functionality**: Find episodes by name
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Secure Authentication**: Login-based access control

## 🔐 Default Credentials

### User Account
- **ID**: `MOKSH`
- **Password**: `saaga!`
- **Role**: Can view and download episodes

### Admin Account  
- **ID**: `DEV`
- **Password**: `4522`
- **Role**: Can upload and delete episodes

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd projects/episode-viewer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📖 How to Use

### For Users
1. Go to `http://localhost:3000`
2. Login with:
   - ID: `MOKSH`
   - Password: `saaga!`
3. View all available episodes
4. Click **Download** to download episodes
5. Use the search bar to find specific episodes

### For Admins
1. Go to `http://localhost:3000`
2. Login with:
   - ID: `DEV`
   - Password: `4522`
3. Scroll to **Upload Episodes** section
4. Either:
   - **Drag & drop** a file onto the drop zone, OR
   - Click the drop zone to browse and select a file
5. Enter an episode name (e.g., "Season 1 Episode 1")
6. Click **Upload Episode**
7. Episodes appear instantly for all users across all devices

## 🌍 Deploying to the Internet

To make this accessible from anywhere on the internet:

### Option 1: Use a Service (Recommended for Testing)
- **Ngrok**: `ngrok http 3000` - Creates a public URL
- **Render**: Deploy Node.js app for free
- **Railway**: Simple deployment platform
- **Heroku**: Popular hosting option

### Option 2: Self-Hosted
- Use your own VPS or dedicated server
- Port forward your router (advanced users)
- Set up a domain name

### Option 3: Cloud Platforms
- **AWS**: EC2 instance
- **Google Cloud**: Compute Engine
- **Azure**: App Service
- **DigitalOcean**: Droplet

## 📂 Project Structure

```
episode-viewer/
├── server.js              # Express backend server
├── package.json           # Dependencies
├── episodes.json          # Episode database
├── episodes/              # Folder for uploaded files
└── public/
    ├── index.html         # Login page
    ├── dashboard.html     # Main dashboard
    ├── dashboard.js       # Frontend logic
    └── styles.css         # Styling
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | User authentication |
| POST | `/api/upload` | Upload episode (admin only) |
| GET | `/api/episodes` | Get all episodes |
| GET | `/api/episodes/:id/download` | Download episode |
| DELETE | `/api/episodes/:id` | Delete episode (admin only) |
| GET | `/api/user` | Get current user info |

## 🌟 Advanced Features

### Real-Time Updates
- Episodes refresh every 30 seconds
- Changes appear instantly on all connected devices
- Download counts update in real-time

### File Management
- Supports files up to 5GB
- Automatic file name sanitization
- Unique ID system prevents conflicts

### Security
- Token-based authentication
- Role-based access control
- Input validation on all endpoints

## 📊 Database Format

Episodes are stored in `episodes.json`:
```json
[
  {
    "id": "uuid",
    "name": "Episode name",
    "filename": "uuid_originalname.ext",
    "originalName": "originalname.ext",
    "fileSize": 1024000,
    "uploadedBy": "DEV",
    "uploadedAt": "2024-01-01T12:00:00Z",
    "downloadCount": 5
  }
]
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
PORT=3001 npm start
```

### Cannot Connect to Server
- Check if server is running (`npm start`)
- Clear browser cache
- Try incognito/private window
- Check firewall settings

### Files Not Uploading
- Check file size (max 5GB)
- Verify admin login
- Check disk space
- Check browser console for errors (F12)

### Cannot Download Episodes
- Verify user is logged in
- Check network connection
- Try a different browser
- Check if file exists on server

## 💾 Backup Episodes

Episodes are stored in the `episodes/` folder. Back them up regularly:
```bash
# Copy episodes folder
cp -r episodes episodes_backup
```

## 🎨 Customization

### Change Credentials
Edit `server.js` in the `USERS` object:
```javascript
const USERS = {
  'YOUR_ID': {
    id: 'YOUR_ID',
    password: 'YOUR_PASSWORD',
    role: 'user'
  }
};
```

### Change Port
Edit the `PORT` in `server.js`:
```javascript
const PORT = 3000; // Change to your desired port
```

### Modify Upload Size Limit
In `server.js`, change:
```javascript
limits: { fileSize: 5000 * 1024 * 1024 } // Change to desired MB
```

## 📄 License

Free to use and modify.

## ❓ Support

For issues:
1. Check the troubleshooting section
2. Review browser console (F12)
3. Check server console for errors
4. Verify all credentials are correct

---

**Happy Episode Sharing! 🎬**

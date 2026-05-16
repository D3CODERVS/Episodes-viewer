# 🚀 Quick Setup Guide

## Step 1: Open PowerShell and Navigate to Project

```powershell
cd "c:\Users\Dev\Desktop\my folder for vs code projects\projects\episode-viewer"
```

## Step 2: Install Dependencies

```powershell
npm install
```

This will download and install all required packages (Express, Multer, CORS, UUID)

## Step 3: Start the Server

```powershell
npm start
```

You should see:
```
✅ Episode Viewer Server Running on http://localhost:3000

📺 Demo Credentials:
   User - ID: MOKSH, Password: saaga!
   Admin - ID: DEV, Password: 4522
```

## Step 4: Open in Browser

Visit: **http://localhost:3000**

---

## 🔐 Login Credentials

| Role | ID | Password |
|------|-------|----------|
| Regular User | MOKSH | saaga! |
| Admin (Upload) | DEV | 4522 |

---

## 📺 What You Can Do

### As User (MOKSH):
✅ View all available episodes  
✅ Download episodes  
✅ Search for episodes  
✅ Access from any browser/device  

### As Admin (DEV):
✅ Upload episodes via drag & drop  
✅ See all uploaded episodes  
✅ Delete episodes  
✅ View download counts  
✅ Access user dashboard  

---

## 📱 Multi-Device Access

1. **Same Network**: Other devices can access via:
   ```
   http://[YOUR_COMPUTER_IP]:3000
   ```
   Find your IP: Open PowerShell → type `ipconfig` → look for IPv4 Address

2. **Different Network**: Use Ngrok for public URL:
   ```powershell
   # Install ngrok globally (one time)
   npm install -g ngrok
   
   # Create public URL
   ngrok http 3000
   ```
   Share the generated URL with others

---

## 🎬 Example Workflow

### Admin Upload Process:
1. Login as DEV / 4522
2. Scroll to "Upload Episodes"
3. Drag & drop a video file (or click to browse)
4. Enter episode name: "Game of Thrones S01E01"
5. Click "Upload Episode"
6. ✅ Episode appears immediately!

### User Download Process:
1. Login as MOKSH / saaga!
2. See all available episodes
3. Click "Download" on any episode
4. File downloads to your device
5. Can access from phone, tablet, different browser, etc.

---

## 💾 Files Structure

Your project now has:
```
📦 episode-viewer
 ├── 📄 server.js          ← Backend server
 ├── 📄 package.json       ← Dependencies
 ├── 📄 README.md          ← Full documentation
 ├── 📄 episodes.json      ← Episode database (auto-created)
 ├── 📁 episodes/          ← Uploaded files (auto-created)
 └── 📁 public/
     ├── 📄 index.html     ← Login page
     ├── 📄 dashboard.html ← Main app
     ├── 📄 dashboard.js   ← App logic
     └── 📄 styles.css     ← Styling
```

---

## ⚠️ Important Notes

- Episodes are stored in `episodes/` folder (backup regularly!)
- Database is in `episodes.json` (backs up automatically)
- Max file size: 5GB per episode
- Episodes sync every 30 seconds across devices

---

## 🌍 Deploy to Internet

When ready to share with others worldwide:

### Quick & Easy:
```powershell
# Install ngrok
npm install -g ngrok

# In another PowerShell window while server is running:
ngrok http 3000
```
Share the generated URL with others!

### Permanent Hosting:
- Render.com (free tier)
- Railway.app
- Heroku
- AWS
- DigitalOcean

---

## ❌ Troubleshooting

**Port 3000 already in use?**
```powershell
# Use different port
$env:PORT=3001; npm start
```

**Can't see episodes on other device?**
- Ensure both on same network
- Check firewall settings
- Use your computer's IP address instead of localhost

**NPM command not found?**
- Install Node.js: https://nodejs.org/
- Restart PowerShell after install

**Want to stop server?**
Press `Ctrl + C` in PowerShell

---

**You're all set! 🎉 Enjoy your Episode Viewer!**

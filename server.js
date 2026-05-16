const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/episodes', express.static(path.join(__dirname, 'episodes')));

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Setup upload directory
const uploadsDir = path.join(__dirname, 'episodes');
const dbFile = path.join(__dirname, 'episodes.json');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Initialize database
if (!fs.existsSync(dbFile)) {
  fs.writeFileSync(dbFile, JSON.stringify([], null, 2));
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}_${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5000 * 1024 * 1024 } // 5GB limit
});

// Users database
const USERS = {
  'MOKSH': {
    id: 'MOKSH',
    password: 'saaga!',
    role: 'user'
  },
  'DEV': {
    id: 'DEV',
    password: '4522',
    role: 'admin'
  }
};

// Helper functions
function readEpisodes() {
  try {
    const data = fs.readFileSync(dbFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeEpisodes(episodes) {
  fs.writeFileSync(dbFile, JSON.stringify(episodes, null, 2));
}

function generateToken(userId) {
  return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
}

function verifyToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    const [userId] = decoded.split(':');
    return userId in USERS ? userId : null;
  } catch {
    return null;
  }
}

// Routes

// Login endpoint
app.post('/api/login', (req, res) => {
  const { id, password } = req.body;

  if (!id || !password) {
    return res.status(400).json({ error: 'ID and password required' });
  }

  const user = USERS[id];
  
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken(id);
  res.json({
    token,
    userId: id,
    role: user.role,
    message: 'Login successful'
  });
});

// Upload episode endpoint (admin only)
app.post('/api/upload', upload.single('file'), (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = verifyToken(token);

  if (!userId || USERS[userId].role !== 'admin') {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(403).json({ error: 'Unauthorized: Admin access required' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const { episodeName } = req.body;
  
  if (!episodeName) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ error: 'Episode name required' });
  }

  const episode = {
    id: uuidv4(),
    name: episodeName,
    filename: req.file.filename,
    originalName: req.file.originalname,
    fileSize: req.file.size,
    uploadedBy: userId,
    uploadedAt: new Date().toISOString(),
    downloadCount: 0
  };

  const episodes = readEpisodes();
  episodes.push(episode);
  writeEpisodes(episodes);

  res.json({
    message: 'Episode uploaded successfully',
    episode: episode
  });
});

// Get all episodes endpoint
app.get('/api/episodes', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!verifyToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const episodes = readEpisodes();
  res.json(episodes);
});

// Download episode
app.get('/api/episodes/:id/download', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!verifyToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const episodes = readEpisodes();
  const episode = episodes.find(e => e.id === req.params.id);

  if (!episode) {
    return res.status(404).json({ error: 'Episode not found' });
  }

  const filePath = path.join(uploadsDir, episode.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Update download count
  episode.downloadCount = (episode.downloadCount || 0) + 1;
  writeEpisodes(episodes);

  res.download(filePath, episode.originalName);
});

// Delete episode (admin only)
app.delete('/api/episodes/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = verifyToken(token);

  if (!userId || USERS[userId].role !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized: Admin access required' });
  }

  let episodes = readEpisodes();
  const episodeIndex = episodes.findIndex(e => e.id === req.params.id);

  if (episodeIndex === -1) {
    return res.status(404).json({ error: 'Episode not found' });
  }

  const episode = episodes[episodeIndex];
  const filePath = path.join(uploadsDir, episode.filename);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  episodes.splice(episodeIndex, 1);
  writeEpisodes(episodes);

  res.json({ message: 'Episode deleted successfully' });
});

// Get user info
app.get('/api/user', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = verifyToken(token);

  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const user = USERS[userId];
  res.json({
    userId: user.id,
    role: user.role
  });
});

app.listen(PORT, () => {
  console.log(`\n✅ Episode Viewer Server Running on http://localhost:${PORT}\n`);
  console.log('📺 Demo Credentials:');
  console.log('   User - ID: MOKSH, Password: saaga!');
  console.log('   Admin - ID: DEV, Password: 4522\n');
});

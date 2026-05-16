// Check authentication
function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/';
        return;
    }
}

checkAuth();

const token = localStorage.getItem('token');
const userId = localStorage.getItem('userId');
const role = localStorage.getItem('role');

const userInfo = document.getElementById('userInfo');
const adminPanel = document.getElementById('adminPanel');
const logoutBtn = document.getElementById('logoutBtn');
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const episodeName = document.getElementById('episodeName');
const uploadBtn = document.getElementById('uploadBtn');
const uploadStatus = document.getElementById('uploadStatus');
const episodesList = document.getElementById('episodesList');
const episodeCount = document.getElementById('episodeCount');
const searchInput = document.getElementById('searchInput');

let allEpisodes = [];

// Display user info
userInfo.textContent = `👤 ${userId} (${role === 'admin' ? '👨‍💻 Admin' : '👤 User'})`;

// Show admin panel if user is admin
if (role === 'admin') {
    adminPanel.style.display = 'block';
}

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.clear();
    window.location.href = '/';
});

// Drag and drop functionality
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        // Optionally auto-fill episode name from filename
        if (!episodeName.value) {
            episodeName.value = files[0].name.replace(/\.[^/.]+$/, '');
        }
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0 && !episodeName.value) {
        episodeName.value = fileInput.files[0].name.replace(/\.[^/.]+$/, '');
    }
});

// Upload handler
uploadBtn.addEventListener('click', async () => {
    if (!fileInput.files.length) {
        showUploadStatus('Please select a file', 'error');
        return;
    }

    if (!episodeName.value.trim()) {
        showUploadStatus('Please enter an episode name', 'error');
        return;
    }

    uploadBtn.disabled = true;
    showUploadStatus('Uploading...', 'loading');

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
    formData.append('episodeName', episodeName.value.trim());

    try {
        const response = await fetch('/api/upload', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        if (response.ok) {
            const data = await response.json();
            showUploadStatus('✅ Episode uploaded successfully!', 'success');
            fileInput.value = '';
            episodeName.value = '';
            await loadEpisodes();
        } else {
            const error = await response.json();
            showUploadStatus(error.error || 'Upload failed', 'error');
        }
    } catch (err) {
        showUploadStatus('Upload error: ' + err.message, 'error');
    } finally {
        uploadBtn.disabled = false;
    }
});

function showUploadStatus(message, type) {
    uploadStatus.textContent = message;
    uploadStatus.className = `upload-status ${type}`;
    uploadStatus.style.display = 'block';

    if (type !== 'loading') {
        setTimeout(() => {
            uploadStatus.style.display = 'none';
        }, 5000);
    }
}

// Load episodes
async function loadEpisodes() {
    try {
        const response = await fetch('/api/episodes', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            allEpisodes = await response.json();
            displayEpisodes(allEpisodes);
        } else if (response.status === 401) {
            localStorage.clear();
            window.location.href = '/';
        }
    } catch (err) {
        episodesList.innerHTML = `<p class="error-message">Error loading episodes: ${err.message}</p>`;
    }
}

// Display episodes
function displayEpisodes(episodes) {
    episodeCount.textContent = `${episodes.length} episode${episodes.length !== 1 ? 's' : ''}`;

    if (episodes.length === 0) {
        episodesList.innerHTML = '<p class="empty-message">📭 No episodes available yet</p>';
        return;
    }

    episodesList.innerHTML = episodes.map(episode => `
        <div class="episode-card">
            <div class="episode-title">
                📹 ${escapeHtml(episode.name)}
            </div>
            <div class="episode-meta">
                <span>⏱️ ${formatDate(episode.uploadedAt)}</span>
                <span>📤 by ${escapeHtml(episode.uploadedBy)}</span>
                <span class="episode-size">💾 ${formatFileSize(episode.fileSize)}</span>
                ${episode.downloadCount ? `<span>📥 ${episode.downloadCount} downloads</span>` : ''}
            </div>
            <div class="episode-actions">
                <button class="episode-btn download-btn" onclick="downloadEpisode('${episode.id}', '${escapeHtml(episode.originalName)}')">
                    📥 Download
                </button>
                ${role === 'admin' ? `<button class="episode-btn delete-btn" onclick="deleteEpisode('${episode.id}')">🗑️ Delete</button>` : ''}
            </div>
        </div>
    `).join('');
}

// Download episode
async function downloadEpisode(episodeId, fileName) {
    try {
        const response = await fetch(`/api/episodes/${episodeId}/download`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } else {
            alert('Download failed');
        }
    } catch (err) {
        alert('Download error: ' + err.message);
    }
}

// Delete episode
async function deleteEpisode(episodeId) {
    if (!confirm('Are you sure you want to delete this episode?')) {
        return;
    }

    try {
        const response = await fetch(`/api/episodes/${episodeId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            await loadEpisodes();
            alert('Episode deleted successfully');
        } else {
            const error = await response.json();
            alert(error.error || 'Delete failed');
        }
    } catch (err) {
        alert('Delete error: ' + err.message);
    }
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = allEpisodes.filter(episode =>
        episode.name.toLowerCase().includes(query) ||
        episode.uploadedBy.toLowerCase().includes(query) ||
        episode.originalName.toLowerCase().includes(query)
    );
    displayEpisodes(filtered);
});

// Helper functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Load episodes on page load
loadEpisodes();

// Refresh episodes every 30 seconds for real-time updates
setInterval(loadEpisodes, 30000);

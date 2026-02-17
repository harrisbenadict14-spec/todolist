# To-Do List Frontend

A modern, responsive web frontend for the Advanced To-Do Manager application.

## Features

- 🎨 Beautiful UI inspired by the C application's ASCII aesthetic
- 📱 Fully responsive design
- ⌨️ Keyboard shortcuts support
- 🔄 Real-time task updates
- 🔍 Search functionality
- 📊 Visual statistics with progress bar
- 🎯 Priority-based task management
- ✨ Smooth animations and transitions

## Setup

### 1. Start the Backend Server

First, make sure the backend API is running:

```bash
cd ../backend
python todoback.py
```

The backend should be running on `http://localhost:5000`

### 2. Open the Frontend

Simply open `index.html` in your web browser:

**Option A: Direct File Opening**
- Double-click `index.html`
- Or drag it into your browser

**Option B: Using Python HTTP Server**
```bash
cd frontend
python -m http.server 8080
```
Then visit: `http://localhost:8080`

**Option C: Using Live Server (VS Code)**
- Install "Live Server" extension in VS Code
- Right-click `index.html` and select "Open with Live Server"

## Usage

### Welcome Screen
- Press "ENTER" button or Enter key to enter the application

### Main Menu
1. **Add Task** - Create a new task with priority
2. **View Tasks** - See all your tasks
3. **Search Task** - Find tasks by keyword
4. **Statistics** - View progress and analytics

### Task Operations
- **Add Task**: Enter title (max 100 chars) and select priority (High/Medium/Low)
- **Mark Complete**: Click "✓ Mark Completed" button
- **Mark Pending**: Click "↺ Mark Pending" button
- **Delete Task**: Click "🗑 Delete" button (with confirmation)
- **Search**: Enter keyword to find matching tasks

### Keyboard Shortcuts
- `Enter` on welcome screen - Enter app
- `Enter` in add task field - Add task
- `Enter` in search field - Search

## File Structure

```
frontend/
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── app.js          # JavaScript logic and API calls
└── README.md       # This file
```

## Configuration

To change the backend API URL, edit `app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000';
```

## Features Walkthrough

### 1. Welcome Screen
- ASCII art logo matching the C application
- Animated entrance

### 2. Task List View
- Card-based layout with task details
- Color-coded priority badges (High=Red, Medium=Orange, Low=Green)
- Visual indicators for completed tasks (strikethrough)
- Action buttons for each task

### 3. Add Task
- Simple form with title and priority selection
- Input validation (required field, max length)
- Instant feedback with notifications

### 4. Search
- Case-insensitive search
- Shows matching tasks with keyword highlighting
- Result count display

### 5. Statistics Dashboard
- Total, completed, and pending task counts
- Visual progress bar showing completion percentage
- Breakdown by priority levels
- Color-coded statistics cards

## Design Philosophy

The frontend design mirrors the C application's aesthetic:
- **Colors**: Cyan (`#06b6d4`) as primary, matching terminal colors
- **Typography**: Monospace font (Courier New) for console feel
- **Layout**: Box-drawing borders similar to ASCII art
- **Animations**: Smooth transitions for modern UX

## Browser Compatibility

Tested on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

Requires JavaScript enabled.

## CORS Note

The frontend makes API calls to `http://localhost:5000`. The backend has CORS enabled, so it works from any origin (including `file://` protocol).

## Troubleshooting

### "Failed to fetch" Error
- Make sure the backend server is running
- Check that the API URL in `app.js` matches your backend

### Tasks Not Showing
- Open browser console (F12) to check for errors
- Verify backend is accessible at `http://localhost:5000/health`

### Styling Issues
- Clear browser cache (Ctrl+F5)
- Make sure all three files (HTML, CSS, JS) are in the same folder

## Development

### Adding New Features
1. Update `index.html` for new UI elements
2. Add styles in `style.css`
3. Implement logic in `app.js`
4. Follow existing patterns for consistency

### API Integration
All API calls use the `apiRequest()` function:
```javascript
const data = await apiRequest('/endpoint', 'METHOD', body);
```

## Related Files

- Backend API: `../backend/todoback.py`
- C Implementation: `../todo_manager.c`
- API Documentation: `../backend/README.md`

---

**Version:** 1.0.0  
**Created:** February 2026  
**License:** MIT

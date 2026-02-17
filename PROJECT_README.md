# 📝 Advanced To-Do Manager - Full Stack Project

A comprehensive task management system with three implementations: C CLI application, Python Flask REST API, and Modern Web Frontend.

## 🚀 Project Overview

This project demonstrates the same to-do list application built in three different ways:
1. **C Application** - Command-line interface with ASCII art and colored output
2. **Backend API** - RESTful API built with Flask (Python)
3. **Web Frontend** - Modern responsive web interface

## 📁 Project Structure

```
todo list/
├── todo_manager.c           # Standalone C console application
├── C_PROJECT_README.md      # C application documentation
├── .gitignore              # Git ignore rules
│
├── backend/                # Flask REST API
│   ├── todoback.py         # Main Flask application
│   ├── test_api.py         # API testing script
│   ├── requirements.txt    # Python dependencies
│   ├── README.md           # Backend documentation
│   └── tasks.json          # Data storage (auto-generated)
│
└── frontend/               # Web frontend
    ├── index.html          # Main HTML structure
    ├── style.css           # Styling and animations
    ├── app.js              # JavaScript logic
    ├── README.md           # Frontend documentation
    └── todofront.py        # (Legacy file)
```

## ✨ Features

### All Implementations Include:
- ✅ Add tasks with priority levels (High/Medium/Low)
- ✅ Mark tasks as completed or pending
- ✅ Delete tasks
- ✅ Search tasks by keyword
- ✅ View statistics and progress
- ✅ Persistent data storage
- ✅ Input validation (max 50 tasks, 100 char titles)

### Additional Web Features:
- 📱 Responsive design
- 🎨 Beautiful UI with animations
- ⌨️ Keyboard shortcuts
- 🔄 Real-time updates
- 📊 Visual progress bars

## 🛠️ Quick Start

### 1. C Application

**Compile:**
```bash
gcc todo_manager.c -o todo_manager.exe
```

**Run:**
```bash
./todo_manager.exe
```

**Requirements:**
- GCC compiler (MinGW on Windows)
- Terminal with ANSI color support

---

### 2. Backend API

**Setup:**
```bash
cd backend
pip install -r requirements.txt
```

**Run Server:**
```bash
python todoback.py
```

**Test API:**
```bash
python test_api.py
```

**Access:**
- API: http://localhost:5000
- Docs: http://localhost:5000/
- Health: http://localhost:5000/health

**Requirements:**
- Python 3.7+
- Flask, Flask-CORS

---

### 3. Web Frontend

**Setup:**
1. Start the backend server (see above)
2. Open `frontend/index.html` in your browser

**Or use a local server:**
```bash
cd frontend
python -m http.server 8080
```
Then visit: http://localhost:8080

**Requirements:**
- Modern web browser
- Backend API running

---

## 📖 Documentation

Each component has detailed documentation:

- **[C Application](C_PROJECT_README.md)** - Compilation, usage, features
- **[Backend API](backend/README.md)** - API endpoints, examples, deployment
- **[Frontend](frontend/README.md)** - Setup, features, configuration

## 🌟 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API documentation |
| GET | `/health` | Health check |
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Add new task |
| PUT | `/tasks/<id>` | Update task |
| DELETE | `/tasks/<id>` | Delete task |
| POST | `/tasks/<id>/complete` | Mark completed |
| POST | `/tasks/<id>/pending` | Mark pending |
| GET | `/tasks/search?q=keyword` | Search tasks |
| GET | `/statistics` | Get statistics |

## 🎨 Screenshots

### C Application
```
████████╗ ██████╗ ██████╗  ██████╗
╚══██╔══╝██╔═══██╗██╔══██╗██╔═══██╗
   ██║   ██║   ██║██║  ██║██║   ██║
   ██║   ██║   ██║██║  ██║██║   ██║
   ██║   ╚██████╔╝██████╔╝╚██████╔╝
   ╚═╝    ╚═════╝ ╚═════╝  ╚═════╝
        ADVANCED TO-DO MANAGER
```

### Web Frontend
Modern, card-based interface with:
- Cyan theme matching C application
- Animated welcome screen
- Priority color coding
- Visual progress tracking

## 🔧 Tech Stack

| Component | Technologies |
|-----------|-------------|
| **C App** | C, ANSI colors, File I/O |
| **Backend** | Python, Flask, Flask-CORS |
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Storage** | Text files (C), JSON (API) |

## 📊 Data Flow

```
┌─────────────┐
│   C CLI     │ ──> tasks.txt
└─────────────┘

┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│ Web Browser │ ───> │  Flask API  │ ───> │ tasks.json  │
└─────────────┘ HTTP └─────────────┘ I/O  └─────────────┘
```

## 🚀 Deployment

### Backend (Production)

**Using Gunicorn:**
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 todoback:app
```

**Using Docker:**
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY backend/ .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "todoback:app"]
```

### Frontend (Production)

Deploy to:
- GitHub Pages (static hosting)
- Netlify / Vercel
- Any web server (Apache, Nginx)

**Update API URL in `frontend/app.js`:**
```javascript
const API_BASE_URL = 'https://your-api-domain.com';
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
python test_api.py
```

### Manual Testing
1. Start backend: `python backend/todoback.py`
2. Run C app: `./todo_manager.exe`
3. Open frontend: Open `frontend/index.html`
4. Test CRUD operations in each

## 🔒 Security Notes

- **CORS**: Currently allows all origins (development)
- **Input Validation**: Title length, priority values validated
- **SQL Injection**: N/A (using JSON file storage)
- **XSS**: HTML escaped in frontend

**For Production:**
- Configure CORS to specific domains
- Add authentication/authorization
- Use database instead of file storage
- Add rate limiting
- Enable HTTPS

## 🌐 CORS Configuration

Backend has CORS enabled:
```python
from flask_cors import CORS
CORS(app)  # Allows all origins
```

For production, restrict to specific domains:
```python
CORS(app, resources={r"/*": {"origins": "https://yourdomain.com"}})
```

## 📝 Example Usage

### cURL Examples

**Add task:**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Complete project", "priority": 1}'
```

**Get statistics:**
```bash
curl http://localhost:5000/statistics
```

### Python Example

```python
import requests

# Add task
response = requests.post('http://localhost:5000/tasks', 
    json={'title': 'Learn Flask', 'priority': 2})
print(response.json())

# Get all tasks
tasks = requests.get('http://localhost:5000/tasks').json()
print(tasks)
```

### JavaScript Example

```javascript
// Add task
const response = await fetch('http://localhost:5000/tasks', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({title: 'Build frontend', priority: 1})
});
const data = await response.json();
console.log(data);
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test all components
5. Submit a pull request

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Created as a comprehensive full-stack to-do list demonstration project.

## 🔗 Related Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [C Programming](https://en.cppreference.com/)

## 📞 Support

For issues or questions:
1. Check the documentation in each folder's README
2. Review the test files for usage examples
3. Open an issue on GitHub

---

**Built with ❤️ using C, Python, and JavaScript**

**Version:** 1.0.0  
**Last Updated:** February 2026

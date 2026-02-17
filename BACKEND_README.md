# To-Do List Backend API

A Flask-based REST API for managing tasks with persistence, priority levels, search, and statistics. Converted from the C to-do manager application.

## Features

- ✅ RESTful API with JSON responses
- ✅ CORS enabled for frontend integration
- ✅ Persistent storage (tasks.json)
- ✅ Priority levels (High/Medium/Low)
- ✅ Task search functionality
- ✅ Statistics with progress tracking
- ✅ Input validation
- ✅ Error handling
- ✅ Maximum 50 tasks limit
- ✅ Maximum 100 character task titles

## Setup

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Server
```bash
python todoback.py
```

Server runs on `http://localhost:5000`

### 3. Test the API
```bash
python test_api.py
```

## API Endpoints

### 🏠 Root / Documentation
- **GET** `/`
- Returns API documentation and available endpoints

### 💚 Health Check
- **GET** `/health`
- Returns server status and task count

### 📋 Get All Tasks
- **GET** `/tasks`
- Returns array of all tasks

**Response:**
```json
[
  {
    "id": 1,
    "title": "Complete project",
    "priority": "High",
    "done": false,
    "created_at": "2026-02-16T10:30:00"
  }
]
```

### ➕ Add New Task
- **POST** `/tasks`
- Body:
```json
{
  "title": "Task name (required, max 100 chars)",
  "priority": 1
}
```
- **Priority:** 1 = High, 2 = Medium, 3 = Low (default: 2)
- **Returns:** Created task with ID

**Response:**
```json
{
  "message": "Task added successfully",
  "task": {
    "id": 1,
    "title": "Task name",
    "priority": "High",
    "done": false,
    "created_at": "2026-02-16T10:30:00"
  }
}
```

### ✏️ Update Task
- **PUT** `/tasks/<id>`
- Body:
```json
{
  "title": "Updated title",
  "priority": 2,
  "done": false
}
```
- All fields optional
- Returns updated task

### ✅ Mark Task as Completed
- **POST** `/tasks/<id>/complete`
- Marks task as done
- Returns updated task

### 🔄 Mark Task as Pending
- **POST** `/tasks/<id>/pending`
- Marks task as pending (not done)
- Returns updated task

### 🗑️ Delete Task
- **DELETE** `/tasks/<id>`
- Deletes task permanently
- Returns success message

### 🔍 Search Tasks
- **GET** `/tasks/search?q=keyword`
- Searches tasks by keyword in title (case-insensitive)
- Returns matching tasks

**Example:** `/tasks/search?q=project`

**Response:**
```json
{
  "keyword": "project",
  "count": 2,
  "results": [
    {
      "id": 1,
      "title": "Complete project documentation",
      "priority": "High",
      "done": false,
      "created_at": "2026-02-16T10:30:00"
    }
  ]
}
```

### 📊 Get Statistics
- **GET** `/statistics`
- Returns task statistics and progress

**Response:**
```json
{
  "total_tasks": 5,
  "completed": 2,
  "pending": 3,
  "progress_percent": 40.0,
  "by_priority": {
    "High": 2,
    "Medium": 1,
    "Low": 2
  }
}
```

## Example Usage with cURL

```bash
# Add a task
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "priority": 1}'

# Get all tasks
curl http://localhost:5000/tasks

# Mark task as completed
curl -X POST http://localhost:5000/tasks/1/complete

# Search tasks
curl "http://localhost:5000/tasks/search?q=Flask"

# Get statistics
curl http://localhost:5000/statistics

# Delete task
curl -X DELETE http://localhost:5000/tasks/1
```

## Data Storage

Tasks are automatically saved to `tasks.json` after each operation. The file is loaded on startup.

**File format:**
```json
[
  {
    "id": 1,
    "title": "Task description",
    "priority": "High",
    "done": false,
    "created_at": "2026-02-16T10:30:00"
  }
]
```

## Error Handling

The API returns appropriate HTTP status codes:

- **200 OK** - Successful request
- **201 Created** - Resource created successfully
- **400 Bad Request** - Invalid input/validation error
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server error

**Error response format:**
```json
{
  "error": "Error message description"
}
```

## Validation Rules

- **Task Title:** Required, 1-100 characters
- **Priority:** Must be 1 (High), 2 (Medium), or 3 (Low)
- **Max Tasks:** Limited to 50 tasks
- **Task ID:** Must be valid integer

## Development

### Run in Debug Mode
```bash
python todoback.py
```

### Production Deployment
Use a production WSGI server like Gunicorn:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 todoback:app
```

## Testing

Run the test script to verify all endpoints:
```bash
python test_api.py
```

This will test:
- Health check
- Adding tasks
- Updating tasks
- Marking completed/pending
- Searching tasks
- Getting statistics
- Deleting tasks

## CORS

CORS is enabled for all origins, allowing frontend applications from any domain to access the API.

## Project Structure

```
backend/
├── todoback.py         # Main Flask application
├── test_api.py         # API test script
├── requirements.txt    # Python dependencies
├── README.md          # This file
└── tasks.json         # Task storage (created automatically)
```

## Related

- Original C implementation: `../todo_manager.c`
- Frontend application: `../frontend/todofront.py`

---

**Version:** 1.0.0  
**Author:** Converted from C to-do manager  
**License:** MIT

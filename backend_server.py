from datetime import datetime
from pathlib import Path
from typing import List, Optional, Union

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

FILE_PATH = Path(__file__).with_name("tasks.json")
MAX_TASKS = 50
MAX_LEN = 100
PRIORITY_MAP = {1: "High", 2: "Medium", 3: "Low"}
VALID_PRIORITIES = {"High", "Medium", "Low"}

app = FastAPI(title="Advanced To-Do Manager API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

tasks: List[dict] = []
task_id = 1


class TaskCreate(BaseModel):
    title: str
    priority: Optional[Union[int, str]] = 2


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    priority: Optional[Union[int, str]] = None
    done: Optional[bool] = None


class Task(BaseModel):
    id: int
    title: str
    priority: str
    done: bool
    created_at: str


def save_tasks() -> None:
    FILE_PATH.write_text(
        __import__("json").dumps(tasks, indent=2),
        encoding="utf-8",
    )


def load_tasks() -> None:
    global tasks, task_id
    if FILE_PATH.exists():
        tasks = __import__("json").loads(FILE_PATH.read_text(encoding="utf-8"))
        task_id = max((t["id"] for t in tasks), default=0) + 1
    else:
        tasks = []
        task_id = 1


def normalize_priority(priority: Union[int, str]) -> str:
    if isinstance(priority, int):
        if priority not in PRIORITY_MAP:
            raise HTTPException(
                status_code=400,
                detail="Priority must be 1 (High), 2 (Medium), or 3 (Low)",
            )
        return PRIORITY_MAP[priority]
    if priority not in VALID_PRIORITIES:
        raise HTTPException(
            status_code=400,
            detail="Priority must be High, Medium, or Low",
        )
    return priority


def find_task(task_id_param: int) -> dict:
    for task in tasks:
        if task["id"] == task_id_param:
            return task
    raise HTTPException(status_code=404, detail="Task not found")


@app.on_event("startup")
def startup() -> None:
    load_tasks()


@app.get("/health")
def health_check() -> dict:
    return {"status": "OK", "tasks_count": len(tasks)}


@app.get("/tasks", response_model=List[Task])
def get_tasks() -> List[dict]:
    return tasks


@app.post("/tasks", response_model=Task, status_code=201)
def add_task(payload: TaskCreate) -> dict:
    global task_id
    title = payload.title.strip()
    if not title:
        raise HTTPException(status_code=400, detail="Title cannot be empty")
    if len(title) > MAX_LEN:
        raise HTTPException(
            status_code=400,
            detail=f"Title too long (max {MAX_LEN} characters)",
        )
    if len(tasks) >= MAX_TASKS:
        raise HTTPException(
            status_code=400,
            detail=f"Maximum task limit ({MAX_TASKS}) reached",
        )

    priority = normalize_priority(payload.priority)
    task = {
        "id": task_id,
        "title": title,
        "priority": priority,
        "done": False,
        "created_at": datetime.now().isoformat(),
    }
    tasks.append(task)
    task_id += 1
    save_tasks()
    return task


@app.put("/tasks/{task_id_param}", response_model=Task)
def update_task(task_id_param: int, payload: TaskUpdate) -> dict:
    task = find_task(task_id_param)
    if payload.title is not None:
        title = payload.title.strip()
        if not title:
            raise HTTPException(status_code=400, detail="Title cannot be empty")
        if len(title) > MAX_LEN:
            raise HTTPException(
                status_code=400,
                detail=f"Title too long (max {MAX_LEN} characters)",
            )
        task["title"] = title
    if payload.priority is not None:
        task["priority"] = normalize_priority(payload.priority)
    if payload.done is not None:
        task["done"] = payload.done
    save_tasks()
    return task


@app.post("/tasks/{task_id_param}/complete", response_model=Task)
def mark_completed(task_id_param: int) -> dict:
    task = find_task(task_id_param)
    task["done"] = True
    save_tasks()
    return task


@app.post("/tasks/{task_id_param}/pending", response_model=Task)
def mark_pending(task_id_param: int) -> dict:
    task = find_task(task_id_param)
    task["done"] = False
    save_tasks()
    return task


@app.delete("/tasks/{task_id_param}")
def delete_task(task_id_param: int) -> dict:
    global tasks
    before = len(tasks)
    tasks = [t for t in tasks if t["id"] != task_id_param]
    if len(tasks) == before:
        raise HTTPException(status_code=404, detail="Task not found")
    save_tasks()
    return {"message": "Task deleted successfully"}


@app.get("/tasks/search", response_model=dict)
def search_tasks(q: str = Query("", min_length=1)) -> dict:
    keyword = q.strip()
    if not keyword:
        raise HTTPException(
            status_code=400,
            detail="Search keyword required (use ?q=keyword)",
        )
    results = [t for t in tasks if keyword.lower() in t["title"].lower()]
    return {"keyword": keyword, "count": len(results), "results": results}


@app.get("/statistics")
def get_statistics() -> dict:
    total = len(tasks)
    completed = len([t for t in tasks if t["done"]])
    pending = total - completed
    
    # Count by priority
    high_count = len([t for t in tasks if t["priority"] == "High"])
    medium_count = len([t for t in tasks if t["priority"] == "Medium"])
    low_count = len([t for t in tasks if t["priority"] == "Low"])
    
    # Calculate progress percentage
    progress = ((completed / total) * 100) if total > 0 else 0
    
    return {
        "total_tasks": total,
        "completed": completed,
        "pending": pending,
        "progress_percent": progress,
        "by_priority": {
            "High": high_count,
            "Medium": medium_count,
            "Low": low_count
        }
    }


@app.get("/")
def index() -> dict:
    return {
        "service": "Advanced To-Do Manager API",
        "version": "1.0.0",
        "endpoints": {
            "GET /": "API documentation",
            "GET /health": "Health check",
            "GET /tasks": "Get all tasks",
            "POST /tasks": "Add new task (body: {title, priority})",
            "PUT /tasks/{id}": "Update task",
            "DELETE /tasks/{id}": "Delete task",
            "POST /tasks/{id}/complete": "Mark task completed",
            "POST /tasks/{id}/pending": "Mark task pending",
            "GET /tasks/search?q=keyword": "Search tasks",
            "GET /statistics": "Get statistics and analytics",
        },
    }

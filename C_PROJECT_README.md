# Advanced To-Do Manager (C)

A command-line task management application with priority levels, persistent storage, and colorful UI.

## Features

- ✅ Add tasks with priority levels (High/Medium/Low)
- ✅ Delete tasks
- ✅ Mark tasks as completed or pending
- ✅ Search tasks by keyword
- ✅ View statistics with progress bar
- ✅ Data persistence (saved to tasks.txt)
- ✅ Colorful ASCII UI with box-drawing characters

## Compilation

### Windows (MinGW/GCC)
```bash
gcc todo_manager.c -o todo_manager.exe
```

### Windows (MSVC)
```bash
cl todo_manager.c
```

### Linux/Mac
```bash
gcc todo_manager.c -o todo_manager
```

## Running the Application

### Windows
```bash
.\todo_manager.exe
```

### Linux/Mac
```bash
./todo_manager
```

## Usage

1. **Add Task**: Create a new task with priority (1=High, 2=Medium, 3=Low)
2. **Delete Task**: Remove a task by its number
3. **Mark Completed**: Mark a task as done
4. **Mark Pending**: Revert a task to pending status
5. **Show Tasks**: Display all tasks with their details
6. **Search Task**: Find tasks by keyword
7. **Statistics**: View completion statistics and progress bar
8. **Exit**: Save and quit the application

## Data Storage

Tasks are saved in `tasks.txt` in the same directory as the executable.
Format: `status|priority|task_description`

## Requirements

- C compiler (GCC, Clang, or MSVC)
- Terminal with Unicode support (for box-drawing characters)
- Terminal with ANSI color support (optional, for colors)

## Notes

- Maximum 50 tasks
- Maximum 100 characters per task
- Colors work best on modern terminals (Windows Terminal, iTerm2, etc.)
- On older Windows Command Prompt, enable ANSI colors or colors may not display correctly

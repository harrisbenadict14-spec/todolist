"""
Test script for To-Do API
Run this after starting the backend server
"""
import requests
import json

BASE_URL = "http://localhost:3000"

def print_response(response, title):
    """Print formatted response"""
    print(f"\n{'=' * 50}")
    print(f"✅ {title}")
    print(f"{'=' * 50}")
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")

def test_api():
    """Run API tests"""
    print("🧪 Testing Advanced To-Do Manager API")
    
    # 1. Health check
    response = requests.get(f"{BASE_URL}/health")
    print_response(response, "Health Check")
    
    # 2. Get all tasks (should be empty)
    response = requests.get(f"{BASE_URL}/tasks")
    print_response(response, "Get All Tasks (Initial)")
    
    # 3. Add tasks
    task1 = {"title": "Complete project documentation", "priority": 1}
    response = requests.post(f"{BASE_URL}/tasks", json=task1)
    print_response(response, "Add Task #1 (High Priority)")
    task1_id = response.json()["task"]["id"]
    
    task2 = {"title": "Review code changes", "priority": 2}
    response = requests.post(f"{BASE_URL}/tasks", json=task2)
    print_response(response, "Add Task #2 (Medium Priority)")
    
    task3 = {"title": "Update README", "priority": 3}
    response = requests.post(f"{BASE_URL}/tasks", json=task3)
    print_response(response, "Add Task #3 (Low Priority)")
    
    # 4. Get all tasks
    response = requests.get(f"{BASE_URL}/tasks")
    print_response(response, "Get All Tasks")
    
    # 5. Mark task as completed
    response = requests.post(f"{BASE_URL}/tasks/{task1_id}/complete")
    print_response(response, f"Mark Task #{task1_id} as Completed")
    
    # 6. Search tasks
    response = requests.get(f"{BASE_URL}/tasks/search?q=code")
    print_response(response, "Search Tasks (keyword: 'code')")
    
    # 7. Update task
    update_data = {"title": "Review and merge code changes", "priority": 1}
    response = requests.put(f"{BASE_URL}/tasks/2", json=update_data)
    print_response(response, "Update Task #2")
    
    # 8. Delete task
    response = requests.delete(f"{BASE_URL}/tasks/3")
    print_response(response, "Delete Task #3")
    
    # 9. Final task list
    response = requests.get(f"{BASE_URL}/tasks")
    print_response(response, "Final Task List")
    
    print("\n" + "=" * 50)
    print("✅ All tests completed!")
    print("=" * 50)

if __name__ == "__main__":
    try:
        test_api()
    except requests.exceptions.ConnectionError:
        print("❌ Error: Cannot connect to server.")
        print("Make sure the backend is running on http://localhost:5000")
    except Exception as e:
        print(f"❌ Error: {e}")

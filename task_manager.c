#include <stdio.h>
#include <string.h>
#include <stdlib.h>

/* ---------- CONSTANTS ---------- */
#define MAX_TASKS 50
#define MAX_LEN 100
#define FILE_NAME "tasks.txt"

/* ---------- COLORS ---------- */
#define RESET   "\033[0m"
#define RED     "\033[1;31m"
#define GREEN   "\033[1;32m"
#define YELLOW  "\033[1;33m"
#define CYAN    "\033[1;36m"

/* ---------- DATA ---------- */
char tasks[MAX_TASKS][MAX_LEN];
int done[MAX_TASKS];        // 0 = pending, 1 = completed
int priority[MAX_TASKS];    // 1 = High, 2 = Medium, 3 = Low
int count = 0;

/* ---------- UI ---------- */
void clearScreen() {
    system("cls || clear");
}

void pauseScreen() {
    printf("\nPress ENTER to continue...");
    getchar();
}

void welcomeScreen() {
    clearScreen();
    printf(CYAN);
    printf("████████╗ ██████╗ ██████╗  ██████╗\n");
    printf("╚══██╔══╝██╔═══██╗██╔══██╗██╔═══██╗\n");
    printf("   ██║   ██║   ██║██║  ██║██║   ██║\n");
    printf("   ██║   ██║   ██║██║  ██║██║   ██║\n");
    printf("   ██║   ╚██████╔╝██████╔╝╚██████╔╝\n");
    printf("   ╚═╝    ╚═════╝ ╚═════╝  ╚═════╝\n");
    printf("        ADVANCED TO-DO MANAGER\n");
    printf(RESET);
    pauseScreen();
}

void header() {
    printf(CYAN);
    printf("╔════════════════════════════════════╗\n");
    printf("║        ADVANCED TO-DO LIST         ║\n");
    printf("╚════════════════════════════════════╝\n");
    printf(RESET);
}

void showMenu() {
    printf(CYAN);
    printf("╔════════════════════════════════════╗\n");
    printf("║ 1. Add Task                        ║\n");
    printf("║ 2. Delete Task                     ║\n");
    printf("║ 3. Mark Task Completed             ║\n");
    printf("║ 4. Mark Task Pending               ║\n");
    printf("║ 5. Show Tasks                      ║\n");
    printf("║ 6. Search Task                     ║\n");
    printf("║ 7. Statistics                      ║\n");
    printf("║ 8. Exit                            ║\n");
    printf("╚════════════════════════════════════╝\n");
    printf(RESET);
}

/* ---------- FILE ---------- */
void saveTasks() {
    FILE *fp = fopen(FILE_NAME, "w");
    for (int i = 0; i < count; i++)
        fprintf(fp, "%d|%d|%s\n", done[i], priority[i], tasks[i]);
    fclose(fp);
}

void loadTasks() {
    FILE *fp = fopen(FILE_NAME, "r");
    if (!fp) return;

    while (fscanf(fp, "%d|%d|%[^\n]\n",
                  &done[count],
                  &priority[count],
                  tasks[count]) != EOF) {
        count++;
    }
    fclose(fp);
}

/* ---------- TASK LOGIC ---------- */
void addTask() {
    if (count >= MAX_TASKS) return;

    printf("Enter task: ");
    fgets(tasks[count], MAX_LEN, stdin);
    tasks[count][strcspn(tasks[count], "\n")] = 0;

    printf("Priority (1-High, 2-Medium, 3-Low): ");
    scanf("%d", &priority[count]);
    getchar();

    done[count] = 0;
    count++;
    saveTasks();

    printf(GREEN "\nTask Added Successfully!\n" RESET);
}

void showTasks() {
    if (count == 0) {
        printf(YELLOW "No tasks available.\n" RESET);
        return;
    }

    for (int i = 0; i < count; i++) {
        printf("╔════════════════════════════════════╗\n");
        printf("║ Task #%02d                          ║\n", i + 1);
        printf("╠════════════════════════════════════╣\n");
        printf("║ %-34s ║\n", tasks[i]);
        printf("║ Status   : %-20s ║\n",
               done[i] ? "Completed" : "Pending");
        printf("║ Priority : ");
        if (priority[i] == 1) printf("High");
        else if (priority[i] == 2) printf("Medium");
        else printf("Low");
        printf("                     ║\n");
        printf("╚════════════════════════════════════╝\n\n");
    }
}

void deleteTask() {
    int index;
    showTasks();
    printf("Enter task number: ");
    scanf("%d", &index);
    getchar();
    index--;

    if (index < 0 || index >= count) return;

    for (int i = index; i < count - 1; i++) {
        strcpy(tasks[i], tasks[i + 1]);
        done[i] = done[i + 1];
        priority[i] = priority[i + 1];
    }
    count--;
    saveTasks();
    printf(GREEN "Task Deleted!\n" RESET);
}

void markTask(int status) {
    int index;
    showTasks();
    printf("Enter task number: ");
    scanf("%d", &index);
    getchar();
    index--;

    if (index < 0 || index >= count) return;

    done[index] = status;
    saveTasks();
}

void searchTask() {
    char key[MAX_LEN];
    printf("Enter keyword: ");
    fgets(key, MAX_LEN, stdin);
    key[strcspn(key, "\n")] = 0;

    for (int i = 0; i < count; i++) {
        if (strstr(tasks[i], key))
            printf("%d. %s\n", i + 1, tasks[i]);
    }
}

void progressBar(int completed, int total) {
    int percent = total ? (completed * 100 / total) : 0;
    int bars = percent / 10;

    printf("\nProgress: [");
    for (int i = 0; i < 10; i++)
        printf(i < bars ? "█" : " ");
    printf("] %d%%\n", percent);
}

void showStats() {
    int completed = 0;
    for (int i = 0; i < count; i++)
        if (done[i]) completed++;

    printf("\nTotal Tasks : %d\n", count);
    printf("Completed  : %d\n", completed);
    printf("Pending    : %d\n", count - completed);
    progressBar(completed, count);
}

/* ---------- MAIN ---------- */
int main() {
    int choice;
    loadTasks();
    welcomeScreen();

    while (1) {
        clearScreen();
        header();
        showMenu();

        printf("\nEnter choice: ");
        scanf("%d", &choice);
        getchar();

        clearScreen();
        header();

        switch (choice) {
            case 1: addTask(); break;
            case 2: deleteTask(); break;
            case 3: markTask(1); break;
            case 4: markTask(0); break;
            case 5: showTasks(); break;
            case 6: searchTask(); break;
            case 7: showStats(); break;
            case 8: return 0;
            default: printf(RED "Invalid choice!\n" RESET);
        }
        pauseScreen();
    }
}

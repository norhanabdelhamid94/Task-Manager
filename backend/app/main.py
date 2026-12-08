from fastapi import FastAPI
from fastapi.responses import JSONResponse
import json

app = FastAPI()


# @app.get("/")
# async def root():
#     return {"message": "Hello World"}


@app.get("/tasks")
async def getTasks():
    file = open("app/tasks.json")
    return json.load(file)


@app.get("/tasks/filter")
async def getTask(priority: str):
    file = open("app/tasks.json")
    tasks = json.load(file)
    if priority != "All":
        tasks = [task for task in tasks if task["priority"] == priority]
    print("After filtering:", tasks)
    if tasks:
        return tasks
    else:
        return JSONResponse(status_code=404, content={"message": "Task not found"})


@app.get("/tasks/search")
async def getTask(q: str):
    file = open("app/tasks.json")
    tasks = json.load(file)
    if q != "All":
        tasks = [task for task in tasks if q.lower() in task["title"].lower()]
    print("After filtering:", tasks)
    if tasks:
        return tasks
    else:
        return JSONResponse(status_code=404, content={"message": "Task not found"})


@app.get("/tasks/{task_id}")
async def getTask(task_id: int):
    file = open("app/tasks.json")
    tasks = json.load(file)
    return [task for task in tasks if task["id"] == task_id]


@app.put("/tasks/")
async def updateTask(updatedTask: dict):
    file = open("app/tasks.json")
    tasks = json.load(file)
    for i, task in enumerate(tasks):
        if task["id"] == updatedTask["id"]:
            tasks[i] = updatedTask
            file = open("app/tasks.json", "w")
            json.dump(tasks, file, indent=4)
            file.close()

    return updatedTask


@app.delete("/tasks/{task_id}")
async def deleteTask(task_id: int):
    file = open("app/tasks.json")
    tasks = json.load(file)
    tasks = [task for task in tasks if task["id"] != task_id]
    file = open("app/tasks.json", "w")
    json.dump(tasks, file, indent=4)
    file.close()
    return {"message": "Task deleted"}

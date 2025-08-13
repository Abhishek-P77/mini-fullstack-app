from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ------------------ Pydantic model ------------------
class Todo(BaseModel):
    id: int | None = None          # Optional when creating
    title: str

# ------------------ FastAPI app ---------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In‑memory “database”
todos: list[Todo] = [Todo(id=1, title="Learn FastAPI")]

@app.get("/todos", response_model=list[Todo])
def get_todos():
    return todos

@app.post("/todos", response_model=Todo)
def create_todo(todo: Todo):
    todo.id = len(todos) + 1
    todos.append(todo)
    return todo

import { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Checkbox } from './components/ui/checkbox';
import { Pencil, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from './components/ui/dropdown-menu';
import { Badge } from './components/ui/badge';
interface Task {
  id: number;
  title: string;
  completed: boolean;
    priority: string
}

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
const [priority, setPriority] = useState("Low");

  const handleChange = (event: any) => {
    setTask(event.target.value);
  };
  const handleAdd = () => {
    if (task.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      title: task,
      completed: false,
        priority: priority
    };

    setTasks([...tasks, newTask]);
    setTask("");
    console.log(setTasks, 'setTasks');
    console.log(setTask, 'setTask');

  };
  const handleDelete = (id: number) => {
  setTasks(tasks.filter((task) => task.id !== id));
};

const handleEdit = (id: number) => {
  const selectedTask = tasks.find((task) => task.id === id);

  if (!selectedTask) return;

  const newTitle = window.prompt("Edit your task:", selectedTask.title);

  if (!newTitle || newTitle.trim() === "") return;

  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, title: newTitle.trim() }
        : task
    )
  );
};
const getPriorityStyle = (priority: string) => {
  switch (priority) {
    case "High":
      return "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300";

    case "Medium":
      return "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300";

    case "Low":
      return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";

    default:
      return "";
  }
};
  return (
    <>
      <div className="flex items-center gap-2 items-center  w-full max-w-md justify-center m-auto mt-10">
        <Input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={handleChange}
        />
    
<DropdownMenu modal={false}>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    {priority}
  </DropdownMenuTrigger>

  <DropdownMenuContent>
    <DropdownMenuItem onClick={() => setPriority("Low")}>Low</DropdownMenuItem>
    <DropdownMenuItem onClick={() => setPriority("Medium")}>Medium</DropdownMenuItem>
    <DropdownMenuItem onClick={() => setPriority("High")}>High</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>


        <Button onClick={handleAdd}>
          Add
        </Button>
      </div>

  
{tasks.length > 0 ? tasks.map((item: Task) => (
  <div
    key={item.id}
    className="flex items-center justify-between gap-3 border rounded-lg p-2 mb-2
    w-full max-w-md justify-centers m-auto mt-5 bg-gray-100 dark:bg-gray-800"
  >
    <div className="flex items-center gap-2 min-w-0">
      <Checkbox
        checked={item.completed}
        onCheckedChange={(checked) => {
          setTasks(
            tasks.map((task) =>
              task.id === item.id
                ? { ...task, completed: checked === true }
                : task
            )
          );
        }}
      />

      <label
        className={item.completed ? "line-through text-gray-400" : ""}
      >
        {item.title}
      </label>

      <Badge className={getPriorityStyle(item.priority)}>
        {item.priority}
      </Badge>
    </div>

    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleEdit(item.id)}
      >
        <Pencil size={16} />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleDelete(item.id)}
      >
        <Trash2 size={16} />
      </Button>
    </div>
  </div>
)) : <p   className="flex items-center justify-between gap-3 border rounded-lg p-2 mb-2
    w-full max-w-md justify-centers m-auto mt-5">No Tasks added</p>}

    </>
  );
}

export default App;

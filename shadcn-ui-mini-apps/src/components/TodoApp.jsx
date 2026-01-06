import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

function TodoApp() {
  const [taskText, setTaskText] = useState("");
  const [taskList, setTaskList] = useState([]);

  const handleAddTask = () => {
    if (taskText.trim() === "") return;

    const newTask = {
      label: taskText,
      done: false
    };

    setTaskList((prev) => [...prev, newTask]);
    setTaskText("");
  };

  const handleToggle = (taskIndex) => {
    const modifiedTasks = taskList.map((task, index) =>
      index === taskIndex
        ? { ...task, done: !task.done }
        : task
    );

    setTaskList(modifiedTasks);
  };

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>My Tasks</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Add a new task"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <Button onClick={handleAddTask}>
            Add Task
          </Button>
        </div>

        {taskList.length === 0 && (
          <p className="text-sm text-gray-500">
            No tasks added yet
          </p>
        )}

        {taskList.map((task, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded border p-2"
          >
            <Checkbox
              checked={task.done}
              onCheckedChange={() => handleToggle(i)}
            />

            <span
              className={
                task.done
                  ? "line-through text-muted-foreground"
                  : ""
              }
            >
              {task.label}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default TodoApp;

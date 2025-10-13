// app/api/tasks/route.ts
import { NextResponse } from "next/server";

let tasks: { id: number; title: string; completed: boolean }[] = [
  { id: 1, title: "Learn Next.js", completed: false },
  { id: 2, title: "Write a project", completed: false },
];

// GET → return all tasks
export async function GET() {
  return NextResponse.json(tasks);
}

// POST → add new task
export async function POST(req: Request) {
  const body = await req.json(); // parse JSON
  const newTask = {
    id: tasks.length + 1,
    title: body.title,
    completed: false,
  };
  tasks.push(newTask);
  return NextResponse.json(newTask, { status: 201 });
}

// PUT → toggle task completed
export async function PUT(req: Request) {
  const body = await req.json();
  const task = tasks.find((t) => t.id === body.id);
  if (task) {
    task.completed = !task.completed;
    return NextResponse.json(task);
  }
  return NextResponse.json({ message: "Task not found" }, { status: 404 });
}

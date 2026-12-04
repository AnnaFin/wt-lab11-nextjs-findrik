import TaskCard from "../components/TaskCard";
import { headers } from "next/headers";

// Отключаем статическую генерацию, чтобы fetch выполнялся только при открытии страницы
export const dynamic = 'force-dynamic';

type Task = {
  id: number;
  title: string;
  projectName: string;
  priority: string;
  description: string;
  isCompleted: boolean;
};

async function getTasks(): Promise<Task[]> {
  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = headersList.get("x-forwarded-proto") || "http";
  const baseUrl = `${protocol}://${host}`;

  const response = await fetch(`${baseUrl}/api/tasks`, {
    cache: "no-store",
  });
  return response.json();
}

export default async function Tasks() {
  const tasks = await getTasks();

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-black">Задачи IT-проектов</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            id={task.id}
            title={task.title} 
            projectName={task.projectName} 
            priority={task.priority}
            description={task.description}
            isCompleted={task.isCompleted}
          />
        ))}
      </div>
    </main>
  );
}

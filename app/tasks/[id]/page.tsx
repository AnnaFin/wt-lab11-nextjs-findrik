import Link from "next/link";
import { headers } from "next/headers";

// Отключаем статическую генерацию для динамического маршрута
export const dynamic = 'force-dynamic';

export default async function TaskDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = headersList.get("x-forwarded-proto") || "http";
  const baseUrl = `${protocol}://${host}`;

  const res = await fetch(`${baseUrl}/api/tasks/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return (
      <main className="p-10 text-center text-black">
        <h1 className="text-3xl text-red-600 font-bold mb-4">Задача не найдена</h1>
        <p className="mb-4 text-gray-600">ID, который мы искали: {id}</p>
        <Link href="/tasks" className="text-blue-600 hover:underline">
          Вернуться к списку
        </Link>
      </main>
    );
  }

  const task = await res.json();

  return (
    <main className="p-10 max-w-2xl mx-auto text-black">
      <div className="bg-white p-8 rounded-lg shadow-md border">
        <h1 className="text-3xl font-bold mb-4">{task.title}</h1>
        <p className="text-lg mb-2"><strong>Проект:</strong> {task.projectName}</p>
        <p className="text-lg mb-2"><strong>Приоритет:</strong> {task.priority}</p>
        <p className="text-lg mb-4"><strong>Статус:</strong> {task.isCompleted ? "Выполнено" : "В работе"}</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-2">Описание:</h2>
        <p className="text-gray-700 bg-gray-50 p-4 rounded border">{task.description}</p>

        <div className="mt-8">
          <Link href="/tasks" className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition">
            Назад к списку
          </Link>
        </div>
      </div>
    </main>
  );
}

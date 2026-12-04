import Link from "next/link";

type TaskCardProps = {
  id: number;
  title: string;
  projectName: string;
  priority: string;
  description: string;
  isCompleted: boolean;
};

export default function TaskCard({ id, title, projectName, priority, description, isCompleted }: TaskCardProps) {
  return (
    <article className="p-6 border rounded-lg shadow-md bg-white text-black mb-4 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-xl font-bold">{title}</h2>
          <span className={`px-2 py-1 text-xs rounded-full text-white ${isCompleted ? 'bg-green-500' : 'bg-orange-500'}`}>
            {isCompleted ? "Выполнено" : "В работе"}
          </span>
        </div>
        <p className="text-gray-700 font-medium mb-1">Проект: {projectName}</p>
        <p className="text-sm font-semibold text-blue-600 mb-3">Приоритет: {priority}</p>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
      </div>
      
      <Link 
        href={`/tasks/${id}`} 
        className="mt-auto block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Подробнее
      </Link>
    </article>
  );
}
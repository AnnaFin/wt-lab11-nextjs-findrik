import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 text-black">
      <h1 className="text-4xl font-bold mb-4">Web-технологии</h1>
      <p className="text-xl mb-2">Обзорная работа по Next.js</p>
      <p className="text-gray-600 max-w-md text-center mb-8">
        Разработка современных веб-приложений с использованием React и Next.js.
      </p>
      
      <nav className="flex gap-6">
        <Link href="/about" className="text-blue-600 font-semibold hover:underline text-lg">
          О приложении
        </Link>
        <Link href="/tasks" className="text-blue-600 font-semibold hover:underline text-lg">
          Задачи
        </Link>
        <Link href="/contacts" className="text-blue-600 font-semibold hover:underline text-lg">
          Контакты
        </Link>
      </nav>
    </main>
  );
}
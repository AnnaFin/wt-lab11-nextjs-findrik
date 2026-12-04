export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);

  const tasks = [
    { id: 1, title: "Разработка API", projectName: "CRM System", priority: "High", description: "Создать REST API для управления клиентами и задачами.", isCompleted: false },
    { id: 2, title: "Дизайн интерфейса", projectName: "CRM System", priority: "Medium", description: "Разработать макеты в Figma для мобильной и десктопной версий.", isCompleted: true },
    { id: 3, title: "Настройка CI/CD", projectName: "Mobile Banking", priority: "Low", description: "Настроить автоматическую сборку и деплой через GitHub Actions.", isCompleted: false },
  ];

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return Response.json({ error: "Задача не найдена" }, { status: 404 });
  }

  return Response.json(task);
}
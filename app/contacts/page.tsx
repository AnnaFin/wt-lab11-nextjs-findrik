export default function Contacts() {
  return (
    <main className="p-10 max-w-2xl mx-auto text-black">
      <h1 className="text-3xl font-bold mb-6">Контакты</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md border space-y-4 text-lg">
        <p>
          <strong className="inline-block w-24">Адрес:</strong> 
          г. Минск, ул. IT-Технологий, д. 11, офис 404
        </p>
        <p>
          <strong className="inline-block w-24">Телефон:</strong> 
          +375 (29) 123-45-67
        </p>
        <p>
          <strong className="inline-block w-24">Email:</strong> 
          support@it-tasks.by
        </p>
      </div>
    </main>
  );
}
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/progress');
      const data = await response.json();
      setLogs(data);
      setLoading(false);
    } catch (error) {
      console.error('Помилка завантаження прогресу:', error);
    }
  };

  const handleDelete = async (logId) => {
    if (!window.confirm('Точно видалити цей запис з історії?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/progress/${logId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Оновлюємо список на фронтенді без перезавантаження сторінки
        setLogs(logs.filter((log) => log.log_id !== logId));
      }
    } catch (error) {
      console.error('Помилка видалення:', error);
    }
  };

  // Підрахунок простої статистики
  const totalWorkouts = logs.length;
  const totalMinutes = logs.reduce((sum, log) => sum + (log.duration_minutes || 0), 0);

  if (loading) return <p className="text-gray-600">Завантаження дашборду...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Мій Дашборд</h1>
      
      {/* Секція статистики */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-blue-100 border-l-4 border-l-blue-500">
          <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Виконано тренувань</h3>
          <p className="text-3xl font-bold text-gray-800">{totalWorkouts}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100 border-l-4 border-l-green-500">
          <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Загальний час (хв)</h3>
          <p className="text-3xl font-bold text-gray-800">{totalMinutes}</p>
        </div>
      </div>

      {/* Секція історії */}
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Історія активності</h2>
      
      {logs.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500 mb-4">Ти ще не виконав жодного тренування.</p>
          <a href="/workouts" className="text-blue-600 font-medium hover:underline">Перейти до каталогу →</a>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дата</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Тренування</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Категорія</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Час</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Дії</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.map((log) => (
                <tr key={log.log_id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(log.completed_at).toLocaleString('uk-UA', {
                      day: '2-digit', month: '2-digit', year: 'numeric',
                      hour: '2-digit', minute: '2-digit'
                    })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {log.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">
                      {log.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.duration_minutes} хв
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={() => handleDelete(log.log_id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      Видалити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
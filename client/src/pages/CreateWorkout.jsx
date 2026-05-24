import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateWorkout() {
  const navigate = useNavigate(); 
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Кардіо',
    duration_minutes: 30
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    try {
      const response = await fetch('http://localhost:5000/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate('/workouts');
      }
    } catch (error) {
      console.error('Помилка при створенні:', error);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Додати нове тренування</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Назва тренування</label>
          <input 
            type="text" name="title" required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.title} onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Опис</label>
          <textarea 
            name="description" rows="3"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.description} onChange={handleChange}
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">Категорія</label>
            <select 
              name="category"
              className="w-full border border-gray-300 rounded-md p-2 outline-none"
              value={formData.category} onChange={handleChange}
            >
              <option value="Кардіо">Кардіо</option>
              <option value="Силове">Силове</option>
              <option value="Відновлення">Відновлення</option>
              <option value="Гнучкість">Гнучкість</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Тривалість (хв)</label>
            <input 
              type="number" name="duration_minutes" required min="1"
              className="w-full border border-gray-300 rounded-md p-2 outline-none"
              value={formData.duration_minutes} onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md mt-4 transition">
          Зберегти тренування
        </button>
      </form>
    </div>
  );
}
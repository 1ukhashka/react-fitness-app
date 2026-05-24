import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WorkoutCatalog() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/workouts')
      .then((res) => res.json())
      .then((data) => {
        setWorkouts(data);
        setLoading(false);
      });
  }, []);

  // Виправлена функція без зайвих слешів
  const handleDelete = async (id, title) => {
    if (!window.confirm(`Точно видалити тренування "${title}"? Це також видалить його з історії.`)) return;

    try {
      const response = await fetch(`http://localhost:5000/api/workouts/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setWorkouts(workouts.filter((w) => w.id !== id));
      }
    } catch (error) {
      console.error('Помилка видалення:', error);
    }
  };

  if (loading) return <div className="text-blue-500 font-bold animate-pulse text-xl text-center mt-20">Завантаження...</div>;

  return (
    <div className="animate-fade-in">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight drop-shadow-sm">Каталог</h1>
        <p className="text-slate-500 mt-2 font-medium">Обери програму та починай працювати.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-white/60 backdrop-blur-lg border border-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all relative group">
            
            <button 
              onClick={() => handleDelete(workout.id, workout.title)}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white shadow-sm"
              title="Видалити тренування"
            >
              ✕
            </button>

            <div className="flex justify-between items-start mb-6 pr-8">
              <h2 className="text-2xl font-bold text-slate-800">{workout.title}</h2>
            </div>
            
            <div className="mb-4">
              <span className="bg-white/80 border border-slate-100 text-slate-600 text-xs font-bold px-4 py-2 rounded-2xl shadow-sm uppercase tracking-wider">
                {workout.category}
              </span>
            </div>
            
            <p className="text-slate-500 mb-8 flex-grow leading-relaxed font-medium">{workout.description}</p>
            
            <div className="flex justify-between items-center pt-6 border-t border-slate-200/50">
              <div className="flex items-center gap-2">
                <span className="text-blue-500 text-xl drop-shadow-sm">⏱</span>
                <span className="text-lg font-bold text-slate-700">{workout.duration_minutes} <span className="text-sm text-slate-400 font-normal">хв</span></span>
              </div>
              
              {/* Виправлений роут без зайвих слешів */}
              <button 
                onClick={() => navigate(`/workout/${workout.id}`)}
                className="bg-white border border-white shadow-[0_4px_15px_rgba(0,0,0,0.05)] text-blue-600 font-black px-6 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-transform"
              >
                Почати
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
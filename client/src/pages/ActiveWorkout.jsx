import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ActiveWorkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/workouts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setWorkout(data);
        setTimeLeft(data.duration_minutes * 60);
      });
  }, [id]);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && workout) {
      handleFinish();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, workout]);

  const handleFinish = async () => {
    setIsActive(false);
    try {
      await fetch('http://localhost:5000/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workout_id: id }),
      });
      navigate('/'); 
    } catch (error) {
      console.error('Помилка збереження:', error);
    }
  };

  if (!workout) return <div className="text-slate-500 text-center mt-20 text-xl font-medium animate-pulse">Завантаження...</div>;

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const totalSeconds = workout.duration_minutes * 60;
  const progressPercent = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-4">
      {/* Скляна картка з м'якою тінню (Soft UI) */}
      <div className="w-full max-w-md bg-white/60 backdrop-blur-xl border border-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(15,23,42,0.05)] relative overflow-hidden">
        
        {/* М'яка лінія прогресу */}
        <div className="absolute top-0 left-0 h-1.5 bg-slate-100 w-full">
          <div 
            className="h-full bg-blue-400 transition-all duration-1000 ease-linear shadow-[0_0_10px_rgba(96,165,250,0.5)]" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="text-center mb-8 mt-4">
          <span className="text-blue-500 bg-blue-50 border border-blue-100 text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block">
            {workout.category}
          </span>
          <h1 className="text-3xl font-black text-slate-800 mb-2 drop-shadow-sm">{workout.title}</h1>
          <p className="text-slate-500 font-medium">{workout.description}</p>
        </div>

        {/* Таймер з втиснутим неоморфним ефектом */}
        <div className="flex justify-center items-center my-10">
          <div className="bg-slate-50/50 border-2 border-white rounded-[2rem] p-8 shadow-[inset_0_4px_10px_rgba(0,0,0,0.05)] w-full text-center">
            <div className="text-7xl font-black text-slate-700 tabular-nums tracking-tighter">
              {minutes}:{seconds}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setIsActive(!isActive)}
            className="w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 bg-white border border-slate-100 text-slate-700 shadow-sm hover:shadow-md active:scale-95"
          >
            {isActive ? '⏸ Пауза' : '▶ Продовжити'}
          </button>
          
          <button 
            onClick={handleFinish}
            className="w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 bg-blue-500 text-white shadow-[0_10px_20px_rgba(59,130,246,0.3)] hover:bg-blue-600 hover:shadow-[0_10px_25px_rgba(59,130,246,0.4)] active:scale-95 border border-blue-400"
          >
            🏁 Завершити достроково
          </button>
        </div>
      </div>
    </div>
  );
}
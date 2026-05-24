import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import WorkoutCatalog from './pages/WorkoutCatalog';
import CreateWorkout from './pages/CreateWorkout';
import ActiveWorkout from './pages/ActiveWorkout';

function App() {
  return (
    // Дуже ніжний світлий фон для контрасту зі скляними елементами
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 text-slate-800 font-sans selection:bg-blue-200">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workouts" element={<WorkoutCatalog />} />
          <Route path="/create-workout" element={<CreateWorkout />} />
          <Route path="/workout/:id" element={<ActiveWorkout />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
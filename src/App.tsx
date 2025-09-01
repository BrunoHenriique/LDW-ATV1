
import './App.css';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import HabitControls from './components/HabitControls';

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 16 }}>
      <h2>Controle de Hábitos Diários</h2>
  <HabitForm />
  <HabitControls />
  <HabitList />
    </div>
  );
}

export default App;

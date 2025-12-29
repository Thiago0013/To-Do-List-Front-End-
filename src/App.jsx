import { useState } from 'react';
import AddTasks from './components/AddTask';
import Tasks from './components/Tasks';

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Estudar React',
      description: 'Estudar por 2 horas React',
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Estudar Tailwind CSS',
      description: 'Praticar o uso de classes utilitárias e flexbox',
      isCompleted: false,
    },
    {
      id: 3,
      title: 'Finalizar o Projeto',
      description: 'Terminar a funcionalidade de deletar tarefas',
      isCompleted: false,
    },
  ]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

  function onTaskClickSubmit(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title: title,
      description: description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  function onTaskClickDelete(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>
        <AddTasks onTaskClickSubmit={onTaskClickSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onTaskClickDelete={onTaskClickDelete}
        />
      </div>
    </div>
  );
}

export default App;
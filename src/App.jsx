import React from 'react';
import TaskBoard from './components/TaskBoard';
import DateTimeWidget from './components/DateTimeWidget';

function App() {
  return (
    <>
      <div className="header-section">
        <h1 className="text-gradient">Gestão de Tarefas</h1>
        <p>Seu espaço pessoal organizado no formato ideal para o dia a dia.</p>
      </div>
      <main className="app-container">
        <aside>
          <DateTimeWidget />
        </aside>
        <section>
          <TaskBoard />
        </section>
      </main>
    </>
  );
}

export default App;

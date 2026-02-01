import React, { useState } from 'react';
import './App.css';

import TodoApp from './components/Todo/TodoApp';
import UserForm from './components/Forms/UserForm';
import MultiProgressBar from './components/Progress/MultiProgressBar';
import CountdownTimer from './components/Timer/CountdownTimer';
import SearchList from './components/Search/SearchList';

function App() {
  const [tab, setTab] = useState('todo');
  const tabs = [
    { id: 'todo', label: 'Todo' },
    { id: 'form', label: 'Form' },
    { id: 'progress', label: 'Progress' },
    { id: 'timer', label: 'Timer' },
    { id: 'search', label: 'Search' },
  ];

  return (
    <div id="root">
      <h1>Reactify Assignment Demo</h1>

      <nav className="tabs">
        {tabs.map(t => (
          <button key={t.id} className={t.id === tab ? 'active' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>

      <main>
        {tab === 'todo' && <TodoApp />}
        {tab === 'form' && <UserForm />}
        {tab === 'progress' && <MultiProgressBar />}
        {tab === 'timer' && <CountdownTimer />}
        {tab === 'search' && <SearchList />}
      </main>

      <footer className="muted small">Built as a demo for the React Developer Intern assignment.</footer>
    </div>
  );
}

export default App;

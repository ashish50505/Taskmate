import { useEffect, useState } from 'react'
import Header from './components/Header'
import Addtask from './components/Addtask'
import Showtask from './components/Showtask'

import './App.css'

function App() {
  const [Tasklist, setTasklist] = useState(JSON.parse(localStorage.getItem('Tasklist')) || []);
  const [task, settask] = useState({});
  useEffect(() => {
    localStorage.setItem('Tasklist', JSON.stringify(Tasklist));
  }, [Tasklist])
  return (
    <>
      <div className="app">
        <Header />
        <Addtask Tasklist={Tasklist} setTasklist={setTasklist} task={task} settask={settask} />
        <Showtask Tasklist={Tasklist} setTasklist={setTasklist} task={task} settask={settask} />

      </div>
    </>
  )
}

export default App

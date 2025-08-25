import { BrowserRouter, Route, Routes } from 'react-router-dom'
import TaskPage from './pages/TaskPage'
import NewTaskPage from './pages/NewTaskPage'
import EditTaskPage from './pages/EditTaskPage'

export default function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<TaskPage />}/>
      <Route path='/new' element={<NewTaskPage />}/>
      <Route path='/tasks/:id/edit' element={<EditTaskPage />}/>
    </Routes>
    </BrowserRouter>
  )
}
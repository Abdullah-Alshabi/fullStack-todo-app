import { useState } from 'react';
import { addTask } from '../api/tasks';
import TaskForm from '../components/TaskForm';
import { useNavigate } from 'react-router-dom';
import '../pages/NewTaskPage.css'

export default function NewTaskPage() {
  const navigate = useNavigate();
  const handleSubmit = async (data) => { await addTask(data); navigate('/'); };
  const [task, setTask] = useState({ title: '', description: '' })
  return (
    <div className='newTask-div'>
      <h1 className='newTask-h1'>Add Task</h1>
      <TaskForm
        task={task}
        submitLabel="Create"
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)} />      
    </div>
  );
}
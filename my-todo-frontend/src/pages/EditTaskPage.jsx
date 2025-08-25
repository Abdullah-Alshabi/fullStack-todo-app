import { useEffect, useState } from 'react';
import { getTask, updateTask } from '../api/tasks';
import TaskForm from '../components/TaskForm';
import { useNavigate, useParams } from 'react-router-dom';
import '../pages/EditTaskPage.css'

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { (async () => { setTask(await getTask(id)); setLoading(false); })(); }, [id]);

  const handleSubmit = async (data) => {
    await updateTask(id, { ...data, completed: task.completed }); 
    navigate('/');
  };

  if (loading) 
    return <div className='editTask-div-loading'>Loading...</div>;
  if (!task)   
    return <div className='editTask-div-notfound'>Not found.</div>;

  return (
    <div className='editTask-div'>
      <h1 className='editTask-h1'>Edit Task #{id}</h1>
      <TaskForm
       // initialValues={{ title: task.title, description: task.description }}
       task={task}
        submitLabel="Confirm"
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { listTasks, updateTask, removeTask, searchTasks } from '../api/tasks';
import TaskCard from '../components/TaskCard';
import Fab from '../components/Fab';
import ConfirmDialog from '../components/ConfirmDialog';
import { useNavigate } from 'react-router-dom';;
import './TaskPage.css';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]); 
  const [loading, setLoading] = useState(true); //STATE
  const [confirmOpen, setConfirmOpen] = useState(false); //DELETE POP UP PAGE
  const [toDelete, setToDelete] = useState(null); //DATA THAT WILL BE DELETED

  
  const [query, setQuery] = useState(''); //SEARCH
  const [sort, setSort]   = useState('desc'); //DESC OR ASC

  const navigate = useNavigate();

  const sortTasksByDate = (arr, order = sort) => {
    return arr.slice().sort((a, b) => {
      const da = new Date(a.createdAt ?? a.createAt ?? 0);
      const db = new Date(b.createdAt ?? b.createAt ?? 0);
      if (isNaN(da)) return 1;
      if (isNaN(db)) return -1;
      return order === 'desc' ? (db - da) : (da - db);
    });
  };

  const fetchData = async (opts = {}) => {
    const q = opts.query ?? query;
    const s = opts.sort  ?? sort;
    setLoading(true);
    try {
      const data = q.trim()
        ? await searchTasks(q.trim())
        : await listTasks();
      setTasks(sortTasksByDate(data, s));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []); 

  useEffect(() => {
    const t = setTimeout(() => { fetchData({ query }); }, 300);
    return () => clearTimeout(t);
  }, [query]); 

  useEffect(() => {
    fetchData({ sort });
  }, [sort]); 

  const handleToggle = async (t) => {
    await updateTask(t.id, { title: t.title, description: t.description, completed: !t.completed });
    fetchData(); 
  };

  const askDelete = (t) => { setToDelete(t); setConfirmOpen(true); };
  const doDelete = async () => {
    if (toDelete) await removeTask(toDelete.id);
    setConfirmOpen(false);
    setToDelete(null);
    fetchData(); 
  };

  return (
    <>
      <div className="tasks-container">
        <h1 className="tasks-title">Tasks</h1>

        <div className="toolbar">
          <input
            className="search"
            type="search"
            placeholder="Search by title…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort by date"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          tasks.length ? (
            <div className="tasks-grid">
              {tasks.map(t => (
                <TaskCard
                  key={t.id}
                  task={t}
                  onEdit={() => navigate(`/tasks/${t.id}/edit`)}
                  onToggle={() => handleToggle(t)}
                  onDelete={() => askDelete(t)}
                />
              ))}
            </div>
          ) : (
            <p className="tasks-empty">No tasks found.</p>
          )
        )}

        <Fab onClick={() => navigate('/new')} />

        <ConfirmDialog
          open={confirmOpen}
          title="Delete task?"
          message={`Are you sure you want to delete "${toDelete?.title}"?`}
          onConfirm={doDelete}
          onCancel={() => { setConfirmOpen(false); setToDelete(null); }}
        />
      </div>
    </>
  );
}
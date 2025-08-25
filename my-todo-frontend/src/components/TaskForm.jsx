import { useEffect, useState } from 'react';
import './TaskForm.css';

export default function TaskForm(props) {
  const { task, submitLabel, onSubmit, onCancel } = props;

  const safeInitial = task ?? { title: '', description: '' };

  const [editTask, seteditTask] = useState(safeInitial);

  useEffect(() => {
    seteditTask(task ?? { title: '', description: '' });
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title: editTask.title, description: editTask.description });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Title"
        value={editTask.title}
        onChange={e => seteditTask({ ...editTask, title: e.target.value })}
        required
        autoFocus
      />
      <input
        placeholder="Description"
        value={editTask.description}
        onChange={e => seteditTask({ ...editTask, description: e.target.value })}
      />
      <div className="TaskForm-div">
        <button type="submit" className="primary-button">{submitLabel}</button>
        {onCancel ? (
          <button type="button" className="secondry-button" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
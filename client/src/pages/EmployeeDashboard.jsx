import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchProjects } from '../store/slices/projectsSlice';
import { fetchTasks, updateTaskStatus } from '../store/slices/tasksSlice';

export default function EmployeeDashboard() {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((s) => s.projects);
  const tasks = useAppSelector((s) => s.tasks);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="container py-4">
      <h2 className="mb-4">Employee Dashboard</h2>

      {/* Assigned Projects */}
      <section className="mb-5">
        <h3 className="mb-3">Assigned Projects</h3>
        {projects.loading ? (
          'Loading...'
        ) : projects.items.length === 0 ? (
          <div className="text-muted">No assigned projects.</div>
        ) : (
          <ul className="list-group">
            {projects.items.map((p) => (
              <li key={p._id} className="list-group-item">
                {p.name}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Tasks */}
      <section>
        <h3 className="mb-3">My Tasks</h3>
        {tasks.loading ? (
          'Loading...'
        ) : tasks.items.length === 0 ? (
          <div className="text-muted">No tasks assigned.</div>
        ) : (
          <ul className="list-group">
            {tasks.items.map((t) => (
              <li
                key={t._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{t.title}</strong> - <span className="text-muted">{t.status}</span>
                </div>
                <select
                  className="form-select form-select-sm w-auto"
                  value={t.status}
                  onChange={(e) =>
                    dispatch(updateTaskStatus({ id: t._id, status: e.target.value }))
                  }
                >
                  <option value="todo">todo</option>
                  <option value="in-progress">in-progress</option>
                  <option value="completed">completed</option>
                </select>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

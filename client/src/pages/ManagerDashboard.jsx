import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { createProject, fetchProjects } from '../store/slices/projectsSlice';
import { createTask, fetchTasks } from '../store/slices/tasksSlice';
import api from '../lib/api';

export default function ManagerDashboard() {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((s) => s.projects);
  const tasks = useAppSelector((s) => s.tasks);
  const [employees, setEmployees] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [projName, setProjName] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [teamMemberIds, setTeamMemberIds] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const projectSelectRef = useRef(null);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
    api.get('/api/users/employees').then(({ data }) => setEmployees(data));
  }, [dispatch]);

  const onCreateProject = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    dispatch(
      createProject({
        name: projName,
        description: projDesc,
        managerId: user.id,
        teamMemberIds,
      })
    );
    setProjName('');
    setProjDesc('');
    setTeamMemberIds([]);
  };

  const onCreateTask = (e) => {
    e.preventDefault();
    const projectId = projectSelectRef.current?.value || selectedProjectId || '';
    const assigneeId = teamMemberIds[0] || '';
    if (!projectId || !assigneeId) return;
    dispatch(
      createTask({
        title: taskTitle,
        description: taskDesc,
        projectId,
        assigneeId,
      })
    );
    setTaskTitle('');
    setTaskDesc('');
  };

  const selectedProject = projects.items.find((p) => p._id === selectedProjectId);
  const selectedTeam = selectedProject?.teamMembers || [];

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manager Dashboard</h2>

      {/* My Projects */}
      <section className="mb-5">
        <h3 className="mb-3">My Projects</h3>
        {projects.loading ? (
          'Loading...'
        ) : (
          <ul className="list-group mb-3">
            {projects.items.map((p) => (
              <li
                key={p._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {p.name}
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setSelectedProjectId(p._id)}
                >
                  {selectedProjectId === p._id ? 'Selected' : 'Select'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Create Project */}
      <section className="mb-5">
        <h3 className="mb-3">Create Project</h3>
        <form className="card card-body mb-3" onSubmit={onCreateProject}>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Name"
              value={projName}
              onChange={(e) => setProjName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Description"
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Assign Employees</label>
            <select
              multiple
              className="form-select"
              value={teamMemberIds}
              onChange={(e) =>
                setTeamMemberIds(
                  Array.from(e.target.selectedOptions).map((o) => o.value)
                )
              }
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary">Create Project</button>
        </form>
      </section>

      {/* Team Members */}
      <section className="mb-5">
        <h3 className="mb-3">Team Members of Selected Project</h3>
        {selectedProjectId ? (
          <ul className="list-group">
            {selectedTeam.map((m) => (
              <li
                key={typeof m === 'string' ? m : m._id}
                className="list-group-item"
              >
                {typeof m === 'string' ? m : m.name}
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-muted">Select a project to view its team.</div>
        )}
      </section>

      {/* Tasks */}
      <section className="mb-5">
        <h3 className="mb-3">Tasks Overview</h3>
        {tasks.loading ? (
          'Loading...'
        ) : (
          <ul className="list-group">
            {tasks.items.map((t) => (
              <li key={t._id} className="list-group-item d-flex justify-content-between">
                <span>{t.title}</span>
                <span className="badge bg-secondary">{t.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Create Task */}
      <section>
        <h3 className="mb-3">Create Task</h3>
        <form className="card card-body" onSubmit={onCreateTask}>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Description"
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Project</label>
            <select
              className="form-select"
              ref={projectSelectRef}
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
            >
              <option value="" disabled>
                Select project
              </option>
              {projects.items.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Assignee</label>
            <select
              className="form-select"
              value={teamMemberIds[0] || ''}
              onChange={(e) => setTeamMemberIds([e.target.value])}
            >
              <option value="">Select employee</option>
              {selectedTeam.map((m) => (
                <option
                  key={typeof m === 'string' ? m : m._id}
                  value={typeof m === 'string' ? m : m._id}
                >
                  {typeof m === 'string' ? m : m.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary">Create Task</button>
        </form>
      </section>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store";
import { fetchUsers, changeUserRole } from "../store/slices/usersSlice";
import {
  createProject,
  deleteProject,
  fetchProjects,
  updateProject,
} from "../store/slices/projectsSlice";
import { fetchTasks } from "../store/slices/tasksSlice";

export default function AdminDashboard() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((s) => s.users);
  const projects = useAppSelector((s) => s.projects);
  const tasks = useAppSelector((s) => s.tasks);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [managerId, setManagerId] = useState("");
  const [memberIds, setMemberIds] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editManagerId, setEditManagerId] = useState("");
  const [editMemberIds, setEditMemberIds] = useState([]);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    const mgr = users.items.find((u) => u.role === "manager");
    if (mgr && !managerId) setManagerId(mgr.id);
  }, [users.items, managerId]);

  return (
    <div className="container py-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Users Section */}
      <section className="mb-5">
        <h3 className="mb-3">Users</h3>
        {users.loading ? (
          "Loading..."
        ) : (
          <table className="table table-bordered table-striped">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.items.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <select
                      className="form-select"
                      value={u.role}
                      onChange={(e) =>
                        dispatch(
                          changeUserRole({ id: u.id, role: e.target.value })
                        )
                      }
                    >
                      <option value="admin">admin</option>
                      <option value="manager">manager</option>
                      <option value="employee">employee</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Projects Section */}
      <section className="mb-5">
        <h3 className="mb-3">Projects</h3>
        <div className="mb-3">
          <strong>
            {projects.loading
              ? "Loading..."
              : `${projects.items.length} projects`}
          </strong>
        </div>

        {/* Create Project Form */}
        <form
          className="card card-body mb-4"
          onSubmit={(e) => {
            e.preventDefault();
            const mgr =
              managerId ||
              users.items.find((u) => u.role === "manager")?.id ||
              "";
            if (mgr) {
              dispatch(
                createProject({
                  name,
                  description,
                  managerId: mgr,
                  teamMemberIds: memberIds,
                })
              );
            }
            setName("");
            setDescription("");
            setMemberIds([]);
          }}
        >
          <div className="mb-3">
            <input
              placeholder="Project name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <input
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <label>Manager</label>
            <select
              value={managerId}
              onChange={(e) => setManagerId(e.target.value)}
              required
              className="form-select"
            >
              {users.items
                .filter((u) => u.role === "manager")
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
            </select>
          </div>
          <div className="mb-3">
            <label>Team Members</label>
            <select
              multiple
              value={memberIds}
              onChange={(e) =>
                setMemberIds(
                  Array.from(e.target.selectedOptions).map((o) => o.value)
                )
              }
              className="form-select"
            >
              {users.items
                .filter((u) => u.role === "employee")
                .map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            Create Project
          </button>
        </form>

        {/* Project List */}
        <div className="list-group">
          {projects.items.map((p) => (
            <div
              key={p._id}
              className="list-group-item d-flex justify-content-between align-items-center flex-wrap"
            >
              {editingId === p._id ? (
                <form
                  className="w-100"
                  onSubmit={(e) => {
                    e.preventDefault();
                    dispatch(
                      updateProject({
                        id: p._id,
                        updates: {
                          name: editName,
                          description: editDescription,
                          managerId: editManagerId || undefined,
                          teamMemberIds: editMemberIds,
                        },
                      })
                    );
                    setEditingId(null);
                  }}
                >
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="form-control mb-2"
                  />
                  <input
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="form-control mb-2"
                  />
                  <div className="mb-2">
                    <label>Manager</label>
                    <select
                      value={editManagerId}
                      onChange={(e) => setEditManagerId(e.target.value)}
                      className="form-select"
                    >
                      {users.items
                        .filter((u) => u.role === "manager")
                        .map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="mb-2">
                    <label>Team Members</label>
                    <select
                      multiple
                      value={editMemberIds}
                      onChange={(e) =>
                        setEditMemberIds(
                          Array.from(e.target.selectedOptions).map(
                            (o) => o.value
                          )
                        )
                      }
                      className="form-select"
                    >
                      {users.items
                        .filter((u) => u.role === "employee")
                        .map((emp) => (
                          <option key={emp.id} value={emp.id}>
                            {emp.name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success me-2">
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <div className="flex-grow-1">
                    <strong>{p.name}</strong> -{" "}
                    {p.description || "No description"}
                  </div>
                  <div>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => {
                        setEditingId(p._id);
                        setEditName(p.name);
                        setEditDescription(p.description || "");
                        setEditManagerId(
                          typeof p.manager === "string"
                            ? p.manager
                            : p.manager?._id || ""
                        );
                        setEditMemberIds(
                          (p.teamMembers || []).map((m) =>
                            typeof m === "string" ? m : m?._id || ""
                          )
                        );
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => dispatch(deleteProject(p._id))}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tasks Section */}
      <section className="mb-5">
        <h3 className="mb-3">Tasks</h3>
        {tasks.loading ? (
          "Loading..."
        ) : tasks.items.length === 0 ? (
          <div className="text-muted">No tasks available.</div>
        ) : (
          <ul className="list-group">
            {tasks.items.map((t) => (
              <li
                key={t._id}
                className="list-group-item d-flex justify-content-between align-items-center flex-wrap"
              >
                <div>
                  <strong>{t.title}</strong>
                  <div className="text-muted">
                    Status: {t.status} | Project: {t.project?.name || "N/A"} |
                    Assigned to: {t.assignee?.name || "N/A"}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

import Task, { TASK_STATUSES } from '../models/Task.js';
import Project from '../models/Project.js';

export async function createTask(req, res) {
  try {
    const { title, description, projectId, assigneeId } = req.body;
    if (!title || !projectId || !assigneeId) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const project = await Project.findById(projectId);
    if (!project) return res.status(400).json({ message: 'Invalid projectId' });

    if (req.user.role === 'manager' && project.manager.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not your project' });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignee: assigneeId,
      createdBy: req.user.id,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function listTasks(req, res) {
  try {
    const { role, id: userId } = req.user;
    let query = {};

    if (role === 'manager') {
      const projects = await Project.find({ manager: userId }, '_id');
      query = { project: { $in: projects.map(p => p._id) } };
    } else if (role === 'employee') {
      query = { assignee: userId };
    }

    const tasks = await Task.find(query)
      .populate('assignee', 'name email')
      .populate('project', 'name');

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { title, description, status, assigneeId } = req.body;
    const updates = {};

    if (title) updates.title = title;
    if (description) updates.description = description;
    if (status) {
      if (!TASK_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      updates.status = status;
    }
    if (assigneeId) updates.assignee = assigneeId;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role === 'employee') {
      if (task.assignee.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      updates.title = undefined;
      updates.description = undefined;
      updates.assignee = undefined;
    }

    if (req.user.role === 'manager') {
      const project = await Project.findById(task.project);
      if (!project || project.manager.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
      }
    }

    const updated = await Task.findByIdAndUpdate(id, updates, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function deleteTask(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role === 'employee') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (req.user.role === 'manager') {
      const project = await Project.findById(task.project);
      if (!project || project.manager.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
      }
    }

    await Task.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

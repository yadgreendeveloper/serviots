import Project from '../models/Project.js';
import User from '../models/User.js';

export async function createProject(req, res) {
  try {
    const { name, description, managerId, teamMemberIds } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Project name is required' });
    }

    let assignedManagerId;

    if (req.user.role === 'admin') {
      if (!managerId) {
        return res.status(400).json({ message: 'Admin must provide managerId' });
      }
      assignedManagerId = managerId;
    }

    if (req.user.role === 'manager') {
      assignedManagerId = req.user.id;
    }

    const manager = await User.findById(assignedManagerId);
    if (!manager || manager.role !== 'manager') {
      return res.status(400).json({ message: 'Invalid managerId' });
    }

    const project = await Project.create({
      name,
      description: description || '',
      manager: assignedManagerId,
      teamMembers: Array.isArray(teamMemberIds) ? teamMemberIds : []
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}


export async function listProjects(req, res) {
  try {
    const { role, id: userId } = req.user;
    let filter = {};

    if (role === 'manager') filter = { manager: userId };
    if (role === 'employee') filter = { teamMembers: userId };

    const projects = await Project.find(filter)
      .populate('manager', 'name email')
      .populate('teamMembers', 'name email role')
      .lean();

    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

export async function getProject(req, res) {
  try {
    const { id } = req.params;
    const project = await Project.findById(id)
      .populate('manager', 'name email')
      .populate('teamMembers', 'name email role')
      .lean();

    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (req.user.role === 'employee') {
      const isMember = project.teamMembers.some(m => m._id.toString() === req.user.id);
      if (!isMember) return res.status(403).json({ message: 'Forbidden' });
    }

    if (req.user.role === 'manager') {
      if (project.manager._id.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
      }
    }

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

export async function updateProject(req, res) {
  try {
    const { id } = req.params;
    const { name, description, teamMemberIds, managerId } = req.body;

    const existing = await Project.findById(id);
    if (!existing) return res.status(404).json({ message: 'Project not found' });

    if (req.user.role === 'manager' && existing.manager.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (name !== undefined) existing.name = name;
    if (description !== undefined) existing.description = description;
    if (Array.isArray(teamMemberIds)) existing.teamMembers = teamMemberIds;
    if (managerId) existing.manager = managerId;

    await existing.save();

    res.json(existing);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

export async function deleteProject(req, res) {
  try {
    const { id } = req.params;

    const existing = await Project.findById(id);
    if (!existing) return res.status(404).json({ message: 'Project not found' });
    
    if (req.user.role === 'manager' && existing.manager.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await Project.findByIdAndDelete(id);

    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

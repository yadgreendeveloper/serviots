import User, { USER_ROLES } from "../models/User.js";

export async function listUsers(_req, res) {
  try {
    const users = await User.find({}, "name email role createdAt").lean();

    const result = users.map((u) => ({
      id: u._id.toString(),
      name: u.name,
      email: u.email,
      role: u.role,
    }));

    res.json(result);
  } catch (error) {
    console.error("Error listing users:", error.message);
    res.status(500).json({ message: "Failed to fetch users" });
  }
}

export async function listEmployees(_req, res) {
  try {
    const users = await User.find({ role: "employee" }, "name email role").lean();

    const result = users.map((u) => ({
      id: u._id.toString(),
      name: u.name,
      email: u.email,
      role: u.role,
    }));

    res.json(result);
  } catch (error) {
    console.error("Error listing employees:", error.message);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
}

export async function updateUserRole(req, res) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!USER_ROLES.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).lean();

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Error updating user role:", error.message);
    res.status(500).json({ message: "Failed to update user role" });
  }
}

const Task = require("../models/Task");


exports.createTask = async (req, res) => {
  const { title, description, projectId, assignedTo, dueDate } = req.body;

  const task = await Task.create({
    title,
    description,
    projectId,
    assignedTo,
    dueDate,
  });

  res.json(task);
};


exports.getTasks = async (req, res) => {
  const tasks = await Task.find({
    projectId: req.params.projectId,
  });

  res.json(tasks);
};


exports.updateTask = async (req, res) => {
  const { status } = req.body;

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(task);
};


exports.getStats = async (req, res) => {
  const tasks = await Task.find();

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "done").length;
  const pending = tasks.filter(t => t.status !== "done").length;

  res.json({ total, completed, pending });
};
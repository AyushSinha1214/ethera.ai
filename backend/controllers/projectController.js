const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  const { name, description, members = [] } = req.body;

  const project = await Project.create({
    name,
    description,
    createdBy: req.user.id,
    members: [...members, req.user.id], 
  });

  res.json(project);
};

exports.getProjects = async (req, res) => {
  const projects = await Project.find({
    members: req.user.id,
  }).populate("members", "name email");

  res.json(projects);
};
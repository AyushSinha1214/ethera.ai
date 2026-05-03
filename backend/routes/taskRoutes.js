const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  getStats
} = require("../controllers/taskController");

router.get("/stats", auth, getStats);   
router.post("/", auth, createTask);
router.get("/:projectId", auth, getTasks);
router.put("/:id", auth, updateTask);

module.exports = router;
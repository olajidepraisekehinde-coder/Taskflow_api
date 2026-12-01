const { authenticate } = require("../middlewares/auth.middleware")
const express = require("express")
const router = express.Router()
const TaskController = require("../controllers/task.controller")

router.get("/protected", authenticate, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "You have successfully accessed a protected route",
        user: {
            id: req.user.id,
            email: req.user.email
        }
    });
});

router.post("/", authenticate, TaskController.createTask) // create tasks
router.get("/", authenticate, TaskController.getTasks) // get all tasks
router.get("/:id", authenticate, TaskController.getTaskById) /// view tasks
router.put("/:id", authenticate, TaskController.updateTask) ///update task edit
router.delete("/:id", authenticate, TaskController.deleteTask)

module.exports = router;




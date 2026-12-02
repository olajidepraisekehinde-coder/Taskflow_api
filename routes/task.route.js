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
router.use(authenticate)
router.post("/", TaskController.createTask) // create tasks
router.get("/", TaskController.getTasks) // get all tasks
router.get("/:id", TaskController.getTaskById) /// view tasks
router.put("/:id", TaskController.updateTask) ///update task edit
router.delete("/:id", TaskController.deleteTask)

module.exports = router;




import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/taskController.js";
import {protect} from "../middleware/authMiddleware.js";
import { body } from "express-validator";
import { validate } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.post("/", protect,
    [
        body("title").notEmpty().withMessage("Title is required"),
        body("description").notEmpty().withMessage("Description is required"),
        body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status"),
        body("priority").optional().isIn(["low","medium","high"]).withMessage("Invalid priority")
    ],
    validate,
    createTask
);
router.get("/", protect, getTasks);
router.put("/:id", protect,
    [
        body("title").optional().notEmpty(),
        body("description").optional().notEmpty(),
        body("status").optional().isIn(["pending","in-progress","completed"]),
        body("priority").optional().isIn(["low","medium", "high"])
    ],
    validate,
    updateTask
);
router.delete("/:id", protect, deleteTask);

export default router;

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 */


/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task created
 */


/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated
 */


/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
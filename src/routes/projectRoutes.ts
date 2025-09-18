import { Router } from "express";
import { body, param } from "express-validator";
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";
import { TaskController } from "../controllers/TaskController";
import { projectExists } from "../middleware/project";
import { taskBelongsToProject, taskExists } from "../middleware/task";

const router = Router();


router.post("/",
    body('projecName').notEmpty().withMessage("Project name is required"),
    body('clientName').notEmpty().withMessage("client name is required"),
    body('descriptionName').notEmpty().withMessage("description is required"),
    handleInputErrors,
    ProjectController.createProject
);
router.get("/", ProjectController.getAllProjects);

router.get("/:id",
    param("id").isMongoId().withMessage("Invalid project id"),
    handleInputErrors,
    ProjectController.getProjectById
);
router.put("/:id",
    param("id").isMongoId().withMessage("Invalid project id"),
    body('projecName').notEmpty().withMessage("Project name is required"),
    body('clientName').notEmpty().withMessage("client name is required"),
    body('descriptionName').notEmpty().withMessage("description is required"),
    handleInputErrors,
    ProjectController.updateProjectById
);

router.delete("/:id",
    param("id").isMongoId().withMessage("Invalid project id"),
    handleInputErrors,
    ProjectController.deleteProjectById
);

//Routes for tasks
router.param("projectId", projectExists);

router.post("/:projectId/tasks",
    body('name').notEmpty().withMessage("Task name is required"),
    body('description').notEmpty().withMessage("description for task is required"),
    handleInputErrors,
    TaskController.createTask
);

router.get("/:projectId/tasks",
    TaskController.getProjectTasks
);

router.param("taskId", taskExists);
router.param("taskId",taskBelongsToProject);

router.get("/:projectId/tasks/:taskId",
    param("taskId").isMongoId().withMessage("Invalid taskId id"),
    handleInputErrors,
    TaskController.getTaskById
);

router.put("/:projectId/tasks/:taskId",
    param("taskId").isMongoId().withMessage("Invalid taskId id"),
    body('name').notEmpty().withMessage("Task name is required"),
    body('description').notEmpty().withMessage("description for task is required"),
    handleInputErrors,
    TaskController.updateTask
);

router.delete("/:projectId/tasks/:taskId",
    param("taskId").isMongoId().withMessage("Invalid taskId id"),
    handleInputErrors,
    TaskController.deleteTask
);

router.post("/:projectId/tasks/:taskId/status",
    param("taskId").isMongoId().withMessage("Invalid taskId id"),
    body('status').notEmpty().withMessage("status is required"),
    handleInputErrors,
    TaskController.changeTaskStatus
);


export default router;
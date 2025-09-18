import type { Request, Response, NextFunction } from "express";
import Task, { Itask } from "../models/Task";

declare global {
    namespace Express {
        interface Request {
            task: Itask
        }
    }
}

export async function taskExists(req: Request, res: Response, next: NextFunction) {

    try {
        const { taskId } = req.params;
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ error: "Task not found" })
        }
        req.task = task;
        next();

    } catch (error) {
        res.status(500).json({ error: "Server error validating project" })
    }

}

export async function taskBelongsToProject(req: Request, res: Response, next: NextFunction) {

    if (req.task.project.toString() !== req.project.id.toString()) {

        return res.status(400).json({ error: "Task does not belong to this project" })
    }
    next();
}
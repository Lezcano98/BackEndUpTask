import type { Request, Response } from "express";
import Task from "../models/Task";

export class TaskController {

    static createTask = async (req: Request, res: Response) => {

        try {
            const newTask = new Task(req.body);
            newTask.project = req.project.id;
            req.project.tasks.push(newTask.id);
            await Promise.allSettled([req.project.save(), newTask.save()]);
            res.send("Task created successfully");

        } catch (error) {
            res.status(500).json({ error: "ocurrio un error" })
        }

    };

    static getProjectTasks = async (req: Request, res: Response) => {
        try {
            const tasks = await Task.find({ project: req.project.id }).populate("project");
            res.json(tasks);
        } catch (error) {
            res.status(500).json({ error: "server error getting tasks by project" })
        }

    };

    static getTaskById = async (req: Request, res: Response) => {
        try {
            res.json(req.task);
        }
        catch (error) {
            res.status(500).json({ error: "server error getting task by id" })
        }
    }

    static updateTask = async (req: Request, res: Response) => {
        try {

            req.task.name = req.body.name,
            req.task.description = req.body.description,
            await req.task.save();
            res.send("Task updated successfully");
        }
        catch (error) {
            res.status(500).json({ error: "server error getting task by id" })
        }
    }

    static deleteTask = async (req: Request, res: Response) => {
        try {

            req.project.tasks = req.project.tasks.filter(task => task.toString() !== req.task.id.toString());
            await Promise.allSettled([
                req.project.save(),
                req.task.deleteOne()
            ]);
            res.send("Task delete successfully");
        }
        catch (error) {
            res.status(500).json({ error: "server error getting task by id" })
        }
    }

    static changeTaskStatus = async (req: Request, res: Response) => {
        try {

            const { status } = req.body;
            req.task.status = status;
            await req.task.save();
            res.send("Task status updated successfully");
        } catch (error) {
            res.status(500).json({ error: "server error changing task status" })
        }
    }



}
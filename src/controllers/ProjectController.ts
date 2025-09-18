import type { Request, Response } from "express";
import Project from "../models/Project";

export class ProjectController {

    static createProject = async (req: Request, res: Response) => {

        const project = new Project(req.body);

        try {
            await project.save();
            res.send("Project created successfully");

        } catch (error) {
            console.log(error);
        }

    };

    static getAllProjects = async (req: Request, res: Response) => {
        const projects = await Project.find({});
        try {
            res.json(projects);

        } catch (error) {
            console.log(error);
        }
    }

    static getProjectById = async (req: Request, res: Response) => {

        const { id } = req.params;
        try {
            const project = await Project.findById(id).populate("tasks");
            if (!project) {
                return res.status(404).json({ msg: "Project not found" });
            }
            else {
                res.json(project);
            }
        } catch (error) {
            console.log(error);
        }
    }

    static updateProjectById = async (req: Request, res: Response) => {

        const { id } = req.params;
        try {
            const project = await Project.findById(id);

            if (!project) {
                return res.status(404).json({ msg: "Project not found" });
            }
            project.projecName = req.body.projecName;
            project.clientName = req.body.clientName;
            project.descriptionName = req.body.descriptionName;
            await project.save();
            res.send("Project updated successfully");

        } catch (error) {
            console.log(error);
        }

    }

    static deleteProjectById = async (req: Request, res: Response) => {
        
        const { id } = req.params;

        try {
            //debemos validar antes de eleminar que el usuario pueda eliminar ese proyecto
            const project = await Project.findById(id);

            if (!project) {
                return res.status(404).json({ msg: "Project not found" });
            }

            await project.deleteOne();
            res.send("Project delete successfully");

        } catch (error) {
            console.log(error);
        }

    }

}
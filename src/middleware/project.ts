import type { Request, Response, NextFunction } from "express";
import Project, { IProject } from "../models/Project";
import { Types } from "mongoose";


declare global {
    namespace Express {
        interface Request {
            project: IProject
        }
    }
}

export async function projectExists(req: Request, res: Response, next: NextFunction) {

    try {

        const { projectId } = req.params;
        // 1) Si el id no es válido, responde 400 y no consultamos DB
        if (!Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({ message: "Invalid project id" });
        }
        const project = await Project.findById(projectId)
        // validamos si el proyecto existe
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
        // agregamos el proyecto a la solicitud para usarlo en el controlador
        req.project = project;
        next();

    } catch (error) {
        res.status(500).json({ error: "Server error validating project" })
    }

}
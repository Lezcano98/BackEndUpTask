import mongoose, { Schema, Document, PopulatedDoc, Types } from "mongoose"
import { Itask } from "./Task";

export interface IProject extends Document {

    projecName: string;
    clientName: string;
    descriptionName: string;
    tasks: PopulatedDoc<Itask & Document>[];

}

const ProjectSchema: Schema = new Schema({

    projecName: { type: String, required: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    descriptionName: { type: String, required: true, trim: true },
    tasks: [
        {
            type: Types.ObjectId,
            ref: "Task"
        }
    ]

}, { timestamps: true });


const Project = mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
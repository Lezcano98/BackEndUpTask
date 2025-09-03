import mongoose from "mongoose";
import color from "colors";
import { exit } from 'node:process';

export const connectDB = async () => {

    try {

        const { connection } = await mongoose.connect(process.env.DATABASE_URL);
        const url = `${connection.host}: ${connection.port}`
        console.log(color.bgGreen.bold(`MongoDB Conect in:${url}`))

    } catch (error) {
        console.log(color.bgRed.bold("Error al conectar con la base de datos MongoBD"));
        exit(1);
    }
}
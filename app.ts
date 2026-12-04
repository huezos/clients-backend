import express from "express";
import cors from "cors";
import 'dotenv/config';
import clients from "./routes/clients.js";
import "reflect-metadata";
import { AppDataSource } from "./src/data-source";

const app = express();
const port = process.env.PORT || "3000";
const corsOrigin = process.env.CORS_ORIGIN?.split(",") ?? "http://localhost:5173";
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.use("/clients", clients);

AppDataSource.initialize()
    .then(() => {
        console.log("Base de datos conectada con better-sqlite3");
        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`);
        });
    })
    .catch((error) => {
        console.error("Error al conectar con la base de datos:", error);
        process.exit(1);
    });
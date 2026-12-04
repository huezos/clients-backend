import "reflect-metadata"
import { DataSource } from "typeorm"
import { Client } from "./entities/Client"

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: "clients.sqlite",
    synchronize: false,
    logging: false,
    entities: [Client],
    migrations: [__dirname + "/migrations/**/*{.js,.ts}"],
    subscribers: [],
})

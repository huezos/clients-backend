import express, { type Request, type Response } from "express";
import { AppDataSource } from "../src/data-source";
import { Client } from "../src/entities/Client";

const router = express.Router();
const clientRepository = AppDataSource.getRepository(Client);

router.get('/', async (req: Request, res: Response) => {
    const clients = await clientRepository.find();
    res.json(clients);
});

router.get("/:id", async function(req: Request, res: Response) {
    const client = await clientRepository.findOneBy({ id: Number(req.params.id) });
    if(!client){
        res.status(400).json({
            message: "Cliente no encontrado",
        });
    }
    else{
        res.json(client);
    }
});

router.post("/create", async function(req: Request, res: Response){
    const { name, email, telephone, company } = req.body;
    if(!name || !email || !company){
        res.status(400).json({
            message: "Faltan campos requeridos",
        });
    }
    else {
        try {
            const client = clientRepository.create({
                name,
                email,
                telephone,
                company,
            });
            await clientRepository.save(client);
            res.status(201).json(client);
        }
        catch (error: any){
            if(error.code === "SQLITE_CONSTRAINT_UNIQUE"){
                res.status(409).json({
                    message: "Ya hay cliente con ese email",
                });
            }
            throw error;
        }
    }
});

router.patch("/:id", async function(req: Request, res: Response){
    const client = await clientRepository.findOneBy({ id: Number(req.params.id) });
    if(!client){
        res.status(400).json({
            message: "Cliente no encontrado",
        });
    }
    else{
        const { name, email, telephone, company } = req.body;
        clientRepository.merge(client, {
            name,
            email,
            telephone,
            company,
        });
        try {
            await clientRepository.save(client);
            res.json(client);
        }
        catch (error: any){
            if(error.code === "SQLITE_CONSTRAINT_UNIQUE"){
                res.status(409).json({
                    message: "Ya hay cliente con ese email",
                });
            }
            throw error;
        }
    }
});

router.delete("/:id", async function(req:  Request, res: Response){
    const result = await clientRepository.delete({ id: Number(req.params.id) });
    if(result.affected === 0){
        res.status(404).json({
            message: "Cliente no encontrado",
        });
    }
    else {
        res.status(204).send();
    }
});

export default router;
import { In, MigrationInterface, QueryRunner, Table } from "typeorm";
import { Client } from "../entities/Client";

const clients = [
    { name: "Ismael", email: "ismael@zapatos.com", company: "Zapatos", telephone: "3322122123" },
    { name: "Jesus", email: "jesus@zapatos.com", company: "Zapatos", },
    { name: "Samantha", email: "samantha@ropa.com", company: "Ropa", telephone: "4422331122" },
];

export class InitialClients1796406868023 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const clientRepository = queryRunner.manager.getRepository(Client);
        await queryRunner.createTable(new Table({
            name: "client",
            columns: [
                { name: "id", type: "integer", isPrimary: true, isGenerated: true, generationStrategy: "increment"},
                { name: "name", type: "varchar" },
                { name: "email", type: "varchar", isUnique: true },
                { name: "telephone", type: "varchar", isNullable: true },
                { name: "company", type: "varchar" },
            ],
        }));
        await clientRepository.insert(clients);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const clientRepository = queryRunner.manager.getRepository(Client);
        await clientRepository.delete({
            email: In(clients.map(c => c.email)),
        });
        await queryRunner.dropTable("client");
    }

}

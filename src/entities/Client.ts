import { Entity, PrimaryGeneratedColumn, Column, Index } from "typeorm"

@Entity()
export class Client {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column({ unique: true })
    email: string

    @Column({ nullable: true })
    telephone: string

    @Column()
    company: string

}

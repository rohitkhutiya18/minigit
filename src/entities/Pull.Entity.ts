import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { repoEntity } from "./Repo.Entity.js";
import { userEntity } from "./User.Entity.js";

enum pullRequest {
    open="OPEN",
    close="Close",
    merge="MERGE"
}

@Entity()
export class pullEntity{
    @PrimaryGeneratedColumn('uuid')
    id!:string

    @Column({type:'varchar'})
    title!:string

    @Column({type:'varchar'})
    body!:string

    @Column({
        type:"enum",
        enum: pullRequest,
        default:pullRequest.open
    })
    status!:pullRequest

    @ManyToOne(()=>repoEntity,(repo)=>repo.id,{
        onDelete:'CASCADE'
    })
    repo!:repoEntity


    @ManyToOne(()=>userEntity,(user)=>user.id)
    user!:userEntity


    @CreateDateColumn()
    createdAt!:Date
}
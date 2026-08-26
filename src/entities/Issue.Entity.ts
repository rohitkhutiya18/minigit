import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { userEntity } from "./User.Entity.js";
import { repoEntity } from "./Repo.Entity.js";
import { issueStatus } from "./dto/issueStatus.type.js";

@Entity()
export class issueEntity{
    @PrimaryGeneratedColumn('uuid')
    id!:string

    @Column({type:'varchar'})
    title!:string

    @Column({type:'varchar'})
     body!:string

     @Column({
        type:'enum',
        enum:issueStatus,
        default:issueStatus.open
    })
     status!:issueStatus

     @ManyToOne(()=>repoEntity,(repo)=>repo.id)
    repositoryId!:repoEntity
     
    @ManyToOne(()=>userEntity,(user)=>user.id)
    authorId!:userEntity

    @CreateDateColumn()
    createdAt!:Date
}
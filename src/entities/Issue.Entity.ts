import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { userEntity } from "./User.Entity.js";
import { repoEntity } from "./Repo.Entity.js";
import { issueStatus } from "./dto/issueStatus.type.js";
import { commentEntity } from "./Comment.Entity.js";

@Entity()
export class issueEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "varchar" })
  description!: string;

  @Column({
    type: "enum",
    enum: issueStatus,
    default: issueStatus.open,
  })
  status!: issueStatus;

  @ManyToOne(() => repoEntity, (repo) => repo.id)
  repo!: repoEntity;

  @ManyToOne(() => userEntity, (user) => user.id)
  author!: userEntity;

  @OneToMany(()=>commentEntity,(comment)=>comment.issue)
  comments!:commentEntity[]

  
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!:Date
}

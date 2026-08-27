import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { repoEntity } from "./Repo.Entity.js";
import { userEntity } from "./User.Entity.js";
import { issueEntity } from "./Issue.Entity.js";

@Entity()
export class commentEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  message!: string;

  @ManyToOne(() => repoEntity, (repo) => repo.id, {
    onDelete: "CASCADE",
  })
  repo!: repoEntity;

  @OneToMany(() => issueEntity, (issue) => issue.id, {
    onDelete: "CASCADE",
  })
  issue!: issueEntity;

  @ManyToOne(() => userEntity, (user) => user.id)
  user!: userEntity;

  @ManyToOne(() => commentEntity, (comment) => comment.id)
  parentComment!: commentEntity;

  @CreateDateColumn()
  createdAt!: Date;
}

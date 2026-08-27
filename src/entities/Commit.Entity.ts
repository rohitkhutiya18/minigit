import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { repoEntity } from "./Repo.Entity.js";
import { userEntity } from "./User.Entity.js";

@Entity()
export class commitEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  message!: string;

  @ManyToOne(() => repoEntity, (repo) => repo.id, {
    onDelete: "CASCADE",
  })
  repo!: repoEntity;

  @ManyToOne(() => userEntity, (user) => user.id)
  author!: userEntity;

  @CreateDateColumn()
  createdAt!: Date;
}

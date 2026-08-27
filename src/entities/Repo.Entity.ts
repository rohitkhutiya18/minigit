import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { userEntity } from "./User.Entity.js";
import { commitEntity } from "./Commit.Entity.js";
import { commentEntity } from "./Comment.Entity.js";

@Entity()
export class repoEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "varchar" })
  description!: string;

  @ManyToOne(() => userEntity, (user) => user.repos, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "ownerId" })
  owner!: userEntity;

  @OneToMany(() => commitEntity, (commit) => commit.id)
  commits!: commitEntity[];

  @OneToMany(() => commentEntity, (comments) => comments.repo)
  comments!: commentEntity[];

  @CreateDateColumn()
  createdAt!: Date;
}

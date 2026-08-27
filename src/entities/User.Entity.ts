import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { CreateDateColumn } from "typeorm/browser";
import { repoEntity } from "./Repo.Entity.js";
import { commitEntity } from "./Commit.Entity.js";
import bcrypt from "bcryptjs";
import { commentEntity } from "./Comment.Entity.js";

@Entity()
export class userEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar" })
  password!: string;

  @Column({ type: "varchar", nullable: true })
  refreshToken?: string;

  @OneToMany(() => repoEntity, (repo) => repo.owner)
  repos!: repoEntity[];

  @OneToMany(() => commitEntity, (commit) => commit.id)
  commits!: commitEntity[];

  @OneToMany(()=>commentEntity,(comment)=>comment.user)
  comments!:commentEntity[]

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }

  @CreateDateColumn()
  createdAt!: Date;
}

// import { AppDataSource } from "./data-source";
// import { User } from "./entity/User";
//
// const userRepository = AppDataSource.getRepository(User);
//
// const user = userRepository.create({
//   name: "John",
//   email: "john@example.com"
// });
//
// await userRepository.save(user);
//
// console.log(user);

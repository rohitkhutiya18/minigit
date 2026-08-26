import { DataSource } from "typeorm";
import { userEntity } from "../entities/User.Entity.js";
import { repoEntity } from "../entities/Repo.Entity.js";
import { issueEntity } from "../entities/Issue.Entity.js";
import { commitEntity } from "../entities/Commit.Entity.js";
import { commentEntity } from "../entities/Comment.Entity.js";
import { pullEntity } from "../entities/Pull.Entity.js";
import "reflect-metadata";
export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  database: "minigit",
  username: "postgres",
  password: "12345",
  port:5432,
  entities: [userEntity,repoEntity,issueEntity,commitEntity,commentEntity,pullEntity],
  synchronize: true,
});

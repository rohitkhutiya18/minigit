import { AppDataSource } from "../../config/db.config.js";
import { commitEntity } from "../../entities/Commit.Entity.js";
import { repoEntity } from "../../entities/Repo.Entity.js";
import { userEntity } from "../../entities/User.Entity.js";
import { findUserByUserId } from "../../repository/user.repository.js";

const commitRepository = AppDataSource.getRepository(commitEntity);
const repoRepository = AppDataSource.getRepository(repoEntity);

export const createCommitService = async (
  message: string,
  repoId: string,
  userId: string,
) => {
  const isUserExist = await findUserByUserId(userId);

  if (!isUserExist) {
    throw new Error("user not found");
  }

  const findRepo = await repoRepository
    .createQueryBuilder("repo")
    .leftJoin("repo.owner", "owner")
    .where("repo.id=:repoId", { repoId })
    .andWhere("owner.id=:userId", { userId })
    .getOne();

  if (!findRepo) {
    throw new Error("repo not found and user is not owner");
  }

  const createNewCommit = await commitRepository.create({
    message,
    repo: { id: findRepo.id },
    author: { id: isUserExist.id },
  });

  await commitRepository.save(createNewCommit);
  return createNewCommit;
};

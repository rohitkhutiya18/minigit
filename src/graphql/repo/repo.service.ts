import { AppDataSource } from "../../config/db.config.js";
import { repoEntity } from "../../entities/Repo.Entity.js";
import { findUserByUserId } from "../../repository/user.repository.js";

const repo = AppDataSource.getRepository(repoEntity);

export const createRepo = async (
  userId: string, 
  title: string,
  description: string,
) => {
  const exist = await findUserByUserId(userId);

  if (!exist) {
    throw new Error("user not found");
  }

  const addNewRepo = repo.create({
    title,
    description,
    owner: { id: exist.id },
  });

  await repo.save(addNewRepo);
  return addNewRepo;
};

export const getRepoByIdService = async (repoId:string)=>{
  console.log('hello')
     const findRepo = await repo
     .createQueryBuilder('repo')
     .leftJoinAndSelect('repo.owner','owner')
     .leftJoinAndSelect('repo.comments','comments')
     .where('repo.id=:repoId',{repoId})
     .getOne()

     console.log(findRepo)

     return findRepo;
}